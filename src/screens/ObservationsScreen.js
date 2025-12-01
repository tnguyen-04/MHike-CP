import React, { useState, useEffect } from "react";
import { View, Text, FlatList, Button, ActivityIndicator, Alert } from "react-native";
import { ref, onValue, off, query, orderByChild, equalTo, remove } from "firebase/database";
import { database } from "../config/firebase";
import ObservationItem from "../components/ObservationItem";

export default function ObservationsScreen({ route, navigation }) {
    const { hikeId, title } = route.params || {};
    const [observations, setObservations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!hikeId) {
            setLoading(false);
            return;
        }

        const observationsRef = ref(database, "observations");
        const q = query(observationsRef, orderByChild("hikeId"), equalTo(hikeId));

        const unsubscribe = onValue(q, (snapshot) => {
            if (snapshot.exists()) {
                const data = snapshot.val();
                const obsList = Object.keys(data).map((key) => ({
                    id: key,
                    ...data[key]
                }));
                obsList.sort((a, b) => (b.timeOfObservation || 0) - (a.timeOfObservation || 0));
                setObservations(obsList);
            } else {
                setObservations([]);
            }
            setLoading(false);
        });

        return () => {
            off(q);
        };
    }, [hikeId]);

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    return (
        <View style={{ flex: 1, padding: 16, backgroundColor: "#fff" }}>
            <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 8 }}>Observations - {title || hikeId}</Text>
            <FlatList
                data={observations}
                keyExtractor={(i) => i.id}
                renderItem={({ item }) => (
                    <ObservationItem
                        item={item}
                        onEdit={() => navigation.navigate("EditObservation", { observation: item })}
                        onDelete={() => {
                            if (!item.id) {
                                Alert.alert("Error", "Missing observation id");
                                return;
                            }
                            Alert.alert(
                                "Delete Observation",
                                "Are you sure you want to delete this observation?",
                                [
                                    { text: "Cancel", style: "cancel" },
                                    {
                                        text: "Delete",
                                        style: "destructive",
                                        onPress: async () => {
                                            try {
                                                await remove(ref(database, `observations/${item.id}`));
                                            } catch (error) {
                                                Alert.alert("Error", "Failed to delete observation: " + error.message);
                                            }
                                        }
                                    }
                                ]
                            );
                        }}
                    />
                )}
                ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
                ListEmptyComponent={<Text style={{ textAlign: "center", marginTop: 20 }}>No observations yet</Text>}
            />
            <View style={{ marginTop: 12 }}>
                <Button
                    title="Add Observation"
                    onPress={() => navigation.navigate("CreateObservation", { hikeId })}
                />
            </View>
        </View>
    );
}


