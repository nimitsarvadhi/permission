import { View, StyleSheet } from "react-native";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";

export default function FireScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Phone auth (Firebase)
      </ThemedText>
      <ThemedText style={styles.message}>
        Phone sign-in with OTP is not available in this build. expo-firebase-recaptcha is not compatible with Expo SDK 54.
      </ThemedText>
      <ThemedText style={styles.hint}>
        For production phone auth, use React Native Firebase (@react-native-firebase/app, @react-native-firebase/auth) with a development build.
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  title: {
    marginBottom: 16,
  },
  message: {
    opacity: 0.9,
    marginBottom: 12,
  },
  hint: {
    fontSize: 14,
    opacity: 0.7,
  },
});
