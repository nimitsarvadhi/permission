import { StyleSheet, TouchableOpacity, View, FlatList, Linking, Alert, TextInput } from "react-native";
import { useEffect, useMemo, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import * as Contacts from "expo-contacts";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import { Colors } from "@/constants/theme";

export default function ContactsPermissionScreen() {
  const [contacts, setContacts] = useState<any[]>([]);
  const [granted, setGranted] = useState(false);
  const [query, setQuery] = useState("");

  const loadContacts = async () => {
    const { status } = await Contacts.requestPermissionsAsync();

    if (status === "granted") {
      setGranted(true);
      const { data } = await Contacts.getContactsAsync({
        fields: [Contacts.Fields.Name, Contacts.Fields.PhoneNumbers],
      });
      setContacts(data);
    }
  };

  useEffect(() => {
    Contacts.getPermissionsAsync().then((res) => {
      if (res.status === "granted") loadContacts();
    });
  }, []);

  if (!granted) {
    return (
      <ThemedView style={styles.center}>
        <ThemedText type="title" style={styles.title}>
          Contacts access needed
        </ThemedText>
        <ThemedText style={styles.text}>
          Allow access to your address book so you can quickly pick people from
          your contacts.
        </ThemedText>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={loadContacts}
          activeOpacity={0.85}
        >
          <ThemedText style={styles.primaryButtonText}>
            Grant contacts permission
          </ThemedText>
        </TouchableOpacity>
      </ThemedView>
    );
  }

  const handleCall = (contact: any) => {
    const phone = contact?.phoneNumbers?.[0]?.number;

    if (!phone) {
      Alert.alert("No phone number", "This contact does not have a phone number.");
      return;
    }

    const telUrl = `tel:${phone}`;
    Linking.openURL(telUrl).catch(() => {
      Alert.alert("Unable to start call", "Your device cannot place this call.");
    });
  };

  const filteredContacts = useMemo(() => {
    if (!query.trim()) return contacts;

    const lower = query.toLowerCase();

    return contacts.filter((c) => {
      const nameMatch = c.name?.toLowerCase().includes(lower);
      const phoneMatch = c.phoneNumbers?.some((p: any) =>
        p.number?.toLowerCase().includes(lower)
      );
      return nameMatch || phoneMatch;
    });
  }, [contacts, query]);

  return (
    <ThemedView style={styles.listContainer}>
      <ThemedText type="title" style={styles.listTitle}>
        Contacts
      </ThemedText>

      <View style={styles.searchRow}>
        <TextInput
          placeholder="Search by name or number"
          value={query}
          onChangeText={setQuery}
          style={styles.searchInput}
          placeholderTextColor="#94A3B8"
        />
        {query.length > 0 && (
          <TouchableOpacity
            onPress={() => setQuery("")}
            style={styles.clearButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="close-circle" size={22} color="#94A3B8" />
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={filteredContacts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => {
          const phone = item?.phoneNumbers?.[0]?.number;

          return (
            <TouchableOpacity
              style={styles.contactRow}
              activeOpacity={0.7}
              onPress={() => handleCall(item)}
            >
              <ThemedText style={styles.avatar}>
                {item.name?.[0]?.toUpperCase() ?? "?"}
              </ThemedText>
              <View style={styles.contactInfo}>
                <ThemedText style={styles.contactName}>{item.name}</ThemedText>
                {phone && (
                  <ThemedText style={styles.contactPhone}>{phone}</ThemedText>
                )}
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </ThemedView>
  );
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
  listContainer: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 16,
  },
  listTitle: {
    marginBottom: 12,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    paddingRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
  },
  clearButton: {
    padding: 4,
  },
  listContent: {
    paddingBottom: 16,
  },
  contactRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#E2E8F0",
    textAlign: "center",
    textAlignVertical: "center",
    marginRight: 12,
    fontWeight: "600",
  },
  contactName: {
    flex: 1,
  },
  contactInfo: {
    flex: 1,
  },
  contactPhone: {
    fontSize: 13,
    opacity: 0.7,
    marginTop: 2,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#E2E8F0",
  },
});
