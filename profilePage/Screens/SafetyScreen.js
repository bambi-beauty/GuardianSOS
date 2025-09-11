import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons"; 

export default function SafetyScreen() {
  const [contacts, setContacts] = useState([]);
  const [input, setInput] = useState("");

  const addContact = () => {
    if (input.trim() === "") {
      Alert.alert("Empty Field", "Please enter a contact name or number");
      return;
    }
    setContacts([...contacts, input]);
    setInput("");
  };

  const removeContact = (index) => {
    const updated = [...contacts];
    updated.splice(index, 1);
    setContacts(updated);
  };

  return (
    <View style={styles.container}>
     
      <Text style={styles.heading}>Safety</Text>
      <Text style={styles.subHeading}>
        Add trusted contacts who can be reached in case of emergency.
      </Text>

      <View style={styles.inputContainer}>
        <Ionicons name="person-add" size={22} color="#2171B5" />
        <TextInput
          style={styles.input}
          placeholder="Enter contact name or number"
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity style={styles.addBtn} onPress={addContact}>
          <Ionicons name="add-circle" size={28} color="#2171B5" />
        </TouchableOpacity>
      </View>

      
      <FlatList
        data={contacts}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.contactCard}>
            <Ionicons name="person-circle" size={28} color="#2171B5" />
            <Text style={styles.contactText}>{item}</Text>
            <TouchableOpacity onPress={() => removeContact(index)}>
              <Ionicons name="trash" size={24} color="red" />
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No trusted contacts added yet</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EFF3FF",
    padding: 20,
  },
  heading: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#2171B5",
    marginBottom: 5,
  },
  subHeading: {
    fontSize: 14,
    color: "#555",
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
  },
  addBtn: {
    marginLeft: 5,
  },
  contactCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  contactText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: "#333",
  },
  emptyText: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 14,
    color: "#777",
  },
});
