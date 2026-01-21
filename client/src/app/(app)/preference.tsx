import { View, Text, TouchableOpacity, Switch, ScrollView, Alert } from "react-native";
import React, { useState } from "react";
import { useRouter } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function Preference() {
    const router = useRouter();

    // Example preference states
    const [darkMode, setDarkMode] = useState(false);
    const [autoSync, setAutoSync] = useState(false);

    // Handler for unavailable settings
    const handleUnavailable = () => {
        Alert.alert("Coming Soon", "This feature is not available yet. Stay tuned!");
    };

    return (
        <View className="flex-1 bg-gray-50">
            {/* Header */}
            <View className="flex-row items-center px-4 pt-12 pb-6 bg-white shadow">
                <TouchableOpacity
                    onPress={() => router.back()}
                    className="p-2 bg-gray-200 rounded-full"
                >
                    <Ionicons name="chevron-back" size={24} color="#1f2937" />
                </TouchableOpacity>
                <Text className="ml-4 text-xl font-bold text-gray-900">Preferences</Text>
            </View>

            {/* Preferences List */}
            <ScrollView className="px-6 mt-6">
                {/* Dark Mode (Unavailable) */}
                <TouchableOpacity
                    onPress={handleUnavailable}
                    activeOpacity={0.8}
                    className="flex-row justify-between items-center bg-white p-4 rounded-2xl mb-4 shadow"
                >
                    <Text className="text-gray-400 font-semibold text-lg">Dark Mode</Text>
                    <Switch
                        value={darkMode}
                        onValueChange={() => { }}
                        trackColor={{ false: "#d1d5db", true: "#3b82f6" }}
                        thumbColor={"#f9fafb"}
                        disabled
                    />
                </TouchableOpacity>

                {/* Notifications (Always ON, Disabled) */}
                <View className="flex-row justify-between items-center bg-white p-4 rounded-2xl mb-4 shadow">
                    <Text className="text-gray-900 font-semibold text-lg">Notifications</Text>
                    <Switch
                        value={true}
                        onValueChange={() => { }}
                        trackColor={{ false: "#d1d5db", true: "#3b82f6" }}
                        thumbColor={"#2563eb"}
                        disabled
                    />
                </View>

                {/* Auto Sync (Unavailable) */}
                <TouchableOpacity
                    onPress={handleUnavailable}
                    activeOpacity={0.8}
                    className="flex-row justify-between items-center bg-white p-4 rounded-2xl mb-4 shadow"
                >
                    <Text className="text-gray-400 font-semibold text-lg">Auto Sync</Text>
                    <Switch
                        value={autoSync}
                        onValueChange={() => { }}
                        trackColor={{ false: "#d1d5db", true: "#3b82f6" }}
                        thumbColor={"#f9fafb"}
                        disabled
                    />
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
}
