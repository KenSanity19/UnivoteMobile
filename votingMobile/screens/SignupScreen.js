import React, { useState } from 'react';
import { ScrollView, View, Text, TextInput, TouchableOpacity, Alert, Modal, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import styles from './styles/SignupScreenStyles';

const SignupScreen = ({ navigation }) => {
  const [lastName, setLastName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [middleInitial, setMiddleInitial] = useState('');
  const [studentId, setStudentId] = useState('');
  const [section, setSection] = useState('');
  const [program, setProgram] = useState('');
  const [yearLevel, setYearLevel] = useState('');
  const [email, setEmail] = useState('');
  // Removed password state as per user request
  const [studentIdPhoto, setStudentIdPhoto] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

    const handleSignUp = async () => {
        // Trim inputs to avoid spaces-only values
        if (
          !lastName.trim() ||
          !firstName.trim() ||
          !studentId.trim() ||
          !email.trim()
        ) {
          Alert.alert('Error', 'Please enter credentials');
          return;
        }

        const formData = new FormData();
        formData.append('last_name', lastName.trim());
        formData.append('first_name', firstName.trim());
        formData.append('middle_initial', middleInitial.trim());
        formData.append('student_id', studentId.trim());
        formData.append('section', section.trim());
        formData.append('program', program.trim());
        formData.append('year_level', yearLevel.trim());
        formData.append('email', email.trim());
        // Removed password from formData as per user request

        if (studentIdPhoto) {
          // Extract filename and type from URI
          const uriParts = studentIdPhoto.split('.');
          const fileType = uriParts[uriParts.length - 1];
          formData.append('photo', {
            uri: studentIdPhoto,
            name: `photo.${fileType}`,
            type: `image/${fileType}`,
          });
        }

        try {
          const response = await fetch('http://192.168.1.6:8000/api/users/register/', {
            method: 'POST',
            headers: {
              'Content-Type': 'multipart/form-data',
            },
            body: formData,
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

  const handleSelectPhoto = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permissionResult.granted === false) {
      Alert.alert('Permission required', 'Permission to access photo library is required!');
      return;
    }
    const pickerResult = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });
    if (!pickerResult.canceled) {
      const uri = pickerResult.assets && pickerResult.assets.length > 0 ? pickerResult.assets[0].uri : null;
      setStudentIdPhoto(uri);
    }
  };

  const handleBackToLogin = () => {
    setModalVisible(false);
    navigation.navigate('Login');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 20, justifyContent: 'center' }}>
      <Image
        source={require('../assets/univote-banner.png')}
        style={{ width: '100%', height: 100, resizeMode: 'contain', marginBottom: 20 }}
      />
      <Text style={{ color: '#fff', marginBottom: 10 }}>Please fill in the information</Text>

      <TextInput
        style={styles.input}
        placeholder="Last Name"
        placeholderTextColor="#002D62"
        value={lastName}
        onChangeText={setLastName}
        selectionColor="#002D62"
        color="#000"
      />
      <TextInput
        style={styles.input}
        placeholder="First Name"
        placeholderTextColor="#002D62"
        value={firstName}
        onChangeText={setFirstName}
        selectionColor="#002D62"
        color="#000"
      />

      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <TextInput
          style={[styles.input, { flex: 1, marginRight: 5 }]}
          placeholder="M.I"
          placeholderTextColor="#002D62"
          value={middleInitial}
          onChangeText={setMiddleInitial}
          maxLength={1}
          selectionColor="#002D62"
          color="#000"
        />
        <TextInput
          style={[styles.input, { flex: 2 }]}
          placeholder="Student ID"
          placeholderTextColor="#002D62"
          value={studentId}
          onChangeText={setStudentId}
          selectionColor="#002D62"
          color="#000"
        />
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <TextInput
          style={[styles.input, { flex: 1, marginRight: 5 }]}
          placeholder="Section"
          placeholderTextColor="#002D62"
          value={section}
          onChangeText={setSection}
          selectionColor="#002D62"
          color="#000"
        />
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="Program"
          placeholderTextColor="#002D62"
          value={program}
          onChangeText={setProgram}
          selectionColor="#002D62"
          color="#000"
        />
      </View>

      <TextInput
        style={styles.input}
        placeholder="Year Level"
        placeholderTextColor="#002D62"
        value={yearLevel}
        onChangeText={setYearLevel}
        selectionColor="#002D62"
        color="#000"
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#002D62"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        selectionColor="#002D62"
        color="#000"
      />

      <TouchableOpacity onPress={handleSelectPhoto} style={{ marginVertical: 10, padding: 10, backgroundColor: '#FFC72C', borderRadius: 5, alignItems: 'center' }}>
        <Text style={{ color: '#002D62', fontWeight: 'bold' }}>Upload Student ID Photo</Text>
      </TouchableOpacity>

      {studentIdPhoto && (
        <Image
          source={{ uri: studentIdPhoto }}
          style={{ width: 200, height: 150, resizeMode: 'contain', alignSelf: 'center', marginBottom: 10 }}
        />
      )}

      <TouchableOpacity style={styles.signUpButton} onPress={handleSignUp}>
        <Text style={styles.signUpButtonText}>SUBMIT</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Login')} style={{ marginTop: 20, alignItems: 'center' }}>
        <Text style={{ color: '#fff' }}>
          Already have an account?? <Text style={{ color: '#FFC72C', fontWeight: 'bold' }}>Log In</Text>
        </Text>
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.modalContent}>
            <Text style={styles.message}>Submitted successfully!</Text>
            <Text style={{ color: '#002D62', fontSize: 16, marginBottom: 20, textAlign: 'center' }}>
              Let us verify your application and wait for few days.
            </Text>
            <TouchableOpacity style={styles.backButton} onPress={handleBackToLogin}>
              <Text style={styles.backButtonText}>Back to Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

export default SignupScreen;
