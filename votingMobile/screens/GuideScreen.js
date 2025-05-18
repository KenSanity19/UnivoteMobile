import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from './styles/GuideScreenStyles';

const GuideScreen = () => {
  const navigation = useNavigation();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={require('../assets/univote-banner.png')} // Replace with your actual image
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.heading}>HOW TO VOTE?</Text>

      <View style={styles.stepContainer}>
        <Text style={styles.stepTitle}>1. Check your Eligibility</Text>
        <Text style={styles.stepText}>Ensure you are an officially enrolled student.</Text>

        <Text style={styles.stepTitle}>2. Know The Candidates</Text>
        <Text style={styles.stepText}>Review the list of candidates running for different positions.</Text>

        <Text style={styles.stepTitle}>3. Access the Voting System</Text>
        <Text style={styles.stepText}>Log in to the official voting portal using your student credentials.</Text>

        <Text style={styles.stepTitle}>4. Review and Confirm</Text>
        <Text style={styles.stepText}>Double-check your votes before submitting, as changes may not be allowed after submission.</Text>

        <Text style={styles.stepTitle}>5. Submit Your Vote</Text>
        <Text style={styles.stepText}>Click the submit button to finalize your vote. You may receive a confirmation message.</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.buttonText}>BACK TO HOME</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default GuideScreen;