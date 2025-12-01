import React, { useState } from "react";
import { View, Text, TextInput, Button, ScrollView, Alert } from "react-native";
import { ref, push } from "firebase/database";
import { database } from "../config/firebase";

export default function CreateObservationScreen({ route, navigation }) {
    const { hikeId } = route.params || {};
    const [observation, setObservation] = useState("");
    const [time, setTime] = useState(new Date().toLocaleString());
    const [comments, setComments] = useState("");

    const submit = async () => {
        if (!observation.trim()) {
            Alert.alert("Error", "Observation is required");
            return;
        }

        if (!hikeId) {
            Alert.alert("Error", "Hike ID is missing");
            return;
        }

        try {
            const observationsRef = ref(database, "observations");
            const newObservation = {
                hikeId,
                observation: observation.trim(),
                timeOfObservation: new Date().getTime(),
                additionalComments: comments.trim() || null,
                imageUrl: null,
            };

            await push(observationsRef, newObservation);

            navigation.goBack();
        } catch (error) {
            Alert.alert("Error", "Failed to create observation: " + error.message);
        }
    };

    return (
        <ScrollView style={{ flex: 1, padding: 16, backgroundColor: "#fff" }}>
            <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 12 }}>Create Observation</Text>

            <Text style={{ marginBottom: 8, fontWeight: "bold" }}>Observation *</Text>
            <TextInput
                placeholder="Enter observation (e.g., saw a deer, heavy rain, etc.)"
                value={observation}
                onChangeText={setObservation}
                multiline
                numberOfLines={4}
                style={s.input}
            />

            <Text style={{ marginBottom: 8, fontWeight: "bold", marginTop: 16 }}>Time</Text>
            <TextInput
                placeholder="Time of observation"
                value={time}
                onChangeText={setTime}
                style={s.input}
            />

            <Text style={{ marginBottom: 8, fontWeight: "bold", marginTop: 16 }}>Additional Comments (Optional)</Text>
            <TextInput
                placeholder="Any additional details..."
                value={comments}
                onChangeText={setComments}
                multiline
                numberOfLines={3}
                style={s.input}
            />

            <Button title="Save" onPress={submit} />
        </ScrollView>
    );
}

const s = {
    input: {
        borderWidth: 1,
        borderColor: "#ddd",
        padding: 10,
        borderRadius: 6,
        marginBottom: 10,
    },
};

