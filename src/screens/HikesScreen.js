import React, { useState, useEffect } from "react";
import { View, Text, FlatList, Button, TextInput, ActivityIndicator, Alert } from "react-native";
import { ref, onValue, off, remove } from "firebase/database";
import { database } from "../config/firebase";
import HikeItem from "../components/HikeItem";

export default function HikesScreen({ navigation }) {
    const [search, setSearch] = useState("");
    const [hikes, setHikes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const hikesRef = ref(database, "hikes");

        const unsubscribe = onValue(hikesRef, (snapshot) => {
            if (snapshot.exists()) {
                const data = snapshot.val();
                const hikesList = Object.keys(data).map((key) => ({
                    id: key,
                    ...data[key]
                }));
                hikesList.sort((a, b) => {
                    if (a.date && b.date) {
                        const da = Date.parse(a.date);
                        const db = Date.parse(b.date);
                        if (!isNaN(da) && !isNaN(db)) {
                            return db - da;
                        }
                    }
                    return b.id.localeCompare(a.id);
                });
                setHikes(hikesList);
            } else {
                setHikes([]);
            }
            setLoading(false);
        });

        return () => {
            off(hikesRef);
        };
    }, []);

    const filtered = hikes.filter(h =>
        [h.name || "", h.location || "", String(h.length || h.lengthKm || "")]
            .join(" ")
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    const handleDeleteHike = (hike) => {
        if (!hike?.id) {
            Alert.alert("Error", "Invalid hike");
            return;
        }

        Alert.alert(
            "Delete Hike",
            `Are you sure you want to delete "${hike.name || "this hike"}"?`,
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await remove(ref(database, `hikes/${hike.id}`));
                            Alert.alert("Deleted", "Hike removed");
                        } catch (error) {
                            Alert.alert("Error", "Failed to delete hike: " + error.message);
                        }
                    }
                }
            ]
        );
    };

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    return (
        <View style={{ flex: 1, padding: 16, backgroundColor: "#fff" }}>
            <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 8 }}>All Hikes</Text>
            <TextInput
                placeholder="Search hikes by name, location, or length..."
                value={search}
                onChangeText={setSearch}
                style={{ borderWidth: 1, borderColor: "#ddd", padding: 8, borderRadius: 6, marginBottom: 10 }}
            />
            <FlatList
                data={filtered}
                keyExtractor={(i) => i.id}
                renderItem={({ item }) => (
                    <HikeItem
                        hike={item}
                        onPress={() => navigation.navigate("Observations", { hikeId: item.id, title: item.name })}
                        onEdit={() => navigation.navigate("EditHike", { hike: item })}
                        onDelete={() => handleDeleteHike(item)}
                    />
                )}
                ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
                ListEmptyComponent={<Text style={{ textAlign: "center", marginTop: 20 }}>No hikes found</Text>}
            />
            <View style={{ height: 12 }} />
            <Button title="Add new hike" onPress={() => navigation.navigate("CreateHike")} />
        </View>
    );
}


