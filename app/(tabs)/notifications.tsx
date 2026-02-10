import { useState, useEffect } from "react";
import { StyleSheet, TouchableOpacity, View, Alert, ScrollView } from "react-native";
import * as Notifications from "expo-notifications";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import { Colors } from "@/constants/theme";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export default function NotificationsScreen() {
  const [permission, setPermission] = useState<Notifications.PermissionStatus | null>(null);
  const [pushToken, setPushToken] = useState<string | null>(null);

  useEffect(() => {
    Notifications.getPermissionsAsync().then(({ status }) => setPermission(status));
    Notifications.getExpoPushTokenAsync()
      .then(({ data }) => setPushToken(data))
      .catch(() => setPushToken(null));
  }, []);

  const requestPermission = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    setPermission(status);
    if (status !== "granted") {
      Alert.alert("Permission denied", "Enable notifications in device settings.");
    }
  };

  const sendLocalNotification = async () => {
    if (permission !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      setPermission(status);
      if (status !== "granted") return;
    }

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Test Notification",
        body: "This is a push notification from Permission Tracker.",
        sound: true,
      },
      trigger: { seconds: 1 },
    });
    Alert.alert("Sent", "Notification will appear shortly.");
  };

  const sendImmediateNotification = async () => {
    if (permission !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      setPermission(status);
      if (status !== "granted") return;
    }

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Push Notification",
        body: "You received a push notification!",
        sound: true,
      },
      trigger: null,
    });
    Alert.alert("Sent", "Notification sent.");
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ThemedText type="title" style={styles.title}>
          Push Notifications
        </ThemedText>
        <ThemedText style={styles.subtitle}>
          Request permission and send test notifications.
        </ThemedText>

        <View style={styles.statusCard}>
          <ThemedText type="subtitle">Permission</ThemedText>
          <ThemedText style={styles.statusText}>
            {permission === null ? "Checking…" : permission === "granted" ? "Granted ✓" : "Denied"}
          </ThemedText>
          {permission !== "granted" && (
            <TouchableOpacity
              style={styles.permissionButton}
              onPress={requestPermission}
              activeOpacity={0.85}
            >
              <ThemedText style={styles.buttonText}>Allow notifications</ThemedText>
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={sendImmediateNotification}
          disabled={permission !== "granted"}
          activeOpacity={0.85}
        >
          <ThemedText style={styles.primaryButtonText}>Send push notification</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={sendLocalNotification}
          disabled={permission !== "granted"}
          activeOpacity={0.85}
        >
          <ThemedText style={styles.secondaryButtonText}>Send delayed (1 sec)</ThemedText>
        </TouchableOpacity>

        {pushToken && (
          <View style={styles.tokenSection}>
            <ThemedText type="subtitle" style={styles.tokenTitle}>
              Expo Push Token
            </ThemedText>
            <ThemedText style={styles.tokenText} selectable>
              {pushToken}
            </ThemedText>
            <ThemedText style={styles.tokenHint}>
              Use this token with Expo Push API to send notifications from a server.
            </ThemedText>
          </View>
        )}
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 40,
  },
  title: {
    marginBottom: 8,
  },
  subtitle: {
    opacity: 0.8,
    marginBottom: 32,
  },
  statusCard: {
    padding: 20,
    borderRadius: 16,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 24,
  },
  statusText: {
    marginTop: 8,
  },
  permissionButton: {
    marginTop: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: Colors.light.tint,
    alignSelf: "flex-start",
  },
  buttonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
  },
  primaryButton: {
    marginBottom: 12,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: Colors.light.tint,
    alignItems: "center",
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  secondaryButton: {
    marginBottom: 24,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.light.tint,
    alignItems: "center",
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.tint,
  },
  tokenSection: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  tokenTitle: {
    marginBottom: 8,
  },
  tokenText: {
    fontSize: 12,
    opacity: 0.9,
    marginBottom: 8,
  },
  tokenHint: {
    fontSize: 12,
    opacity: 0.7,
  },
});
