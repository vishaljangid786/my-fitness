import React, { useMemo } from "react";
import { View, Text, ActivityIndicator } from "react-native";

type Workout = {
    _id: string;
    dateTime: string;
    duration: number;
    exercises: any[];
};

interface StatsCardProps {
    workouts: Workout[];
    loading: boolean;
    error?: string;
}

export default function StatsCard({ workouts, loading, error }: StatsCardProps) {
    const totalWorkouts = workouts.length;
    const totalDuration = workouts.reduce((sum, w) => sum + (w.duration || 0), 0);
    const averageDuration = totalWorkouts > 0 ? Math.round(totalDuration / totalWorkouts) : 0;

    const formatDuration = (seconds: number) => {
        if (!seconds) return "0s";
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        const hours = Math.floor(mins / 60);
        const remMins = mins % 60;
        if (hours > 0) return `${hours}h ${remMins}m`;
        if (mins > 0) return `${mins}m ${secs}s`;
        return `${secs}s`;
    };

    if (loading)
        return (
            <View className="bg-white rounded-3xl p-6 py-8 mt-6 shadow items-center">
                <ActivityIndicator size="large" color="#3B82F6" />
                <Text className="text-gray-500 mt-2">Loading stats...</Text>
            </View>
        );

    if (error)
        return (
            <View className="bg-white rounded-3xl p-6 py-8 mt-6 shadow items-center">
                <Text className="text-red-600 font-semibold">Unable to load</Text>
                <Text className="text-gray-500 mt-1 text-center">{error}</Text>
            </View>
        );

    return (
        <View className="bg-white rounded-3xl p-6 py-8 mt-6 shadow">
            <View className="flex-row justify-between">
                <View className="items-center gap-2">
                    <Text className="text-sm text-gray-500">Total Workouts</Text>
                    <Text className="text-2xl font-bold text-blue-600">{totalWorkouts}</Text>
                </View>

                <View className="items-center gap-2">
                    <Text className="text-sm text-gray-500">Total Time</Text>
                    <Text className="text-2xl font-bold text-green-600">
                        {formatDuration(totalDuration)}
                    </Text>
                </View>

                <View className="items-center gap-2">
                    <Text className="text-sm text-gray-500">Average Duration</Text>
                    <Text className="text-2xl font-bold text-purple-600">
                        {formatDuration(averageDuration)}
                    </Text>
                </View>
            </View>
            
        </View>
    );
}
