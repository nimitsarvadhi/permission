import { StyleSheet, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import { useAuth } from "@/contexts/AuthContext";
import { Colors } from "@/constants/theme";

export default function HomeScreen() {
  const router = useRouter();
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    router.replace("/login");
  };

  return (
    <ThemedView style={styles.container}>
      <TouchableOpacity
        style={styles.logoutButton}
        onPress={handleLogout}
        activeOpacity={0.7}
      >
        <ThemedText type="link">Sign out</ThemedText>
      </TouchableOpacity>
      <ThemedText type="title" style={styles.title}>
        Permission Tracker
      </ThemedText>

      <ThemedText type="subtitle" style={styles.subtitle}>
        Manage camera, contacts and gallery access in one place.
      </ThemedText>

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => router.push("/permissions")}
        activeOpacity={0.8}
      >
        <ThemedText style={styles.primaryButtonText}>
          Go to Permissions
        </ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    gap: 24,
  },
  logoutButton: {
    position: "absolute",
    top: 48,
    right: 24,
  },
  title: {
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
    opacity: 0.8,
  },
  primaryButton: {
    marginTop: 12,
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 999,
    backgroundColor: Colors.light.tint,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
});
