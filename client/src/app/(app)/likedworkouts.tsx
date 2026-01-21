import React, { useCallback, useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
    RefreshControl,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useUser } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import { WORKOUTS_API } from "../../lib/api";

// --- Type Definitions ---
type WorkoutSet = {
    reps: number;
    weight: number;
    weightUnit: "kg" | "lbs";
    _key: string;
};

type Exercise = {
    _id: string;
    name: string;
    sets: WorkoutSet[];
    _key: string;
};

type Workout = {
    _id: string;
    dateTime: string;
    duration: number;
    exercises: Exercise[];
    likedBy?: string[];
};

export default function LikedWorkouts() {
    const router = useRouter();
    const { user } = useUser();

    const [likedWorkouts, setLikedWorkouts] = useState<Workout[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");

    const fetchLikedWorkouts = useCallback(async () => {
        if (!user?.id) return;
        setError("");
        setRefreshing(true);
        try {
            const res = await fetch(`${WORKOUTS_API}/liked/${user.id}`);
            const data = await res.json();

            if (res.ok && data.success) {
                setLikedWorkouts(data.data);
            } else {
                throw new Error(data.error || "Failed to fetch liked workouts");
            }
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [user?.id]);

    useEffect(() => {
        fetchLikedWorkouts();
    }, [fetchLikedWorkouts]);

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
        });
    };

    const formatDuration = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
    };

    const calculateTotalSets = (exercises: Exercise[] = []) =>
        exercises.reduce((sum, ex) => sum + (ex.sets?.length || 0), 0);

    // --- Loading State ---
    if (loading) {
        return (
            <SafeAreaView className="flex-1 bg-gray-50">
                <View className="px-6 py-4 bg-white border-b border-gray-200">
                    <Text className="text-2xl font-bold text-gray-900">
                        Liked Workouts
                    </Text>
                </View>
                <View className="flex-1 items-center justify-center">
                    <ActivityIndicator size="large" color="#3B82F6" />
                    <Text className="text-gray-600 mt-4">Loading liked workouts...</Text>
                </View>
            </SafeAreaView>
        );
    }
    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            {/* Header */}
            <View className="flex-row px-2 gap-4 py-4 items-center border-b border-gray-200 bg-white">
                <TouchableOpacity onPress={()=>router.back()} >
                    <Ionicons name="chevron-back" size={32} color="gray" />
                </TouchableOpacity>
                <View className=" bg-white border-b border-gray-200">
                <Text className="text-2xl font-bold text-gray-900">Liked Workouts</Text>
                <Text className="text-gray-600 mt-1">
                    {likedWorkouts.length} workout
                    {likedWorkouts.length !== 1 ? "s" : ""} liked
                </Text>
            </View>
            </View>

            <ScrollView
                className="flex-1"
                contentContainerStyle={{ padding: 24 }}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={fetchLikedWorkouts}
                        colors={["#3B82F6"]}
                    />
                }
            >
                {error ? (
                    <View className="bg-white rounded-2xl p-6 border border-red-200">
                        <Text className="text-red-600 font-semibold">Error</Text>
                        <Text className="text-red-500 mt-1">{error}</Text>
                    </View>
                ) : likedWorkouts.length === 0 ? (
                    <View className="bg-white rounded-2xl p-8 items-center">
                        <Ionicons name="heart-outline" size={64} color="#9CA3AF" />
                        <Text className="text-xl font-semibold text-gray-900 mt-4">
                            No liked workouts
                        </Text>
                        <Text className="text-gray-500 mt-1 text-center">
                            Like a workout to see it here.
                        </Text>
                    </View>
                ) : (
                    likedWorkouts.map((workout) => (
                        <TouchableOpacity
                            key={workout._id}
                            className="bg-white rounded-xl shadow-md p-4 mb-4 border border-gray-200"
                            onPress={() =>
                                router.push({
                                    pathname: "/history-detail",
                                    params: { workoutId: workout._id },
                                })
                            }
                        >
                            <View className="flex-row justify-between items-start mb-2">
                                <Text className="text-lg font-semibold text-gray-900">
                                    {formatDate(workout.dateTime)}
                                </Text>
                                <Ionicons name="heart" size={24} color="#ef4444" />
                            </View>

                            <View className="flex-row items-center mb-3">
                                <Ionicons name="time-outline" size={16} color="#6b7280" />
                                <Text className="ml-1 text-base text-gray-600 mr-4">
                                    {formatDuration(workout.duration)}
                                </Text>

                                <View className="bg-gray-100 px-2 py-1 rounded-full mr-2">
                                    <Text className="text-xs font-medium text-gray-700">
                                        {workout.exercises.length} exercise
                                        {workout.exercises.length !== 1 ? "s" : ""}
                                    </Text>
                                </View>

                                <View className="bg-gray-100 px-2 py-1 rounded-full">
                                    <Text className="text-xs font-medium text-gray-700">
                                        {calculateTotalSets(workout.exercises)} sets
                                    </Text>
                                </View>
                            </View>

                            <View className="flex-row flex-wrap">
                                {workout.exercises.slice(0, 3).map((ex, idx) => (
                                    <View
                                        key={ex._key || ex._id || `${ex.name}-${idx}`}
                                        className="bg-blue-500/10 px-2 py-1 rounded-full mr-2 mb-2"
                                    >
                                        <Text className="text-xs font-medium text-blue-700">
                                            {ex.name}
                                        </Text>
                                    </View>
                                ))}
                            </View>
                        </TouchableOpacity>
                    ))
                )}

                <View style={{ height: 100 }} />
            </ScrollView>
        </SafeAreaView>
    );
}
