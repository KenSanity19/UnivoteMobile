import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Checkbox } from 'react-native-paper';
import Icon from 'react-native-vector-icons/FontAwesome';
import { AuthContext } from '../contexts/AuthContext';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const { setToken } = useContext(AuthContext);

  const handleLogin = async () => {
    try {
      const response = await fetch('http://192.168.1.7:8000/api/api-token-auth/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username: email, password }),
      });
      const text = await response.text();
      try {
        const data = JSON.parse(text);
        if (response.ok) {
          setToken(data.token);
          Alert.alert('Login Successful');
          navigation.navigate('Vote');
        } else {
          Alert.alert('Login Failed', data.non_field_errors ? data.non_field_errors.join(', ') : 'Invalid credentials');
        }
      } catch (jsonError) {
        Alert.alert('Error', 'Invalid response from server');
        console.error('Response text:', text);
      }
    } catch (error) {
      Alert.alert('Error', 'An error occurred during login');
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>
        UNI<Text style={styles.vStyle}>V</Text>OTE
      </Text>
      <Text style={styles.tagline}>
        YOUR <Text style={styles.highlight}>VOICE</Text>. YOUR <Text style={styles.highlight}>CHOICE</Text>. YOUR <Text style={styles.highlight}>FUTURE</Text>.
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
        <TouchableOpacity>
          <Text style={styles.forgotPassword}>Forgot password</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.signInButton} onPress={handleLogin}>
        <Text style={styles.signInText}>SIGN IN</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#002D62',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
  },
  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white'
  },
  vStyle: {
    color: '#FFC72C'
  },
  tagline: {
    color: 'white',
    fontSize: 12,
    marginBottom: 20,
    textAlign: 'center'
  },
  highlight: {
    color: '#FFC72C',
    fontWeight: 'bold'
  },
  input: {
    width: '90%',
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    marginBottom: 20
  },
  passwordWrapper: {
    width: '90%',
    backgroundColor: 'white',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingRight: 40,
  },
  passwordInput: {
    flex: 1,
    padding: 12,
    fontSize: 16,
    color: '#000'
  },
  eyeIcon: {
    position: 'absolute',
    right: 10,
    zIndex: 1,
  },
  optionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '90%',
    justifyContent: 'space-between',
    marginBottom: 20
  },
  rememberMeContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  rememberText: {
    color: 'white',
    fontSize: 14
  },
  forgotPassword: {
    color: '#FFC72C',
    fontSize: 14,
    fontWeight: 'bold'
  },
  signInButton: {
    backgroundColor: '#FFC72C',
    paddingVertical: 12,
    paddingHorizontal: 50,
    borderRadius: 8
  },
  signInText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#002D62'
  }
});

export default LoginScreen;
