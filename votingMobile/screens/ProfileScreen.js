import React, { useEffect, useState, useContext } from 'react';
import { View, Text, ActivityIndicator, Alert, TouchableOpacity, Image } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import * as ImagePicker from 'expo-image-picker';
import { AuthContext } from '../contexts/AuthContext';
import styles from './styles/ProfileScreenStyles';

const ProfileScreen = ({ navigation }) => {
  const { token, setToken } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageUri, setImageUri] = useState(null);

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

  const handleChangePicture = async () => {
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
    console.log('Picker result:', pickerResult);
    if (!pickerResult.canceled) {
      const uri = pickerResult.assets && pickerResult.assets.length > 0 ? pickerResult.assets[0].uri : null;
      setImageUri(uri);
      console.log('Image URI set:', uri);
    }
  };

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
          {imageUri ? (
            <Image source={{ uri: imageUri }} style={{ width: 240, height: 240, borderRadius: 120, marginBottom: 10 }} />
          ) : (
            <Icon name="user-circle" size={240} color="black" />
          )}
        </View>
        <TouchableOpacity style={styles.changePictureButton} onPress={handleChangePicture}>
          <Text style={styles.buttonText}>Change profile picture</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.editProfileButton}>
          <Icon name="pencil" size={14} color="black" />
          <Text style={styles.editProfileText}> Edit Profile</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.infoContainerColumn}>
        <Text style={[styles.nameStudentEmailText, styles.namePosition]}><Text style={styles.label}>Name: </Text><Text style={styles.nameValue}>{profile.first_name} {profile.last_name}</Text></Text>
        <Text style={[styles.nameStudentEmailText, styles.studentEmailAlign]}><Text style={styles.label}>Student I: </Text><Text style={styles.nameValue}>{profile.student_id || 'N/A'}</Text></Text>
        <Text style={[styles.nameStudentEmailText, styles.emailPosition]}><Text style={styles.label}>Email: </Text><Text style={styles.nameValue}>{profile.email}</Text></Text>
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
