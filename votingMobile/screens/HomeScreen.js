import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  Modal,
  Pressable,
  Linking,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import styles from './styles/HomeScreenStyles';
import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';


const HomeScreen = ({ navigation }) => {
  const { token } = useContext(AuthContext);

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    minutes: 0,
    seconds: 0,
  });

  const [expandedSections, setExpandedSections] = useState({
  });

  const [candidates, setCandidates] = useState([]);
  const [candidatesOverlayVisible, setCandidatesOverlayVisible] = useState(false);

  const [poll, setPoll] = useState(null);

  // New state for user voting status
  const [votingStatus, setVotingStatus] = useState(null);

  // New state for voting status overlay visibility
  const [votingStatusOverlayVisible, setVotingStatusOverlayVisible] = useState(false);

  const fetchVotingStatus = async () => {
    try {
      const response = await fetch('http://192.168.1.8:8000/api/users/vote_status/', {
        headers: {
          Authorization: `Token ${token}`,
        },
      });
      if (!response.ok) {
        throw new Error('Network response was not ok: ' + response.status);
      }
      const data = await response.json();
      setVotingStatus(data.status);
    } catch (error) {
      console.error('Failed to fetch voting status:', error);
      setVotingStatus('Failed to load voting status');
    }
  };

  useEffect(() => {
    fetchVotingStatus();
  }, []);

  useEffect(() => {
    if (!poll || !poll.date_ended) return;

    // Parse poll.date_ended as local date and set endDate to 23:59:59 local time on that date
    const [year, month, day] = poll.date_ended.split('-').map(Number);
    const endDate = new Date(year, month - 1, day, 23, 59, 59).getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = endDate - now;

      if (distance < 0) {
        clearInterval(timer);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, [poll]);

  useEffect(() => {
    fetchPoll();
  }, []);

  const fetchPoll = async () => {
    try {
      const response = await fetch('http://192.168.1.8:8000/api/results/');
      if (!response.ok) {
        throw new Error('Network response was not ok: ' + response.status);
      }
      const data = await response.json();
      if (data.length > 0) {
        // Set poll with date_started and date_ended from API
        const latestPoll = data[0];
        setPoll({
          title: latestPoll.title,
          date_started: latestPoll.date_started,
          date_ended: latestPoll.date_ended,
        });
      }
    } catch (error) {
      console.error('Failed to fetch poll:', error);
      setPoll({ title: 'Failed to load poll: ' + error.message });
    }
  };

  const fetchCandidates = async () => {
    try {
      const response = await fetch('http://192.168.1.8:8000/api/candidates/');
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
      {/* Countdown Timer */}
      <View style={styles.countdownContainer}>
        {poll && poll.title ? (
          <>
            <Text style={styles.countdownTitle}>{poll.title.toUpperCase()}</Text>
            <View style={styles.timerRow}>
              {/* Display seconds last to match web app */}
              {['days', 'hours', 'minutes', 'seconds'].map((key, index, array) => (
                <View
                  key={key}
                  style={[
                    styles.timerBox,
                    index !== array.length - 1 && { marginRight: 10 },
                  ]}
                >
                  <Text style={styles.timerText}>{timeLeft[key]}</Text>
                  <Text style={styles.timerLabel}>{key.toUpperCase()}</Text>
                </View>
              ))}
            </View>
          </>
        ) : (
          <Text style={styles.countdownTitle}>NO ACTIVE ELECTION</Text>
        )}
      </View>

      {/* Scrollable Sections */}
      <ScrollView style={styles.content}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', marginTop: 250 }}>
          {/* HOW TO VOTE */}
          <TouchableOpacity
            style={{
              width: 150,
              height: 150,
              backgroundColor: '#f4a300', // orange
              margin: 10,
              borderRadius: 10,
              justifyContent: 'center',
              alignItems: 'center',
            }}
            onPress={() => navigation.navigate('Guide')}
          >
            <Icon name="pencil" size={40} color="black" style={{ marginBottom: 10, transform: [{ rotate: '-15deg' }] }} />
            <Text style={{ fontWeight: 'bold', fontSize: 18, textAlign: 'center', color: 'black' }}>HOW TO VOTE?</Text>
          </TouchableOpacity>

          {/* LIST OF CANDIDATES */}
          <TouchableOpacity
            style={{
              width: 150,
              height: 150,
              backgroundColor: '#f04e00', // red-orange
              margin: 10,
              borderRadius: 10,
              justifyContent: 'center',
              alignItems: 'center',
            }}
            onPress={openCandidatesOverlay}
          >
            <Icon name="users" size={40} color="black" style={{ marginBottom: 10 }} />
            <Text style={{ fontWeight: 'bold', fontSize: 18, textAlign: 'center', color: 'black' }}>LIST OF CANDIDATES</Text>
          </TouchableOpacity>
        </View>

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
                  (() => {
                    const positionOrder = ['President', 'Vice-president', 'Secretary', 'Treasurer'];
                    const groupedCandidates = candidates.reduce((acc, candidate) => {
                      if (candidate.last_name === 'Abstain') return acc;
                      const posName = candidate.position?.name || 'No Position';
                      if (!acc[posName]) acc[posName] = [];
                      acc[posName].push(candidate);
                      return acc;
                    }, {});
                    const sortedPositions = Object.keys(groupedCandidates).sort((a, b) => {
                      const lowerA = a.toLowerCase();
                      const lowerB = b.toLowerCase();
                      const lowerPositionOrder = positionOrder.map(pos => pos.toLowerCase());
                      const indexA = lowerPositionOrder.indexOf(lowerA);
                      const indexB = lowerPositionOrder.indexOf(lowerB);
                      if (indexA === -1 && indexB === -1) return lowerA.localeCompare(lowerB);
                      if (indexA === -1) return 1;
                      if (indexB === -1) return -1;
                      return indexA - indexB;
                    });
                    return sortedPositions.map((position) => (
                      <View key={position} style={{ marginBottom: 20 }}>
                        <Text style={{ fontWeight: 'bold', fontSize: 16, marginBottom: 8, color: '#f4a300' }}>
                          {position}
                        </Text>
                        {/* Table Header */}
                        <View style={{ flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#ccc', paddingBottom: 6, marginBottom: 6 }}>
                          <Text style={{ flex: 3, fontWeight: 'bold' }}>Name</Text>
                          <Text style={{ flex: 1, fontWeight: 'bold', textAlign: 'center' }}>Action</Text>
                        </View>
                        {/* Table Rows */}
                        {groupedCandidates[position].map((candidate, idx) => (
                          <View
                            key={idx}
                            style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: '#eee' }}
                          >
                            <View style={{ flex: 3, flexDirection: 'row', alignItems: 'center' }}>
                              {candidate.photo ? (
                                <Image
                                  source={{ uri: candidate.photo }}
                                  style={{ width: 30, height: 30, borderRadius: 15, marginRight: 8 }}
                                />
                              ) : (
                                <View
                                  style={{ width: 30, height: 30, borderRadius: 15, marginRight: 8, backgroundColor: '#ccc' }}
                                />
                              )}
                              <Text>{candidate.first_name} {candidate.last_name}</Text>
                            </View>
                            <TouchableOpacity
                              style={{
                                flex: 1,
                                backgroundColor: '#002D62',
                                paddingVertical: 5,
                                paddingHorizontal: 10,
                                borderRadius: 5,
                                alignItems: 'center',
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
                    ));
                  })()
                ) : (
                  <Text>Loading candidates...</Text>
                )}
              </ScrollView>
            </View>
          </View>
        </Modal>

        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', marginTop: 10 }}>
          {/* STATUS */}
          <TouchableOpacity
            style={{
              width: 150,
              height: 150,
              backgroundColor: '#3cb300', // green
              margin: 10,
              borderRadius: 10,
              justifyContent: 'center',
              alignItems: 'center',
            }}
            onPress={() => setVotingStatusOverlayVisible(true)}
          >
            <Icon name="check-circle" size={40} color="black" style={{ marginBottom: 10 }} />
            <Text style={{ fontWeight: 'bold', fontSize: 18, textAlign: 'center', color: 'black' }}>STATUS</Text>
          </TouchableOpacity>

          {/* Voting Status Overlay Modal */}
          <Modal
            visible={votingStatusOverlayVisible}
            animationType="slide"
            transparent={true}
            onRequestClose={() => setVotingStatusOverlayVisible(false)}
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
                  padding: 20,
                  alignItems: 'center',
                }}
              >
                <Text style={{ fontWeight: 'bold', fontSize: 20, marginBottom: 20 }}>
                  Voting Status
                </Text>
                {votingStatus === 'voted' ? (
                  <Text style={{ fontSize: 16, marginBottom: 20 }}>
                    You have already voted.
                  </Text>
                ) : votingStatus === 'not_voted' ? (
                  <Text style={{ fontSize: 16, marginBottom: 20 }}>
                    You have not voted yet.
                  </Text>
                ) : votingStatus === 'Failed to load voting status' ? (
                  <Text style={{ fontSize: 16, marginBottom: 20, color: 'red' }}>
                    Failed to load voting status.
                  </Text>
                ) : (
                  <Text style={{ fontSize: 16, marginBottom: 20 }}>
                    Loading voting status...
                  </Text>
                )}
                <TouchableOpacity
                  onPress={() => setVotingStatusOverlayVisible(false)}
                  style={{
                    backgroundColor: '#3cb300',
                    paddingVertical: 10,
                    paddingHorizontal: 20,
                    borderRadius: 5,
                  }}
                >
                  <Text style={{ color: 'white', fontWeight: 'bold' }}>Close</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>

          {/* RESULTS */}
          <TouchableOpacity
            style={{
              width: 150,
              height: 150,
              backgroundColor: '#1b3a6f', // dark blue
              margin: 10,
              borderRadius: 10,
              justifyContent: 'center',
              alignItems: 'center',
            }}
            onPress={() => Linking.openURL('http://192.168.1.8:8000/leaderboard/')}
          >
            <Icon name="bar-chart" size={40} color="white" style={{ marginBottom: 10 }} />
            <Text style={{ fontWeight: 'bold', fontSize: 18, textAlign: 'center', color: 'white' }}>RESULTS</Text>
          </TouchableOpacity>
        </View>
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
