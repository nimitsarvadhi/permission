import { StyleSheet, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import { Colors } from "@/constants/theme";

export default function PermissionsIndex() {
  const router = useRouter();

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Permissions
      </ThemedText>

      <ThemedText style={styles.description}>
        Review and control which features of your device this app can access.
      </ThemedText>

      <View style={styles.cardList}>
        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/permissions/camera")}
          activeOpacity={0.85}
        >
          <ThemedText type="subtitle" style={styles.cardTitle}>
            Camera
          </ThemedText>
          <ThemedText style={styles.cardText}>
            Capture photos and scan documents directly from the app.
          </ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/permissions/contacts")}
          activeOpacity={0.85}
        >
          <ThemedText type="subtitle" style={styles.cardTitle}>
            Contacts
          </ThemedText>
          <ThemedText style={styles.cardText}>
            Quickly select people from your address book when needed.
          </ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/permissions/gallery")}
          activeOpacity={0.85}
        >
          <ThemedText type="subtitle" style={styles.cardTitle}>
            Gallery
          </ThemedText>
          <ThemedText style={styles.cardText}>
            Choose existing photos and media from your library.
          </ThemedText>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
    gap: 16,
  },
  title: {
    textAlign: "left",
    marginBottom: 8,
  },
  description: {
    opacity: 0.8,
    marginBottom: 24,
  },
  cardList: {
    width: "100%",
    gap: 16,
  },
  card: {
    width: "100%",
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  cardTitle: {
    marginBottom: 4,
  },
  cardText: {
    opacity: 0.7,
  },
});
