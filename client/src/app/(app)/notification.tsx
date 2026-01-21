import { View, Text, Image, TouchableOpacity } from "react-native";
import React from "react";
import { useRouter } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Notification() {
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            {/* Header with Back Button */}
            <View className="flex-row items-center px-4 pt-12 pb-6">
                <TouchableOpacity
                    onPress={() => router.back()}
                    className="p-2 bg-gray-200 rounded-full"
                >
                    <Ionicons name="chevron-back" size={24} color="#1f2937" />
                </TouchableOpacity>
                <Text className="ml-4 text-xl font-bold text-gray-900">Notifications</Text>
            </View>

            {/* Centered Content */}
            <View className="flex-1 items-center justify-center px-6">
                <Image
                    source={{
                        uri: "https://img.icons8.com/emoji/96/bell-emoji.png",
                    }}
                    className="w-24 h-24 mb-6"
                    resizeMode="contain"
                />

                <Text className="text-2xl font-bold text-gray-900 mb-2 text-center">
                    No Notifications Yet
                </Text>

                <Text className="text-gray-500 text-center text-base mb-4">
                    You're all caught up! Any new notifications will appear here.
                </Text>

                <Text className="text-gray-400 text-center text-sm">
                    Stay tuned, exciting updates are coming soon 🚀
                </Text>
            </View>
        </SafeAreaView>
    );
}
