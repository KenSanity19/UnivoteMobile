import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import Header1 from '../assets/Header1.png'; // Make sure the path is correct

const HomeScreen = ({ navigation }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 25,
    hours: 24,
    minutes: 25,
    seconds: 35,
  });

  const [expandedSections, setExpandedSections] = useState({
    candidates: false,
    accessibility: false,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;
        if (seconds > 0) seconds--;
        else {
          seconds = 59;
          if (minutes > 0) minutes--;
          else {
            minutes = 59;
            if (hours > 0) hours--;
            else {
              hours = 23;
              if (days > 0) days--;
            }
          }
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <View style={styles.container}>
      {/* Header Image */}
      <Image source={Header1} style={styles.headerImage} resizeMode="cover" />

      {/* Countdown Timer */}
      <View style={styles.countdownContainer}>
        <Text style={styles.countdownTitle}>2025 GENERAL ELECTION</Text>
        <View style={styles.timerRow}>
          {Object.keys(timeLeft).map((key) => (
            <View key={key} style={styles.timerBox}>
              <Text style={styles.timerText}>{timeLeft[key]}</Text>
              <Text style={styles.timerLabel}>{key.toUpperCase()}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Scrollable Sections */}
      <ScrollView style={styles.content}>
        {/* HOW TO VOTE */}
        <TouchableOpacity
          style={styles.section}
          onPress={() => navigation.navigate('Guide')}
        >
          <Icon name="pencil" size={20} color="black" />
          <Text style={styles.sectionText}>HOW TO VOTE?</Text>
          <Icon name="chevron-right" size={15} color="black" />
        </TouchableOpacity>

        {/* LIST OF CANDIDATES */}
        <TouchableOpacity
          style={styles.section}
          onPress={() => toggleSection('candidates')}
        >
          <Icon name="users" size={20} color="black" />
          <Text style={styles.sectionText}>LIST OF CANDIDATES</Text>
          <Icon
            name={expandedSections.candidates ? 'chevron-up' : 'chevron-down'}
            size={15}
            color="black"
          />
        </TouchableOpacity>

        {expandedSections.candidates && (
          <View style={styles.expandedContent}>
            <Text>- President: Jane Doe</Text>
            <Text>- Vice President: John Smith</Text>
            <Text>- Secretary: Maria Clara</Text>
          </View>
        )}

        {/* ACCESSIBILITY */}
        <TouchableOpacity
          style={styles.section}
          onPress={() => toggleSection('accessibility')}
        >
          <Icon name="wheelchair" size={20} color="black" />
          <Text style={styles.sectionText}>ACCESSIBILITY</Text>
          <Icon
            name={expandedSections.accessibility ? 'chevron-up' : 'chevron-down'}
            size={15}
            color="black"
          />
        </TouchableOpacity>

        {expandedSections.accessibility && (
          <View style={styles.expandedContent}>
            <Text>
              This app supports screen readers, high contrast mode, and large
              text for better accessibility.
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Footer Navigation */}
      <View style={styles.bottomNav}>
        {[
          { name: 'home', label: 'Home', action: () => navigation.navigate('Home') },
          { name: 'hand-pointer-o', label: 'Vote', action: () => navigation.navigate('Vote') },
          { name: 'bell', label: 'Notification', action: () => navigation.navigate('Notification') },
          { name: 'user', label: 'Profile', action: () => navigation.navigate('Profile') },
        ].map((item) => (
          <TouchableOpacity
            key={item.name}
            style={styles.navButton}
            onPress={item.action}
          >
            <Icon name={item.name} size={24} color="black" />
            <Text style={styles.navText}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white', padding: 20 },
  headerImage: {
    width: '100%',
    height: 100,
    borderRadius: 1,
    marginBottom: 1,
    marginTop: 29,
  },
  
  countdownContainer: {
    backgroundColor: '#002D62',
    padding: 15,
    borderRadius: 10,
  },
  countdownTitle: { color: 'white', fontWeight: 'bold', textAlign: 'center' },
  timerRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  timerBox: {
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 10,
  },
  timerText: { fontWeight: 'bold', fontSize: 16 },
  timerLabel: { fontSize: 10 },
  content: { marginVertical: 20 },
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#EEE',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
  },
  sectionText: { fontWeight: 'bold' },
  expandedContent: {
    backgroundColor: '#f5f5f5',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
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
});

export default HomeScreen;
