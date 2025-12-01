import React, { useState } from "react";
import { View, Text, TextInput, Button, ScrollView, Alert, TouchableOpacity } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { ref, push, set } from "firebase/database";
import { database } from "../config/firebase";

export default function CreateHikeScreen({ navigation }) {
    const [name, setName] = useState("");
    const [location, setLocation] = useState("");
    const [date, setDate] = useState("");
    const [lengthKm, setLengthKm] = useState("");
    const [parking, setParking] = useState("Yes");
    const [difficulty, setDifficulty] = useState("Easy");
    const [description, setDescription] = useState("");
    const [weather, setWeather] = useState("");
    const [wildlife, setWildlife] = useState("");

    const submit = async () => {
        if (!name || !location || !date) {
            Alert.alert("Error", "Name, Location, and Date are required");
            return;
        }

        try {
            const hikesRef = ref(database, "hikes");
            const newHikeRef = push(hikesRef);
            const newHikeId = newHikeRef.key;

            const newHike = {
                id: newHikeId,
                name,
                location,
                date: date || new Date().toISOString(),
                parking,
                length: lengthKm || "",
                difficulty,
                description: description || null,
                weather: weather || null,
                wildlife: wildlife || null,
            };

            await set(newHikeRef, newHike);
            navigation.goBack();
        } catch (error) {
            Alert.alert("Error", "Failed to create hike: " + error.message);
        }
    };

    return (
        <ScrollView style={{ flex: 1, padding: 16, backgroundColor: "#fff" }}>
            <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 12 }}>Create Hike</Text>
            <TextInput placeholder="Name *" value={name} onChangeText={setName} style={s.input} />
            <TextInput placeholder="Location *" value={location} onChangeText={setLocation} style={s.input} />
            <TextInput placeholder="Date *" value={date} onChangeText={setDate} style={s.input} />
            <TextInput placeholder="Length (km)" value={lengthKm} onChangeText={setLengthKm} keyboardType="numeric" style={s.input} />

            <Text style={{ marginBottom: 8, fontWeight: "bold" }}>Parking Available *</Text>
            <View style={{ flexDirection: "row", marginBottom: 16 }}>
                <TouchableOpacity
                    onPress={() => setParking("Yes")}
                    style={{
                        flexDirection: "row",
                        alignItems: "center",
                        marginRight: 20,
                        padding: 8,
                    }}
                >
                    <View style={{
                        height: 20,
                        width: 20,
                        borderRadius: 10,
                        borderWidth: 2,
                        borderColor: parking === "Yes" ? "#007AFF" : "#ccc",
                        backgroundColor: parking === "Yes" ? "#007AFF" : "transparent",
                        marginRight: 8,
                        justifyContent: "center",
                        alignItems: "center",
                    }}>
                        {parking === "Yes" && <View style={{ height: 10, width: 10, borderRadius: 5, backgroundColor: "#fff" }} />}
                    </View>
                    <Text>Yes</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => setParking("No")}
                    style={{
                        flexDirection: "row",
                        alignItems: "center",
                        padding: 8,
                    }}
                >
                    <View style={{
                        height: 20,
                        width: 20,
                        borderRadius: 10,
                        borderWidth: 2,
                        borderColor: parking === "No" ? "#007AFF" : "#ccc",
                        backgroundColor: parking === "No" ? "#007AFF" : "transparent",
                        marginRight: 8,
                        justifyContent: "center",
                        alignItems: "center",
                    }}>
                        {parking === "No" && <View style={{ height: 10, width: 10, borderRadius: 5, backgroundColor: "#fff" }} />}
                    </View>
                    <Text>No</Text>
                </TouchableOpacity>
            </View>

            <Text style={{ marginBottom: 8, fontWeight: "bold" }}>Difficulty *</Text>
            <View style={{ borderWidth: 1, borderColor: "#ddd", borderRadius: 6, marginBottom: 10 }}>
                <Picker
                    selectedValue={difficulty}
                    onValueChange={(itemValue) => setDifficulty(itemValue)}
                    style={{ height: 50 }}
                >
                    <Picker.Item label="Easy" value="Easy" />
                    <Picker.Item label="Moderate" value="Moderate" />
                    <Picker.Item label="Hard" value="Hard" />
                </Picker>
            </View>
            <TextInput placeholder="Description (optional)" value={description} onChangeText={setDescription} multiline style={s.input} />
            <TextInput placeholder="Weather (optional)" value={weather} onChangeText={setWeather} style={s.input} />
            <TextInput placeholder="Wildlife (optional)" value={wildlife} onChangeText={setWildlife} style={s.input} />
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


