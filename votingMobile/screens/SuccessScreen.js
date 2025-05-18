import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import styles from './styles/SuccessScreenStyles';

const SuccessScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Image source={require('../assets/univote-logo.png')} style={styles.logo} />

      <Image source={require('../assets/check.png')} style={styles.checkIcon} />

      <Text style={styles.successText}>VOTE SUCCESSFULY</Text>

      <TouchableOpacity style={styles.backButton} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.backButtonText}>BACK TO HOME</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SuccessScreen;