import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  Modal,
  Pressable,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import styles from './styles/HomeScreenStyles';
import Header1 from '../assets/Header1.png';

const HomeScreen = ({ navigation }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 25,
    hours: 24,
    minutes: 25,
    seconds: 35,
  });

  const [expandedSections, setExpandedSections] = useState({
    accessibility: false,
  });

  const [candidates, setCandidates] = useState([]);
  const [candidatesOverlayVisible, setCandidatesOverlayVisible] = useState(false);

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

  const fetchCandidates = async () => {
    try {
      const response = await fetch('http://10.0.0.34:8000/api/candidates/');
      if (!response.ok) {
        throw new Error('Network response was not ok: ' + response.status);
      }
      const data = await response.json();
      setCandidates(data);
    } catch (error) {
      console.error('Failed to fetch candidates:', error);
      setCandidates([{ name: 'Failed to load candidates: ' + error.message }]);
    }
  };

  const openCandidatesOverlay = () => {
    if (candidates.length === 0) {
      fetchCandidates();
    }
    setCandidatesOverlayVisible(true);
  };

  const closeCandidatesOverlay = () => {
    setCandidatesOverlayVisible(false);
  };

  const toggleSection = (section) => {
    setExpandedSections((prev) => {
      const newState = { ...prev, [section]: !prev[section] };
      return newState;
    });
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
          onPress={openCandidatesOverlay}
        >
          <Icon name="users" size={20} color="black" />
          <Text style={styles.sectionText}>LIST OF CANDIDATES</Text>
          <Icon
            name={candidatesOverlayVisible ? 'chevron-up' : 'chevron-down'}
            size={15}
            color="black"
          />
        </TouchableOpacity>

        {/* Candidates Overlay Modal */}
        <Modal
          visible={candidatesOverlayVisible}
          animationType="slide"
          transparent={true}
          onRequestClose={closeCandidatesOverlay}
        >
          <View
            style={{
              flex: 1,
              backgroundColor: 'rgba(0,0,0,0.5)',
              justifyContent: 'center',
              padding: 20,
            }}
          >
            <View
              style={{
                backgroundColor: 'white',
                borderRadius: 10,
                maxHeight: '80%',
                padding: 15,
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginBottom: 10,
                }}
              >
                <Text style={{ fontWeight: 'bold', fontSize: 18 }}>
                  List of Candidates
                </Text>
                <Pressable onPress={closeCandidatesOverlay} style={{ padding: 5 }}>
                  <Icon name="close" size={20} color="black" />
                </Pressable>
              </View>
              <ScrollView>
                {candidates.length > 0 ? (
                  Object.entries(
                    candidates.reduce((acc, candidate) => {
                      if (candidate.last_name === 'Abstain') return acc;
                      const posName = candidate.position?.name || 'No Position';
                      if (!acc[posName]) acc[posName] = [];
                      acc[posName].push(candidate);
                      return acc;
                    }, {})
                  ).map(([position, candidatesList]) => (
                    <View key={position} style={{ marginBottom: 10 }}>
                      <Text style={{ fontWeight: 'bold', fontSize: 16 }}>
                        {position}
                      </Text>
                      {candidatesList.map((candidate, idx) => (
                        <View
                          key={idx}
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            marginVertical: 2,
                            justifyContent: 'space-between',
                          }}
                        >
                          <View
                            style={{ flexDirection: 'row', alignItems: 'center' }}
                          >
                            {candidate.photo ? (
                              <Image
                                source={{ uri: candidate.photo }}
                                style={{
                                  width: 40,
                                  height: 40,
                                  borderRadius: 20,
                                  marginRight: 10,
                                }}
                              />
                            ) : (
                              <View
                                style={{
                                  width: 40,
                                  height: 40,
                                  borderRadius: 20,
                                  marginRight: 10,
                                  backgroundColor: '#ccc',
                                }}
                              />
                            )}
                            <Text>
                              - {candidate.first_name} {candidate.last_name}
                            </Text>
                          </View>
                          <TouchableOpacity
                            style={{
                              backgroundColor: '#007bff',
                              paddingVertical: 5,
                              paddingHorizontal: 10,
                              borderRadius: 5,
                            }}
                            onPress={() => {
                              navigation.navigate('CandidatesInfo', { candidate });
                            }}
                          >
                            <Text style={{ color: 'white' }}>View</Text>
                          </TouchableOpacity>
                        </View>
                      ))}
                    </View>
                  ))
                ) : (
                  <Text>Loading candidates...</Text>
                )}
              </ScrollView>
            </View>
          </View>
        </Modal>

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

export default HomeScreen;
