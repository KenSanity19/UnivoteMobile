import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';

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

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#4A90E2', 
    justifyContent: 'space-between', // Ensures footer is at the bottom
  },
  header: {
    backgroundColor: '#FFC72C',
    paddingVertical: 10,
    paddingHorizontal: 20,
    margin: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 50,
  },
  headerText: {
    fontWeight: 'bold',
    fontSize: 18,
    textAlign: 'center',
  },
  notificationContainer: {
    backgroundColor: '#4A90E2',
    padding: 20,
    alignItems: 'center',
  },
  notificationTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  notificationBox: {
    backgroundColor: '#FFC72C',
    borderRadius: 10,
    padding: 15,
    marginTop: 20,
    width: '90%',
    alignItems: 'center',
  },
  notificationText: {
    color: 'black',
    fontSize: 14,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 15,
    backgroundColor: '#D9D9D9',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  navButton: { alignItems: 'center' },
  navText: { fontSize: 12 },
});

export default NotificationScreen;
