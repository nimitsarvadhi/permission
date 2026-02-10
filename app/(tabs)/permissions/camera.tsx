import { StyleSheet, TouchableOpacity } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useEffect } from "react";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import { Colors } from "@/constants/theme";

export default function CameraPermissionScreen() {
  const [permission, requestPermission] = useCameraPermissions();

  useEffect(() => {
    if (permission?.status === "undetermined") {
      requestPermission();
    }
  }, [permission]);

  if (!permission) {
    return (
      <ThemedView style={styles.center}>
        <ThemedText>Checking camera permission…</ThemedText>
      </ThemedView>
    );
  }

  if (!permission.granted) {
    return (
      <ThemedView style={styles.center}>
        <ThemedText type="title" style={styles.title}>
          Camera access needed
        </ThemedText>
        <ThemedText style={styles.text}>
          To preview and capture photos from this app, please allow access to
          your camera.
        </ThemedText>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={requestPermission}
          activeOpacity={0.85}
        >
          <ThemedText style={styles.primaryButtonText}>
            Grant camera permission
          </ThemedText>
        </TouchableOpacity>
      </ThemedView>
    );
  }

  return <CameraView style={{ flex: 1 }} />;
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    gap: 16,
  },
  title: {
    textAlign: "center",
  },
  text: {
    textAlign: "center",
    opacity: 0.8,
  },
  primaryButton: {
    marginTop: 8,
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 999,
    backgroundColor: Colors.light.tint,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
});
