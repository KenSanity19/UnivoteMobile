import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, Modal } from 'react-native';
import styles from './styles/ForgotPasswordScreenStyles';

const ForgotPasswordScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [overlayVisible, setOverlayVisible] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handlePasswordReset = async () => {
    if (!email) {
      Alert.alert('Error', 'Invalid or empty email');
      return;
    }
    try {
      const response = await fetch('http://192.168.1.8:8000/api/forgot-password/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });
      if (response.ok) {
        Alert.alert('Success', 'Password reset email sent. Please check your email.');
        // Optionally show overlay for new password input if desired
        // setOverlayVisible(true);
      } else {
        const data = await response.json();
        Alert.alert('Error', data.detail || 'Failed to send password reset email.');
      }
    } catch (error) {
      Alert.alert('Error', 'Network error. Please try again later.');
    }
  };

  const handleSubmitNewPassword = () => {
    if (!email) {
      Alert.alert('Error', 'Please enter your email first.');
      setOverlayVisible(false);
      return;
    }
    if (!newPassword || !confirmPassword) {
      Alert.alert('Error', 'Please fill in both password fields.');
      return;
    }
    if (newPassword !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match.');
      return;
    }
    // Placeholder for password change logic
    Alert.alert('Success', `Password changed for email ${email}`);
    setOverlayVisible(false);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View style={styles.upperContainer}>
        <Text style={styles.logoText}>
          UNI<Text style={styles.vStyle}>V</Text>OTE
        </Text>
        <Text style={styles.tagline}>
          YOUR <Text style={styles.highlight}>VOICE</Text>. YOUR <Text style={styles.highlight}>CHOICE</Text>. YOUR <Text style={styles.highlight}>FUTURE</Text>.
        </Text>
      </View>
      <View style={styles.middleContainer}>
        <Text style={styles.title}>Forgot Password</Text>
        <Text style={styles.instructions}>
          Enter your email address below and we'll send you a link to reset your password.
        </Text>
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#000"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TouchableOpacity style={styles.resetButton} onPress={handlePasswordReset}>
          <Text style={styles.resetButtonText}>Send Reset Link</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>Back to Login</Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={overlayVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setOverlayVisible(false)}
      >
        <View style={styles.overlayContainer}>
          <View style={styles.overlayContent}>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setOverlayVisible(false)}
            >
              <Text style={styles.closeButtonText}>X</Text>
            </TouchableOpacity>
            <Text style={styles.overlayTitle}>Reset Password</Text>
            <TextInput
              style={styles.input}
              placeholder="New Password"
              placeholderTextColor="#000"
              secureTextEntry={true}
              value={newPassword}
              onChangeText={setNewPassword}
            />
            <TextInput
              style={styles.input}
              placeholder="Confirm Password"
              placeholderTextColor="#000"
              secureTextEntry={true}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
            <TouchableOpacity style={styles.submitButton} onPress={handleSubmitNewPassword}>
              <Text style={styles.submitButtonText}>Submit</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ForgotPasswordScreen;
