import React, { useEffect, useState, useContext } from 'react';
import { View, Text, ActivityIndicator, Alert, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { AuthContext } from '../contexts/AuthContext';
import styles from './styles/ProfileScreenStyles';

const ProfileScreen = ({ navigation }) => {
  const { token, setToken } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      Alert.alert('Error', 'Authentication token is missing. Please login again.');
      navigation.navigate('Login');
      return;
    }
    const fetchProfile = async () => {
      try {
        const response = await fetch('http://192.168.1.6:8000/api/users/me/', {
          headers: {
            Authorization: `Token ${token}`,
          },
        });
        if (response.status === 401) {
          Alert.alert('Authentication Error', 'Please login again.');
          setLoading(false);
          navigation.navigate('Login');
          return;
        }
        const data = await response.json();
        setProfile(data);
      } catch (error) {
        Alert.alert('Error', 'Failed to fetch profile');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [token, navigation]);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#002D62" />
      </View>
    );
  }

  if (!profile) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Failed to load profile.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.profileHeader}>
        <View style={styles.profilePictureContainer}>
          <Icon name="user-circle" size={240} color="black" />
        </View>
        <TouchableOpacity style={styles.changePictureButton}>
          <Text style={styles.buttonText}>Change profile picture</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.editProfileButton}>
          <Icon name="pencil" size={14} color="black" />
          <Text style={styles.editProfileText}> Edit Profile</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.infoText}><Text style={styles.label}>Name: </Text>{profile.first_name} {profile.last_name}</Text>
        <Text style={styles.infoText}><Text style={styles.label}>Mobile Number: </Text>{profile.mobile_number || 'N/A'}</Text>
        <Text style={styles.infoText}><Text style={styles.label}>Student ID: </Text>{profile.student_id || 'N/A'}</Text>
        <Text style={styles.infoText}><Text style={styles.label}>Age: </Text>{profile.age || 'N/A'}</Text>
        <Text style={styles.infoText}><Text style={styles.label}>Email: </Text>{profile.email}</Text>
        <Text style={styles.verifiedText}>Verified <Icon name="check" size={16} color="green" /></Text>
      </View>

      <View style={styles.bottomNav}>
        {[
          { name: 'home', label: 'Home', action: () => navigation.navigate('Home') },
          { name: 'hand-pointer-o', label: 'Vote', action: () => navigation.navigate('Vote') },
          { name: 'bell', label: 'Notification', action: () => navigation.navigate('Notification') },
          { name: 'user-circle', label: 'Profile', action: () => navigation.navigate('Profile') },
        ].map((item) => (
          <TouchableOpacity key={item.name} style={styles.navButton} onPress={item.action}>
            <Icon name={item.name} size={24} color="black" />
            <Text style={styles.navText}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() => {
          setToken(null); // Clear the authentication token on logout
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
        }}
      >
        <Text style={styles.logoutButtonText}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ProfileScreen;
