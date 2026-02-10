import { View, Image, FlatList, StyleSheet, TouchableOpacity } from "react-native";
import { useState, useEffect } from "react";
import * as ImagePicker from "expo-image-picker";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import { Colors } from "@/constants/theme";

export default function GalleryPermissionScreen() {
  const [images, setImages] = useState<string[]>([]);

  useEffect(() => {
    ImagePicker.getMediaLibraryPermissionsAsync().then((res) => {
      if (res.status === "undetermined") {
        ImagePicker.requestMediaLibraryPermissionsAsync();
      }
    });
  }, []);

  const pickImages = async (multiple: boolean) => {
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsMultipleSelection: multiple,
      selectionLimit: multiple ? 5 : 1,
    });

    if (!result.canceled) {
      setImages(result.assets.map((img) => img.uri));
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Gallery access
      </ThemedText>
      <ThemedText style={styles.subtitle}>
        Choose photos from your library with full or limited access.
      </ThemedText>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => pickImages(false)}
          activeOpacity={0.85}
        >
          <ThemedText style={styles.primaryButtonText}>
            Full gallery
          </ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => pickImages(true)}
          activeOpacity={0.85}
        >
          <ThemedText style={styles.secondaryButtonText}>
            Selected photos
          </ThemedText>
        </TouchableOpacity>
      </View>

      <FlatList
        data={images}
        numColumns={3}
        keyExtractor={(item) => item}
        contentContainerStyle={styles.grid}
        ListEmptyComponent={
          <ThemedText style={styles.emptyState}>
            No photos selected yet.
          </ThemedText>
        }
        renderItem={({ item }) => (
          <Image source={{ uri: item }} style={styles.image} />
        )}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 16,
  },
  title: {
    marginBottom: 6,
  },
  subtitle: {
    opacity: 0.8,
    marginBottom: 16,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 16,
  },
  primaryButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 999,
    backgroundColor: Colors.light.tint,
    alignItems: "center",
  },
  primaryButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
  },
  secondaryButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.light.tint,
    alignItems: "center",
  },
  secondaryButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.light.tint,
  },
  grid: {
    paddingTop: 8,
    paddingBottom: 16,
  },
  emptyState: {
    textAlign: "center",
    opacity: 0.6,
    marginTop: 32,
  },
  image: {
    width: 100,
    height: 100,
    margin: 5,
    borderRadius: 8,
  },
});
