import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Linking, Alert } from "react-native";

export default function CallFeature() {
  const [phoneNumber, setPhoneNumber] = useState("");

  const makeCall = () => {
    if (!phoneNumber.trim()) {
      Alert.alert("Error", "Please enter a phone number.");
      return;
    }

    const phoneUrl = `tel:${phoneNumber}`;
    Linking.canOpenURL(phoneUrl)
      .then((supported) => {
        if (supported) {
          Linking.openURL(phoneUrl);
        } else {
          Alert.alert("Error", "Your device cannot make phone calls.");
        }
      })
      .catch((err) => console.error(err));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📞 Quick Call</Text>

      <Text style={styles.subtitle}>Enter a number to call instantly</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter phone number"
        placeholderTextColor="#A0C4FF"
        keyboardType="phone-pad"
        value={phoneNumber}
        onChangeText={setPhoneNumber}
      />

      <TouchableOpacity style={styles.button} onPress={makeCall}>
        <Text style={styles.buttonText}>Call Now</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = {
  container: {
    flex: 1,
    backgroundColor: "#E3F2FD", // light blue background
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1565C0",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#1976D2",
    marginBottom: 30,
  },
  input: {
    width: "80%",
    borderColor: "#64B5F6",
    borderWidth: 2,
    borderRadius: 12,
    padding: 12,
    fontSize: 18,
    color: "#0D47A1",
    textAlign: "center",
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#1E88E5",
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 50,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "600",
  },
};
