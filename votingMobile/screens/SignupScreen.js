import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, Modal, StyleSheet } from 'react-native';
import styles from './styles/LoginScreenStyles';

const SignupScreen = ({ navigation }) => {
  const [lastName, setLastName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [middleInitial, setMiddleInitial] = useState('');
  const [studentId, setStudentId] = useState('');
  const [section, setSection] = useState('');
  const [program, setProgram] = useState('');
  const [yearLevel, setYearLevel] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  const handleSignUp = async () => {
    if (!lastName || !firstName || !studentId || !email || !password) {
      Alert.alert('Error', 'Please enter credentials');
      return;
    }

    const payload = {
      last_name: lastName,
      first_name: firstName,
      middle_initial: middleInitial,
      student_id: studentId,
      section: section,
      program: program,
      year_level: yearLevel,
      email: email,
      password: password,
    };

    try {
      const response = await fetch('http://10.0.0.34:8000/api/users/register/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setModalVisible(true);
      } else {
        const errorData = await response.json();
        let errorMessage = 'Failed to register. Please try again.';
        if (errorData && typeof errorData === 'object') {
          errorMessage = Object.values(errorData).flat().join('\n');
        }
        Alert.alert('Registration Error', errorMessage);
      }
    } catch (error) {
      Alert.alert('Network Error', 'Unable to connect to the server.');
    }
  };

  const handleBackToLogin = () => {
    setModalVisible(false);
    navigation.navigate('Login');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>Sign Up</Text>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <TextInput
          style={[styles.input, { flex: 2, marginRight: 5 }]}
          placeholder="Last Name"
          placeholderTextColor="#002D62"
          value={lastName}
          onChangeText={setLastName}
          selectionColor="#002D62"
          color="#002D62"
        />
        <TextInput
          style={[styles.input, { flex: 2, marginRight: 5 }]}
          placeholder="First Name"
          placeholderTextColor="#002D62"
          value={firstName}
          onChangeText={setFirstName}
          selectionColor="#002D62"
          color="#002D62"
        />
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="M.I"
          placeholderTextColor="#002D62"
          value={middleInitial}
          onChangeText={setMiddleInitial}
          maxLength={1}
          selectionColor="#002D62"
          color="#002D62"
        />
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <TextInput
          style={[styles.input, { flex: 2, marginRight: 5 }]}
          placeholder="Student ID Number"
          placeholderTextColor="#002D62"
          value={studentId}
          onChangeText={setStudentId}
          selectionColor="#002D62"
          color="#002D62"
        />
        <TextInput
          style={[styles.input, { flex: 2 }]}
          placeholder="Section"
          placeholderTextColor="#002D62"
          value={section}
          onChangeText={setSection}
          selectionColor="#002D62"
          color="#002D62"
        />
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <TextInput
          style={[styles.input, { flex: 2, marginRight: 5 }]}
          placeholder="Program"
          placeholderTextColor="#002D62"
          value={program}
          onChangeText={setProgram}
          selectionColor="#002D62"
          color="#002D62"
        />
        <TextInput
          style={[styles.input, { flex: 2 }]}
          placeholder="Year Level"
          placeholderTextColor="#002D62"
          value={yearLevel}
          onChangeText={setYearLevel}
          selectionColor="#002D62"
          color="#002D62"
        />
      </View>

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#002D62"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        selectionColor="#002D62"
        color="#002D62"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#002D62"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        selectionColor="#002D62"
        color="#002D62"
      />

      <TouchableOpacity style={styles.signInButton} onPress={handleSignUp}>
        <Text style={styles.signInText}>SUBMIT</Text>
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={modalStyles.overlay}>
          <View style={modalStyles.modalContent}>
            <Text style={modalStyles.message}>Submitted successfully!</Text>
            <Text style={{color: '#002D62', fontSize: 16, marginBottom: 20, textAlign: 'center'}}>
              Let us verify your application and wait for few days.
            </Text>
            <TouchableOpacity style={modalStyles.backButton} onPress={handleBackToLogin}>
              <Text style={modalStyles.backButtonText}>Back to Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const modalStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFC72C',
    padding: 30,
    borderRadius: 10,
    alignItems: 'center',
    width: '80%',
  },
  message: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#002D62',
    marginBottom: 20,
  },
  backButton: {
    backgroundColor: '#002D62',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  backButtonText: {
    color: '#FFC72C',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default SignupScreen;
