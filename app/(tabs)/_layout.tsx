import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// ------------------ Login Screen -------------------
function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const response = await fetch("http://192.168.1.100:3000/login", { // replace with your backend IP
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.success) {
        navigation.navigate("Welcome", { userEmail: data.user.email });
      } else {
        Alert.alert("Error", data.error || "Invalid email or password");
      }
    } catch (error) {
      Alert.alert("Error", "Could not connect to server");
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.topSection}>
        <Text style={styles.brand}>GuardianSOS</Text>
        <Text style={styles.tagline}>Your safety, our priority</Text>
      </View>

      <View style={styles.bottomSection}>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Sign in to your account</Text>

        <Text style={styles.label}>Email Address</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.signInButton} onPress={handleLogin}>
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ------------------ Welcome Screen -------------------
function WelcomeScreen({ route }) {
  const { userEmail } = route.params || {};
  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 28, fontWeight: "bold", textAlign: "center", marginTop: 200 }}>
        Welcome 🎉
      </Text>
      {userEmail && (
        <Text style={{ fontSize: 18, textAlign: "center", marginTop: 10 }}>
          {userEmail}
        </Text>
      )}
    </View>
  );
}

// ------------------ Navigation -------------------
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// ------------------ Styles -------------------
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  topSection: {
    height: "35%",
    backgroundColor: "#3b82f6",
    alignItems: "center",
    justifyContent: "center",
  },
  brand: { fontSize: 28, fontWeight: "bold", color: "#fff", marginBottom: 8 },
  tagline: { fontSize: 16, color: "#e0f2fe" },
  bottomSection: { flex: 1, padding: 24 },
  title: { fontSize: 24, fontWeight: "600", color: "#111", marginBottom: 4, textAlign: "center" },
  subtitle: { fontSize: 14, color: "#555", marginBottom: 24, textAlign: "center" },
  label: { fontSize: 14, color: "#444", marginBottom: 6 },
  input: {
    borderWidth: 1, borderColor: "#ccc", borderRadius: 10, padding: 12, marginBottom: 16,
  },
  signInButton: {
    backgroundColor: "#3b82f6", padding: 14, borderRadius: 10, alignItems: "center", marginBottom: 12,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});

