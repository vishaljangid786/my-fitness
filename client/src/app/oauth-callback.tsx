import React, { useEffect } from "react";
import { View, Text } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "@clerk/clerk-expo";

/**
 * OAuth Callback route for Expo + Clerk
 * Shows loader while redirecting user
 */
export default function OAuthCallback() {
    const { isSignedIn } = useAuth();
    const router = useRouter();

    useEffect(() => {
        // On mobile/web redirect, check if user is signed in
        if (isSignedIn) {
            router.replace("/"); // Go to home if signed in
        } else {
            router.replace("/sign-in"); // fallback
        }
    }, [isSignedIn]);

    return (
        <View className="flex-1 items-center justify-center bg-white">
            <Text className="text-lg font-semibold">Signing you in...</Text>
        </View>
    );
}
