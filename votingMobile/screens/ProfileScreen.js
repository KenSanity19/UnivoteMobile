import React, { useEffect, useState, useContext } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Alert, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { AuthContext } from '../contexts/AuthContext';

const ProfileScreen = ({ navigation }) => {
  const { token } = useContext(AuthContext);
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
        const response = await fetch('http://192.168.1.7:8000/api/users/me/', {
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
          <Icon name="user-circle" size={80} color="black" />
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
        <Text style={styles.infoText}><Text style={styles.label}>Username: </Text>{profile.username}</Text>
        <Text style={styles.infoText}><Text style={styles.label}>Email: </Text>{profile.email}</Text>
        <Text style={styles.infoText}><Text style={styles.label}>First Name: </Text>{profile.first_name}</Text>
        <Text style={styles.infoText}><Text style={styles.label}>Last Name: </Text>{profile.last_name}</Text>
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
          // Clear token or any auth state here if needed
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

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white', padding: 20 },
  profileHeader: {
    backgroundColor: '#FFC72C',
    alignItems: 'center',
    paddingVertical: 20,
    borderRadius: 10,
    marginTop: 20,
  },
  profilePictureContainer: { marginBottom: 10 },
  changePictureButton: {
    backgroundColor: '#002D62',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 5,
    marginBottom: 8,
  },
  buttonText: { color: 'white', fontSize: 14 },
  editProfileButton: { flexDirection: 'row', alignItems: 'center' },
  editProfileText: { fontSize: 14, marginLeft: 5 },
  infoContainer: {
    backgroundColor: '#002D62',
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },
  infoText: {
    color: 'white',
    fontSize: 14,
    marginBottom: 5,
  },
  label: { fontWeight: 'bold' },
  verifiedText: {
    color: 'green',
    fontWeight: 'bold',
    marginTop: 10,
  },
  logoutButton: {
    marginTop: 20,
    backgroundColor: '#002D62',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  logoutButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 15,
    backgroundColor: '#D9D9D9',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  navButton: { alignItems: 'center' },
  navText: { fontSize: 12 },
  errorText: {
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
  },
});

export default ProfileScreen;
