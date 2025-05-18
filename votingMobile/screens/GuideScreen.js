import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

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

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 20,
    alignItems: 'center',
    flexGrow: 1,
  },
  logo: {
    width: '100%',
    height: 80,
    marginBottom: 20,
    marginTop: 50,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    letterSpacing: 1,
  },
  stepContainer: {
    width: '100%',
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 5,
  },
  stepText: {
    fontSize: 14,
    marginBottom: 10,
    lineHeight: 20,
  },
  button: {
    marginTop: 30,
    backgroundColor: '#0B2B55',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
});

export default GuideScreen;
