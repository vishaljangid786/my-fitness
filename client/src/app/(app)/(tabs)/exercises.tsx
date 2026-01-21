import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  RefreshControl,
<<<<<<< HEAD
  ActivityIndicator,
} from "react-native";
import { useFocusEffect } from "expo-router";
import { useAuth, useUser } from "@clerk/clerk-expo";
=======
} from "react-native";
import { useFocusEffect } from "expo-router";
import { useAuth } from "@clerk/clerk-expo";
>>>>>>> origin/main

import { useCallback } from "react";

import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
type Exercise = any;
import ExerciseCard from "@/app/components/ExerciseCard";
import { EXERCISES_API } from "@/lib/api";

// Sanity removed: exercisesQuery left out

export default function Exercises() {
  const { getToken } = useAuth();
<<<<<<< HEAD
  const [loading, setLoading] = useState(true); // true initially
=======

>>>>>>> origin/main
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [filteredExercises, setFilteredExercises] = useState<Exercise[]>([]);
  const [isDimmed, setIsDimmed] = useState(false);
<<<<<<< HEAD
  const { user, isLoaded } = useUser();

=======
>>>>>>> origin/main
  useFocusEffect(
    useCallback(() => {
      setIsDimmed(false); // 🔥 Reset dim when user returns
    }, [])
  );

  const fetchExercises = async () => {
    try {
<<<<<<< HEAD
      setLoading(true); // 🔥 start loading
=======
>>>>>>> origin/main
      const token = await getToken();
      const response = await fetch(EXERCISES_API, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const result = await response.json();
      if (result.success) {
<<<<<<< HEAD
        setExercises(result.data);
        setFilteredExercises(result.data);
      } else {
        console.error("API error:", result.error);
        setExercises([]);
        setFilteredExercises([]);
      }
    } catch (error) {
      console.error("Error fetching exercises:", error);
      setExercises([]);
      setFilteredExercises([]);
    } finally {
      setLoading(false); // 🔥 stop loading
    }
  };

  useEffect(() => {
    fetchExercises();
  }, []);

  const deleteExercises = async (id: any) => {
    try {
      const token = await getToken();
      const response = await fetch(EXERCISES_API + `/${id}`, {
        method: "delete",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const result = await response.json();
      if (result.success) {
        setExercises(result.data); // store all exercises
        fetchExercises()
=======
        setExercises(result.data); // store all exercises
>>>>>>> origin/main
        setFilteredExercises(result.data); // also update filtered
      } else {
        console.error("API error:", result.error);
      }
    } catch (error) {
      console.error("Error fetching exercises:", error);
    }
  };

  useEffect(() => {
<<<<<<< HEAD
    if (!Array.isArray(exercises) || exercises.length === 0) {
      setFilteredExercises([]);
      return;
    }

    const filtered = exercises.filter((exercise: Exercise) =>
      exercise.name?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    setFilteredExercises(filtered);
  }, [searchQuery, exercises]);




=======
    fetchExercises();
  }, []);

  useEffect(() => {
    // Only filter if we have exercises loaded
    if (exercises.length === 0) {
      setFilteredExercises([]);
      return;
    }
    const filtered = exercises.filter((exercise: Exercise) =>
      exercise.name?.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredExercises(filtered);
  }, [searchQuery, exercises]);

>>>>>>> origin/main
  const onRefresh = async () => {
    setRefreshing(true);
    await fetchExercises();
    setRefreshing(false);
  };

  return (
    <SafeAreaView
      className="flex-1 bg-gray-50">
      {isDimmed && (
        <View
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
<<<<<<< HEAD
            zIndex: 10,
=======
            zIndex:10,
>>>>>>> origin/main
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.4)",
          }}
        />
      )}
      {/* Header */}
      <View className="px-6 py-4 bg-white border-b border-gray-200">
        <Text className="text-2xl font-bold text-gray-900">
          Exercises Library
        </Text>
        <Text className="text-gray-600 mt-1">
          Discover and master new exercises
        </Text>

        {/* Search Bar */}
        <View className="flex-row items-center bg-gray-100 rounded-xl px-4 py-3 mt-4">
          <Ionicons name="search" size={20} color="#6b7280" />
          <TextInput
            className="flex-1 ml-3 text-gray-800"
            placeholder="Search exercises..."
            placeholderTextColor="#9ca3af"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Ionicons name="close-circle" size={20} color="#6b7280" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Exercises List */}
      <FlatList
        data={filteredExercises}
        keyExtractor={(item) => item._id || item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 24 }}
        renderItem={({ item }) => (
          <ExerciseCard
            item={item}
            onPress={() => {
<<<<<<< HEAD
              setIsDimmed(true);
              router.push(`/exercise-detail?id=${item._id || item.id}`);
            }}
            onDelete={() => deleteExercises(item._id || item.id)}
            showChevron={true} // optional
=======
              setIsDimmed(true); // 🔥 DIM when user taps
              router.push(`/exercise-detail?id=${item._id || item.id}`);
            }}
>>>>>>> origin/main
          />
        )}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={["#3B82F6"]}
            tintColor="#3B82F6"
            title="Pull to refresh exercises"
            titleColor="#6b7280"
          />
        }
        ListEmptyComponent={
          <View className="bg-white rounded-2xl p-8 items-center">
<<<<<<< HEAD
            {loading ? (
              <>
                <ActivityIndicator size="large" color="#3B82F6" />
                <Text className="text-gray-600 mt-4">Loading exercises...</Text>
              </>
            ) : (
              <>
                <Ionicons name="fitness-outline" size={64} color="#9CA3AF" />
                <Text className="text-xl font-semibold text-gray-900 mt-4">
                  {searchQuery ? "No exercises found" : "No exercises available"}
                </Text>
                <Text className="text-gray-600 text-center mt-2">
                  {searchQuery
                    ? "Try adjusting your search"
                    : "Add new exercises to get started"}
                </Text>
              </>
            )}
          </View>
        }

=======
            <Ionicons name="fitness-outline" size={64} color="#9CA3AF" />
            <Text className="text-xl font-semibold text-gray-900 mt-4">
              {searchQuery ? "No exercises found" : "Loading exercises..."}
            </Text>
            <Text className="text-gray-600 text-center mt-2">
              {searchQuery
                ? "Try adjusting your search"
                : "Your exercises will appear here"}
            </Text>
          </View>
        }
>>>>>>> origin/main
      />
    </SafeAreaView>
  );
}
