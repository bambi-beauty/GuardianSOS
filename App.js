import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Modal,
  Platform,
  Alert,
  StyleSheet,
} from 'react-native';
import * as Contacts from 'expo-contacts';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@saved_contacts';

export default function App() {
  const [savedContacts, setSavedContacts] = useState([]);
  const [deviceContacts, setDeviceContacts] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');

  // Load saved contacts from storage
  useEffect(() => {
    (async () => {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY);
        if (json) setSavedContacts(JSON.parse(json));
      } catch (e) {
        console.warn('Failed to load saved contacts', e);
      }
    })();
  }, []);

  // Persist saved contacts whenever they change
  useEffect(() => {
    (async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(savedContacts));
      } catch (e) {
        console.warn('Failed to save contacts', e);
      }
    })();
  }, [savedContacts]);

  // Fetch contacts from device (with permission)
  async function fetchDeviceContacts() {
    const { status } = await Contacts.requestPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission required', 'Allow contacts permission to import from phone.');
      return;
    }

    try {
      const { data } = await Contacts.getContactsAsync({ fields: [Contacts.Fields.PhoneNumbers] });
      // Normalize: keep contacts with at least one phone number
      const withPhones = data
        .map((c) => {
          const phone = (c.phoneNumbers && c.phoneNumbers[0] && c.phoneNumbers[0].number) || null;
          return {
            id: c.id,
            name: c.name || (c.firstName || '') + ' ' + (c.lastName || ''),
            phone,
          };
        })
        .filter((c) => c.phone);

      setDeviceContacts(withPhones);
      setModalVisible(true);
    } catch (e) {
      console.warn('Error fetching contacts', e);
      Alert.alert('Error', 'Could not fetch contacts from device.');
    }
  }

  function addManualContact() {
    const trimmedName = nameInput.trim();
    const trimmedPhone = phoneInput.trim();
    if (!trimmedPhone) return Alert.alert('Phone required', 'Please enter a phone number.');

    const newContact = {
      id: Date.now().toString(),
      name: trimmedName || trimmedPhone,
      phone: trimmedPhone,
    };

    setSavedContacts((prev) => [newContact, ...prev]);
    setNameInput('');
    setPhoneInput('');
  }

  function importDeviceContact(contact) {
    // Avoid duplicates by phone number
    const exists = savedContacts.some((c) => normalizePhone(c.phone) === normalizePhone(contact.phone));
    if (exists) {
      Alert.alert('Already added', `${contact.name} is already in your list.`);
      return;
    }

    const newContact = { id: contact.id + '-imp', name: contact.name, phone: contact.phone };
    setSavedContacts((prev) => [newContact, ...prev]);
    setModalVisible(false);
  }

  function normalizePhone(p) {
    return (p || '').replace(/[^0-9+]/g, '');
  }

  function removeContact(id) {
    Alert.alert('Remove contact', 'Remove this contact from list?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => setSavedContacts((prev) => prev.filter((c) => c.id !== id)) },
    ]);
  }

  const renderSavedItem = ({ item }) => (
    <View style={styles.contactRow}>
      <View>
        <Text style={styles.contactName}>{item.name}</Text>
        <Text style={styles.contactPhone}>{item.phone}</Text>
      </View>
      <TouchableOpacity style={styles.removeBtn} onPress={() => removeContact(item.id)}>
        <Text style={styles.removeBtnText}>Remove</Text>
      </TouchableOpacity>
    </View>
  );

  const renderDeviceItem = ({ item }) => (
    <TouchableOpacity style={styles.deviceRow} onPress={() => importDeviceContact(item)}>
      <View>
        <Text style={styles.deviceName}>{item.name}</Text>
        <Text style={styles.devicePhone}>{item.phone}</Text>
      </View>
      <Text style={styles.addText}>Add</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Contacts</Text>
        <Text style={styles.subtitle}>Add manually or import from your phone</Text>
      </View>

      <View style={styles.form}>
        <TextInput
          placeholder="Name (optional)"
          value={nameInput}
          onChangeText={setNameInput}
          style={styles.input}
        />
        <TextInput
          placeholder="Phone number"
          value={phoneInput}
          onChangeText={setPhoneInput}
          keyboardType={Platform.OS === 'ios' ? 'phone-pad' : 'numeric'}
          style={styles.input}
        />
        <View style={styles.rowButtons}>
          <TouchableOpacity style={styles.primaryBtn} onPress={addManualContact}>
            <Text style={styles.primaryBtnText}>Add Contact</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.ghostBtn} onPress={fetchDeviceContacts}>
            <Text style={styles.ghostBtnText}>Import from Phone</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.listContainer}>
        <Text style={styles.sectionTitle}>Saved Contacts ({savedContacts.length})</Text>
        {savedContacts.length === 0 ? (
          <Text style={styles.emptyText}>No contacts yet — add one or import from your phone.</Text>
        ) : (
          <FlatList data={savedContacts} keyExtractor={(item) => item.id} renderItem={renderSavedItem} />
        )}
      </View>

      {/* Modal showing device contacts to pick from */}
      <Modal visible={modalVisible} animationType="slide">
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select a contact to import</Text>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={styles.modalClose}>Close</Text>
            </TouchableOpacity>
          </View>

          {deviceContacts.length === 0 ? (
            <Text style={styles.emptyText}>No contacts with phone numbers found on this device.</Text>
          ) : (
            <FlatList data={deviceContacts} keyExtractor={(item) => item.id} renderItem={renderDeviceItem} />
          )}
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f8ff' },
  header: { padding: 20, backgroundColor: '#0f172a', borderBottomLeftRadius: 16, borderBottomRightRadius: 16 },
  title: { color: '#fff', fontSize: 22, fontWeight: '700' },
  subtitle: { color: '#cbd5e1', marginTop: 6 },
  form: { padding: 16 },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    fontSize: 16,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    elevation: 1,
  },
  rowButtons: { flexDirection: 'row', justifyContent: 'space-between' },
  primaryBtn: { flex: 1, padding: 12, backgroundColor: '#0369a1', borderRadius: 10, alignItems: 'center', marginRight: 8 },
  primaryBtnText: { color: '#fff', fontWeight: '600' },
  ghostBtn: { flex: 1, padding: 12, borderRadius: 10, alignItems: 'center', borderWidth: 1, borderColor: '#0369a1' },
  ghostBtnText: { color: '#0369a1', fontWeight: '600' },
  listContainer: { flex: 1, paddingHorizontal: 16, paddingBottom: 24 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 8 },
  emptyText: { color: '#475569', textAlign: 'center', marginTop: 12 },
  contactRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', padding: 12, borderRadius: 10, marginBottom: 8 },
  contactName: { fontWeight: '600' },
  contactPhone: { color: '#475569', marginTop: 4 },
  removeBtn: { paddingHorizontal: 10, paddingVertical: 6 },
  removeBtnText: { color: '#ef4444', fontWeight: '600' },
  modalContainer: { flex: 1, backgroundColor: '#fff' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: '#e6eef8' },
  modalTitle: { fontSize: 18, fontWeight: '700' },
  modalClose: { color: '#0369a1', fontWeight: '700' },
  deviceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
  deviceName: { fontWeight: '600' },
  devicePhone: { marginTop: 4, color: '#475569' },
  addText: { color: '#0369a1', fontWeight: '700' },
});
