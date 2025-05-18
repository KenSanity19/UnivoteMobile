import React from 'react';
import { View, Text, TouchableOpacity,} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import styles from './styles/NotificationScreenStyles';

const NotificationScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>YAWA SAY</Text>
        <Text style={styles.headerText}>IBUTANG DANI</Text>
      </View>

      {/* Notification Section */}
      <View style={styles.notificationContainer}>
        <Icon name="bell" size={30} color="black" />
        <Text style={styles.notificationTitle}>NOTIFICATION</Text>

        <View style={styles.notificationBox}>
          <Text style={styles.notificationText}>The results is out!</Text>
        </View>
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
