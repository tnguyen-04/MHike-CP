import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";

export default function ObservationItem({ item, onEdit, onDelete }) {
    const formatTime = (timestamp) => {
        if (!timestamp) return "";
        const date = new Date(timestamp);
        const day = String(date.getDate()).padStart(2, "0");
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const year = date.getFullYear();
        const hours = String(date.getHours()).padStart(2, "0");
        const minutes = String(date.getMinutes()).padStart(2, "0");
        return `${day}/${month}/${year} ${hours}:${minutes}`;
    };

    return (
        <View style={{ backgroundColor: "#fff", padding: 12, borderRadius: 8, borderWidth: 1, borderColor: "#eee" }}>
            <Text style={{ fontWeight: "bold", fontSize: 16 }}>{item.observation || "No observation"}</Text>
            {item.timeOfObservation && (
                <Text style={{ color: "#666", marginTop: 4 }}>{formatTime(item.timeOfObservation)}</Text>
            )}
            {!!item.additionalComments && (
                <Text style={{ marginTop: 6 }}>{item.additionalComments}</Text>
            )}
            {!!item.imageUrl && (
                <Image source={{ uri: item.imageUrl }} style={{ width: "100%", height: 180, marginTop: 10, borderRadius: 6 }} />
            )}

            {(onEdit || onDelete) && (
                <View style={{ flexDirection: "row", justifyContent: "flex-end", marginTop: 10 }}>
                    {onEdit && (
                        <TouchableOpacity
                            onPress={onEdit}
                            style={{
                                paddingVertical: 6,
                                paddingHorizontal: 12,
                                borderRadius: 6,
                                borderWidth: 1,
                                borderColor: "#007AFF",
                                marginRight: 8
                            }}
                        >
                            <Text style={{ color: "#007AFF", fontWeight: "600" }}>Edit</Text>
                        </TouchableOpacity>
                    )}
                    {onDelete && (
                        <TouchableOpacity
                            onPress={onDelete}
                            style={{
                                paddingVertical: 6,
                                paddingHorizontal: 12,
                                borderRadius: 6,
                                borderWidth: 1,
                                borderColor: "#FF3B30"
                            }}
                        >
                            <Text style={{ color: "#FF3B30", fontWeight: "600" }}>Delete</Text>
                        </TouchableOpacity>
                    )}
                </View>
            )}
        </View>
    );
}


