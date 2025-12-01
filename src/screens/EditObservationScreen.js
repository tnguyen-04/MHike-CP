import React, { useState } from "react";
import { View, Text, TextInput, Button, ScrollView, Alert } from "react-native";
import { ref, update } from "firebase/database";
import { database } from "../config/firebase";

const styles = {
    input: {
        borderWidth: 1,
        borderColor: "#ddd",
        padding: 10,
        borderRadius: 6,
        marginBottom: 10,
    },
};

const formatTimestamp = (timestamp) => {
    if (!timestamp) return new Date().toLocaleString();
    const date = new Date(timestamp);
    if (isNaN(date.getTime())) {
        return new Date().toLocaleString();
    }
    return date.toLocaleString();
};

export default function EditObservationScreen({ route, navigation }) {
    const observation = route.params?.observation;
    const observationId = observation?.id || route.params?.observationId;

    const [observationText, setObservationText] = useState(observation?.observation || "");
    const [timeInput, setTimeInput] = useState(formatTimestamp(observation?.timeOfObservation));
    const [comments, setComments] = useState(observation?.additionalComments || "");

    const parseTimeInput = () => {
        const parsed = Date.parse(timeInput);
        if (!isNaN(parsed)) {
            return parsed;
        }
        return observation?.timeOfObservation || Date.now();
    };

    const submit = async () => {
        if (!observationText.trim()) {
            Alert.alert("Error", "Observation is required");
            return;
        }

        if (!observationId) {
            Alert.alert("Error", "Observation ID is missing");
            return;
        }

        try {
            await update(ref(database, `observations/${observationId}`), {
                observation: observationText.trim(),
                additionalComments: comments.trim() || null,
                timeOfObservation: parseTimeInput(),
            });
            Alert.alert("Success", "Observation updated successfully");
            navigation.goBack();
        } catch (error) {
            Alert.alert("Error", "Failed to update observation: " + error.message);
        }
    };

    return (
        <ScrollView style={{ flex: 1, padding: 16, backgroundColor: "#fff" }}>
            <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 12 }}>Edit Observation</Text>

            <Text style={{ marginBottom: 8, fontWeight: "bold" }}>Observation *</Text>
            <TextInput
                placeholder="Enter observation"
                value={observationText}
                onChangeText={setObservationText}
                multiline
                numberOfLines={4}
                style={styles.input}
            />

            <Text style={{ marginBottom: 8, fontWeight: "bold", marginTop: 16 }}>Time</Text>
            <TextInput
                placeholder="Date/time"
                value={timeInput}
                onChangeText={setTimeInput}
                style={styles.input}
            />

            <Text style={{ marginBottom: 8, fontWeight: "bold", marginTop: 16 }}>Additional Comments (Optional)</Text>
            <TextInput
                placeholder="Any additional details..."
                value={comments}
                onChangeText={setComments}
                multiline
                numberOfLines={3}
                style={styles.input}
            />

            <Button title="Save changes" onPress={submit} />
        </ScrollView>
    );
}

