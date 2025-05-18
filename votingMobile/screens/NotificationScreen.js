import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import styles from './styles/NotificationScreenStyles';

const notifications = [
  {
    id: 1,
    name: 'Jane Cooper',
    message: 'Replied your message.',
    photo: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    id: 2,
    name: 'David',
    message: 'Commented on your post.',
    photo: 'https://randomuser.me/api/portraits/men/34.jpg',
  },
  {
    id: 3,
    name: 'Theresa',
    message: 'Followed your work.',
    photo: 'https://randomuser.me/api/portraits/women/65.jpg',
  },
  {
    id: 4,
    name: 'Marvin',
    message: 'Followed your work.',
    photo: 'https://randomuser.me/api/portraits/men/22.jpg',
  },
];

const NotificationScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      {/* Overlay Background */}
      <View style={styles.overlayBackground} />

      {/* Bell Icon and Notification Title with second overlay */}
      <View style={styles.bellOverlay}>
        <View style={styles.bellContainer}>
          <Icon name="bell" size={30} color="white" />
          <Text style={styles.notificationTitles}>NOTIFICATION</Text>
        </View>
      </View>

      {/* Notification Section with overlay */}
      <View style={styles.notificationOverlayContainer}>
        {notifications.map((item) => (
          <View key={item.id} style={styles.notificationBox}>
            <View style={styles.redDot} />
            <Image source={{ uri: item.photo }} style={styles.photo} />
            <View>
              <Text style={styles.notificationTitle}>{item.name}</Text>
              <Text style={styles.notificationText}>{item.message}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Footer Navigation */}
      <View style={styles.bottomNav}>
        {[ 
          { name: 'home', label: 'Home', action: () => navigation.navigate('Home') },
          { name: 'hand-pointer-o', label: 'Vote', action: () => navigation.navigate('Vote') },
          { name: 'bell', label: 'Notification', action: () => navigation.navigate('Notification') },
          { name: 'user', label: 'Profile', action: () => navigation.navigate('Profile') },
        ].map((item) => (
          <TouchableOpacity key={item.name} style={styles.navButton} onPress={item.action}>
            <Icon name={item.name} size={24} color="black" />
            <Text style={styles.navText}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default NotificationScreen;
