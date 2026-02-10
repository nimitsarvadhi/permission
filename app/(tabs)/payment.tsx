import { useState } from "react";
import {
  StyleSheet,
  View,
  TextInput,
  TouchableOpacity,
  Linking,
  Alert,
  ScrollView,
} from "react-native";
import QRCode from "react-native-qrcode-svg";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import { Colors } from "@/constants/theme";

const MERCHANT_UPI_ID = "agrawalnimit28@okicici";
const MERCHANT_NAME = "Permission Tracker";

export default function PaymentScreen() {
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("Payment for services");

  const buildUpiUrl = () => {
    const am = amount.trim() || "0";
    const tn = encodeURIComponent(note.trim() || "Payment");
    return `upi://pay?pa=${MERCHANT_UPI_ID}&pn=${encodeURIComponent(MERCHANT_NAME)}&am=${am}&tn=${tn}&cu=INR`;
  };

  const handlePayViaUpi = async () => {
    const am = amount.trim();
    if (!am || isNaN(parseFloat(am)) || parseFloat(am) <= 0) {
      Alert.alert("Invalid amount", "Please enter a valid amount.");
      return;
    }

    const url = buildUpiUrl();
    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert(
        "UPI app required",
        "Please install a UPI app (Google Pay, PhonePe, Paytm, etc.) to make payments."
      );
    }
  };

  const upiString = buildUpiUrl();
  const hasAmount = amount.trim() && !isNaN(parseFloat(amount)) && parseFloat(amount) > 0;

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <ThemedText type="title" style={styles.title}>
          Payment Gateway
        </ThemedText>
        <ThemedText style={styles.subtitle}>
          Pay via UPI apps or scan the QR code.
        </ThemedText>

        <View style={styles.inputRow}>
          <ThemedText style={styles.label}>Amount (₹)</ThemedText>
          <TextInput
            style={styles.input}
            placeholder="Enter amount"
            placeholderTextColor="#94A3B8"
            value={amount}
            onChangeText={setAmount}
            keyboardType="decimal-pad"
          />
        </View>

        <View style={styles.inputRow}>
          <ThemedText style={styles.label}>Note (optional)</ThemedText>
          <TextInput
            style={styles.input}
            placeholder="Payment note"
            placeholderTextColor="#94A3B8"
            value={note}
            onChangeText={setNote}
          />
        </View>

        <TouchableOpacity
          style={styles.payButton}
          onPress={handlePayViaUpi}
          activeOpacity={0.85}
        >
          <ThemedText style={styles.payButtonText}>Pay via UPI app</ThemedText>
        </TouchableOpacity>

        <View style={styles.qrSection}>
          <ThemedText type="subtitle" style={styles.qrTitle}>
            Scan QR code
          </ThemedText>
          <ThemedText style={styles.qrHint}>
            {hasAmount
              ? "Scan with any UPI app to pay"
              : "Enter an amount above to generate QR"}
          </ThemedText>
          <View style={styles.qrBox}>
            {hasAmount ? (
              <QRCode
                value={upiString}
                size={200}
                backgroundColor="#fff"
                color="#000"
              />
            ) : (
              <ThemedText style={styles.qrPlaceholder}>₹</ThemedText>
            )}
          </View>
        </View>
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
  inputRow: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
  },
  payButton: {
    marginTop: 8,
    marginBottom: 40,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: Colors.light.tint,
    alignItems: "center",
  },
  payButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  qrSection: {
    alignItems: "center",
    paddingVertical: 24,
    paddingHorizontal: 16,
    backgroundColor: "#F8FAFC",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  qrTitle: {
    marginBottom: 4,
  },
  qrHint: {
    fontSize: 13,
    opacity: 0.7,
    marginBottom: 20,
  },
  qrBox: {
    width: 200,
    height: 200,
    backgroundColor: "#fff",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  qrPlaceholder: {
    fontSize: 48,
    opacity: 0.3,
  },
});
