import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, Image } from 'react-native';
import { Checkbox } from 'react-native-paper';
import Icon from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthContext } from '../contexts/AuthContext';
import { NotificationContext } from '../contexts/NotificationContext';
import styles from './styles/LoginScreenStyles';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const { setToken } = useContext(AuthContext);
  const { addNotification, removeWelcomeNotificationsForUser } = useContext(NotificationContext);

  const handleLogin = async () => {
    try {
      const response = await fetch('http://192.168.1.8:8000/api/api-token-auth/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username: email, password }),
      });
      const text = await response.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch (jsonError) {
        Alert.alert('Error', 'Invalid response from server');
        console.error('Response text:', text);
        return;
      }
      if (response.ok) {
        setToken(data.token);
        // Normalize email to prevent multiple welcome messages due to case or spaces
        const normalizedEmail = email.trim().toLowerCase();
        console.log('Checking login for user:', normalizedEmail);
        const hasWelcomeMessageBeenSent = await AsyncStorage.getItem(`welcomeMessageSent_${normalizedEmail}`);
        console.log('Welcome message sent before:', hasWelcomeMessageBeenSent);
        if (!hasWelcomeMessageBeenSent) {
          // Remove existing welcome notifications for this user before adding new one
          removeWelcomeNotificationsForUser(normalizedEmail);
          addNotification({
            id: Date.now().toString(),
            title: 'Welcome',
            message: 'Welcome to the UniVote mobile app!',
            date: new Date(),
            userEmail: normalizedEmail,
          });
          await AsyncStorage.setItem(`welcomeMessageSent_${normalizedEmail}`, 'true');
        }
        Alert.alert('Login Successful');
        navigation.navigate('Home');
      } else {
        Alert.alert('Login Failed', data.non_field_errors ? data.non_field_errors.join(', ') : 'Invalid credentials');
      }
    } catch (error) {
      Alert.alert('Error', 'An error occurred during login');
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Image source={require('../assets/univote-banner.png')} style={{ width: '100%', height: 100, resizeMode: 'contain', marginBottom: 20 }} />

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#000"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <View style={styles.passwordWrapper}>
        <TextInput
          style={styles.passwordInput}
          placeholder="Password"
          placeholderTextColor="#000"
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity style={styles.eyeIcon} onPress={() => setShowPassword(!showPassword)}>
          <Icon name={showPassword ? 'eye' : 'eye-slash'} size={20} color="black" />
        </TouchableOpacity>
      </View>

      <View style={styles.optionsContainer}>
        <View style={styles.rememberMeContainer}>
          <Checkbox
            status={rememberMe ? 'checked' : 'unchecked'}
            onPress={() => setRememberMe(!rememberMe)}
          />
          <Text style={styles.rememberText}>Remember me</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
          <Text style={styles.forgotPassword}>Forgot password</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.signInButton} onPress={handleLogin}>
        <Text style={styles.signInText}>SIGN IN</Text>
      </TouchableOpacity>

      <Text style={styles.newToText}>
        New to UniVote?{' '}
        <Text
          style={styles.applyRegistrationText}
          onPress={() => navigation.navigate('SignUp')}
        >
          Apply for registration
        </Text>
      </Text>
    </View>
  );
};

export default LoginScreen;
