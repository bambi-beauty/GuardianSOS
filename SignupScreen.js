import React, { useState } from 'react';
import { Text, View, StyleSheet, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import Checkbox from 'expo-checkbox';
import Icon from 'react-native-vector-icons/FontAwesome';
import {signupUser} from '../services/api'; 


const SignupScreen = ({ navigation }) => {
  const [isSelected, setSelection] = useState(false);
  const[name,setName]=useState('');
  const[password,setPassword]=useState('');
  // const[conPassword,setConPassword]= useState('');
  const[email,setEmail]= useState('')

const GoToNextPage = async () => {
  if (!name || !email || !password ) {
    alert('Please fill in all fields');
    return;
  }
  // if (password !== conPassword) {
  //   alert('Passwords do not match');
  //   return;
  // }

  if (!isSelected) {
    alert('You must agree to the Terms of Service');
    return;
  }
  try {
    const res = await signupUser(name, email, password);
    alert(res.message || 'Signup successful!');

    navigation.navigate('Home'); 
    
  } catch (error) {
    alert(error.message);
  }
};


  return (
    <View style={styles.container}>
      <Text style={styles.Txt}>Create Account</Text>
      <Text>Join GuardianSOS for enhanced safety</Text>

      <ScrollView>
        <TextInput
          style={styles.input}
          placeholder="Full Name"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="Email address"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry={true}
          value={password}
          onChangeText={setPassword}
        />
        {/* <TextInput
          style={styles.input}
          placeholder="Confirm password"
          secureTextEntry={true}
          value={conPassword}
          onChange={setConPassword}
        /> */}

        <View style={styles.checkboxContainer}>
          <Checkbox
            value={isSelected}
            onValueChange={setSelection}
            tintColors={{ true: '#008cffc0', false: '#ccc' }}
          />
          <Text style={styles.tc}>
            I agree to the
            <Text style={styles.TC}> Terms of Service </Text>
            and
            <Text style={styles.TC}> Privacy Policy</Text>
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.btnIn, { opacity: isSelected ? 1 : 0.5 }]}
          disabled={!isSelected}
          onPress={GoToNextPage}
        >
          <Text style={styles.btnTxt}>Create Account</Text>
        </TouchableOpacity>

        <Text style={styles.continue}>OR CONTINUE WITH</Text>

        <View>
          <TouchableOpacity style={styles.lastbtns1}>
            <View style={styles.buttonContent}>
              <Icon name="google" size={20} color="#000" />
              <Text style={styles.btnTxt1}> Continue with Google</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.lastbtns2}>
            <View style={styles.buttonContent}>
              <Icon name="apple" size={20} color="#fff" />
              <Text style={styles.btnTxt2}> Continue with Apple</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.lastbtns3}>
            <View style={styles.buttonContent}>
                <Icon name="facebook" size={20} color='#fff'/>
                <Text style={styles.btnTxt3}>Continue with Facebook</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
 
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 20,},

  Txt: { fontSize: 25, fontWeight: '700' },

  input: { margin: 10, borderWidth: 1, width: 340, borderColor: '#ccc', borderRadius: 10, padding: 10 },

  btnIn: { backgroundColor: '#008cffc0', width: 340, padding: 15, borderRadius: 10, marginLeft: 10, marginTop: 10 },

  btnTxt: { textAlign: 'center', color: '#fff', fontWeight: '700', fontSize: 15 },

  continue: { textAlign: 'center', margin: 10, color: '#ccc' },

  tc: { marginLeft: 5, color: '#000' },

  TC: { color: '#008cffc0', textDecorationLine: 'underline' },

  checkboxContainer: { flexDirection: 'row', alignItems: 'center', margin: 10 },

  lastbtns1: { backgroundColor: '#fff', width: 340, padding: 15, borderRadius: 10, marginLeft: 10, margin: 10 },

  btnTxt1: { color: '#000', fontWeight: '400', fontSize: 15 },

  lastbtns2: { backgroundColor: '#000', width: 340, padding: 15, borderRadius: 10, marginLeft: 10, borderWidth: 2, margin: 10 },

  btnTxt2: { color: '#fff', fontWeight: '400', fontSize: 15 },

  lastbtns3: { backgroundColor: '#008cffc0', width: 340, padding: 15, borderRadius: 10, marginLeft: 10, margin: 10 },

  btnTxt3: { textAlign: 'center', color: '#fff', fontWeight: '400', fontSize: 15 },

  buttonContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
});

export default SignupScreen;
