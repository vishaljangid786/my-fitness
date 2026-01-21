import { View, Text, TouchableOpacity, Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
<<<<<<< HEAD
import Ionicons from "@expo/vector-icons/Ionicons";
import { useUser } from "@clerk/clerk-expo";

type Exercise = any;
=======
type Exercise = any;
import Ionicons from "@expo/vector-icons/Ionicons";
>>>>>>> origin/main

export const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "Beginner":
      return "bg-green-500";
    case "Intermediate":
      return "bg-yellow-500";
    case "Advanced":
      return "bg-red-500";
    default:
      return "bg-gray-500";
  }
};

export const getDifficultyText = (difficulty: string) => {
  switch (difficulty) {
    case "Beginner":
      return "Beginner";
    case "Intermediate":
      return "Intermediate";
    case "Advanced":
      return "Advanced";
    default:
      return "Unknown";
  }
};

interface ExerciseCardProps {
  item: Exercise;
  onPress: () => void;
<<<<<<< HEAD
  onDelete?: () => void;
=======
>>>>>>> origin/main
  showChevron?: boolean;
}

export default function ExerciseCard({
  item,
  onPress,
<<<<<<< HEAD
  onDelete,
  showChevron = false,
}: ExerciseCardProps) {

  const { user, isLoaded } = useUser();

  return (
    <TouchableOpacity
      className="bg-white rounded-2xl mb-4 shadow-lg border border-gray-100"
      onPress={onPress}
    >
      <View className="flex-row p-6 items-center relative">
        {/* Image / Icon */}
=======
  showChevron = false,
}: ExerciseCardProps) {

  return (
    <TouchableOpacity
      className="bg-white rounded-2xl mb-4 shadow-lg border border-gray-100"
      onPress={onPress}>
      <View className="flex-row p-6">
>>>>>>> origin/main
        <View className="w-20 h-20 bg-white rounded-xl mr-4 overflow-hidden">
          {item.imageUrl ? (
            <Image source={{ uri: item.imageUrl }} className="w-full h-full" />
          ) : (
            <LinearGradient
              colors={["#3B82F6", "#9333EA"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{
                flex: 1,
                alignItems: "center",
                justifyContent: "center",
<<<<<<< HEAD
              }}
            >
=======
              }}>
>>>>>>> origin/main
              <Ionicons name="fitness" size={50} color="white" />
            </LinearGradient>
          )}
        </View>

<<<<<<< HEAD
        {/* Text + Difficulty */}
        <View className="flex-1 justify-between">
          <View>
            <View className="flex flex-row">
              <View className="w-fit">
                <Text className="text-lg font-bold text-gray-900 mb-1">
                  {item.name}
                </Text>
                <Text className="text-sm text-gray-400 mb-2" numberOfLines={2}>
                  {item.description || "No Description"}
                </Text>
              </View>
            </View>
          </View>

          {/* Difficulty & Chevron */}
          <View className="flex-row items-center justify-between">
            <View
              className={`px-3 py-1 rounded-full ${getDifficultyColor(
                item.difficulty
              )}`}
            >
=======
        <View className="flex-1 justify-between">
          <View>
            <Text className="text-lg font-bold text-gray-900 mb-1">
              {item.name}
            </Text>
            <Text className="text-sm text-gray-400 mb-2" numberOfLines={2}>
              {item.description || "No Description"}
            </Text>
          </View>

          <View className="flex-row items-center justify-between">
            <View
              className={`px-3 py-1  rounded-full ${getDifficultyColor(
                item.difficulty
              )}`}>
>>>>>>> origin/main
              <Text className="text-xs font-semibold text-white">
                {getDifficultyText(item.difficulty)}
              </Text>
            </View>

<<<<<<< HEAD
            <View className="flex-row items-center">
              {showChevron && (
                <TouchableOpacity>
                  <Ionicons name="chevron-forward" size={20} color="#6B7280" />
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>

        {/* 🔥 Delete Icon */}
        {user?.primaryEmailAddress?.emailAddress ===
          "vishaljangid80550786@gmail.com" && (
            <TouchableOpacity
              onPress={onDelete}
              className="absolute top-4 right-4 bg-red-100 p-2 rounded-full shadow-md"
              style={{ elevation: 3 }}
            >
              <Ionicons name="trash-outline" size={24} color="#EF4444" />
            </TouchableOpacity>
          )}
      </View>
    </TouchableOpacity>

=======
            {showChevron && (
              <TouchableOpacity>
                <Ionicons name="chevron-forward" size={20} color="#6B7280" />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
>>>>>>> origin/main
  );
}
