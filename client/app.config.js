import 'dotenv/config';

export default {
  expo: {
    name: "Fitness App",
    slug: "fitness-app",
    scheme: "acme",
    orientation: "default",
    userInterfaceStyle: "automatic",
    icon: "./src/images/fitness-logo.png",
    splash: {
      image: "./src/images/app-icon.png",
      resizeMode: "contain",
      backgroundColor: "#c9c9c9"
    },
    assetBundlePatterns: ["**/*"],
    web: { output: "server" },
    android: {
      package: "com.jangidvishal.fitnessapp",
      permissions: [],
      adaptiveIcon: {
        foregroundImage: "./src/images/app-icon.png",
        backgroundColor: "#c9c9c9"
      }
    },
    ios: {
      bundleIdentifier: "com.jangidvishal.fitness-app",
      supportsTablet: true,
      infoPlist: { ITSAppUsesNonExemptEncryption: false }
    },
    plugins: [
      ["expo-router", { origin: "https://n" }],
      "expo-font",
      "expo-web-browser"
    ],
    extra: {
      groqApiKey: process.env.EXPO_PUBLIC_GROQ_API_KEY,
      router: { origin: "https://n" },
      eas: { projectId: "9535dba3-62d1-4828-8d86-b2796f27a33e" }
    }
  }
};
