import { useTheme } from "@/context/ThemeContext";
import React, { useEffect, useState } from "react";
import { View, TouchableOpacity, Animated } from "react-native";

export default function ThemeToggle() {
    const { isDarkMode, toggleTheme } = useTheme();
    const [animValue] = useState(new Animated.Value(isDarkMode ? 1 : 0));

    // Animate toggle when context changes
    useEffect(() => {
        Animated.timing(animValue, {
            toValue: isDarkMode ? 1 : 0,
            duration: 300,
            useNativeDriver: false,
        }).start();
    }, [isDarkMode]);

    const translateX = animValue.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 42], // adjust based on pill width minus circle width
    });

    const lightOpacity = animValue.interpolate({ inputRange: [0, 1], outputRange: [1, 0] });
    const darkOpacity = animValue.interpolate({ inputRange: [0, 1], outputRange: [0, 1] });

    return (
        <View className="flex-row justify-center items-center mt-10">
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={toggleTheme} // just call context toggle
                className="relative w-24 h-12 rounded-full overflow-hidden bg-gray-400"
            >
                {/* Light background images */}
                <Animated.Image
                    source={{ uri: "https://static.wixstatic.com/media/1579cc_3ea235f6221e469fb4d1578d00beda26~mv2.png" }}
                    style={{ width: "100%", height: "100%", position: "absolute", opacity: lightOpacity }}
                    resizeMode="cover"
                />
                <Animated.Image
                    source={{ uri: "https://static.wixstatic.com/media/1579cc_ee0634402fa1432c9d2e8a9e6be6d68d~mv2.png" }}
                    style={{ width: "100%", height: "100%", position: "absolute", opacity: lightOpacity }}
                    resizeMode="cover"
                />

                {/* Dark background images */}
                <Animated.Image
                    source={{ uri: "https://static.wixstatic.com/media/1579cc_f72a8282d7ac4245abc897028d6d348b~mv2.png" }}
                    style={{ width: "100%", height: "100%", position: "absolute", opacity: darkOpacity }}
                    resizeMode="cover"
                />
                <Animated.Image
                    source={{ uri: "https://static.wixstatic.com/media/1579cc_085e050dac1942df924ba55293fac258~mv2.png" }}
                    style={{ width: "100%", height: "100%", position: "absolute", opacity: darkOpacity }}
                    resizeMode="cover"
                />
                <Animated.Image
                    source={{ uri: "https://static.wixstatic.com/media/1579cc_988153a8128747169c3649153e3736e6~mv2.png/v1/fill/w_560,h_128,al_c,lg_1,q_85,enc_avif,quality_auto/All%20stars.png" }}
                    style={{ width: "100%", height: "100%", position: "absolute", opacity: darkOpacity }}
                    resizeMode="cover"
                />

                {/* Parent Animated.View: BOTH circles move together */}
                <Animated.View
                    style={{
                        position: "absolute",
                        top: 6,
                        left: 6,
                        transform: [{ translateX }],
                    }}
                >
                    {/* Big semi-transparent circle */}
                    <View
                        style={{
                            width: 30,
                            height: 30,
                            borderRadius: 15,
                            backgroundColor: "rgba(255,255,255,0.7)",
                            justifyContent: "center",
                            alignItems: "center",
                        }}
                    >
                        {/* Front solid white circle */}
                        <View
                            style={{
                                width: 24,
                                height: 24,
                                borderRadius: 12,
                                backgroundColor: "white",
                            }}
                        />
                    </View>
                </Animated.View>
            </TouchableOpacity>
        </View>
    );
}
