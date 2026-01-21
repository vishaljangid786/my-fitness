import { View, Text, TouchableOpacity, ScrollView, Alert, Image } from "react-native";
import React from "react";
import { useRouter } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function HelpSupport() {
    const router = useRouter();

    // Example handler for future support links
    const handleComingSoon = () => {
        Alert.alert("Coming Soon", "Support options will be available here soon!");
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
                <Text className="ml-4 text-xl font-bold text-gray-900">Help & Support</Text>
            </View>

            {/* Content */}
            <ScrollView className="px-6 mt-6">
                <View className="items-center justify-center flex-1 mt-20">
                    {/* Illustration */}
                    <Image
                        source={{
                            uri: "https://img.icons8.com/ios-filled/100/000000/customer-support.png",
                        }}
                        className="w-24 h-24 mb-6"
                        resizeMode="contain"
                    />

                    {/* Main Heading */}
                    <Text className="text-2xl font-bold text-gray-900 mb-2 text-center">
                        Need Help?
                    </Text>

                    {/* Subtext */}
                    <Text className="text-gray-500 text-center text-base mb-6">
                        We’re here to help! Our support team and FAQs will be available soon.
                    </Text>

                    {/* Example buttons */}
                    <TouchableOpacity
                        onPress={handleComingSoon}
                        className="bg-blue-500 px-6 py-3 rounded-xl mb-4 shadow"
                    >
                        <Text className="text-white font-semibold text-lg">FAQs</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={handleComingSoon}
                        className="bg-green-500 px-6 py-3 rounded-xl shadow"
                    >
                        <Text className="text-white font-semibold text-lg">Contact Support</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    );
}
