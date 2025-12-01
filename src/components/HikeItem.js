import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

export default function HikeItem({ hike, onPress, onEdit, onDelete }) {
    const formatDate = (dateValue) => {
        if (!dateValue) return "";
        if (typeof dateValue === "number") {
            const date = new Date(dateValue);
            return date.toLocaleDateString();
        }
        return String(dateValue);
    };

    const description = (hike.description || "").trim();
    const weather = (hike.weather || "").trim();

    return (
        <View style={{ backgroundColor: "#fff", padding: 12, borderRadius: 8, borderWidth: 1, borderColor: "#eee" }}>
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={onPress}
                disabled={!onPress}
            >
            <Text style={{ fontWeight: "bold", fontSize: 16 }}>{hike.name || "Unnamed Hike"}</Text>
            <Text style={{ color: "#666", marginTop: 4 }}>
                {hike.location || "Unknown"} • {formatDate(hike.date)}
            </Text>
            <Text style={{ color: "#666", marginTop: 4 }}>
                {hike.length || hike.lengthKm || 0} km • {hike.difficulty || "Unknown"}
            </Text>
                {description.length > 0 && (
                    <Text style={{ color: "#555", marginTop: 6 }}>{description}</Text>
                )}
                {weather.length > 0 && (
                    <Text style={{ color: "#777", marginTop: 4, fontStyle: "italic" }}>
                        Weather: {weather}
                    </Text>
                )}
            </TouchableOpacity>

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


