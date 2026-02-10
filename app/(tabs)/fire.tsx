import { useRef, useState } from "react";
import { View, TextInput, Button, Text } from "react-native";

import { auth, firebaseConfig } from "@/firebase";

import {
  PhoneAuthProvider,
  signInWithCredential,
} from "firebase/auth";

import { FirebaseRecaptchaVerifierModal } from "expo-firebase-recaptcha";

export default function FireScreen() {
  const [phone, setPhone] = useState<string>("");
  const [verificationId, setVerificationId] = useState<string | null>(null);
  const [otp, setOtp] = useState<string>("");

  const recaptchaVerifier = useRef<FirebaseRecaptchaVerifierModal>(null);

  const sendOtp = async () => {
    try {
      const provider = new PhoneAuthProvider(auth);

      const id = await provider.verifyPhoneNumber(
        phone,
        recaptchaVerifier.current!
      );

      setVerificationId(id);
      alert("OTP sent ✅");
    } catch (error) {
      console.log(error);
      alert("Failed to send OTP ❌");
    }
  };

  const verifyOtp = async () => {
    try {
      if (!verificationId) return;

      const credential = PhoneAuthProvider.credential(
        verificationId,
        otp
      );

      await signInWithCredential(auth, credential);
      alert("Login successful 🎉");
    } catch (error) {
      console.log(error);
      alert("Invalid OTP ❌");
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <FirebaseRecaptchaVerifierModal
        ref={recaptchaVerifier}
        firebaseConfig={firebaseConfig}
      />

      <Text>Phone Number</Text>
      <TextInput
        placeholder="+91XXXXXXXXXX"
        value={phone}
        onChangeText={setPhone}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Button title="Send OTP" onPress={sendOtp} />

      <TextInput
        placeholder="Enter OTP"
        value={otp}
        onChangeText={setOtp}
        style={{ borderWidth: 1, marginVertical: 10 }}
      />

      <Button title="Verify OTP" onPress={verifyOtp} />
    </View>
  );
}
