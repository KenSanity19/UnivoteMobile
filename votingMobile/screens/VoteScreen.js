import React, { useState, useRef, useEffect, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
  Animated,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { AuthContext } from '../contexts/AuthContext';

const VoteScreen = ({ navigation }) => {
  const { token } = useContext(AuthContext);
  const [selectedPresident, setSelectedPresident] = useState(null);
  const [selectedVP, setSelectedVP] = useState([]);
  const [selectedSecretary, setSelectedSecretary] = useState([]);
  const [selectedTreasurer, setSelectedTreasurer] = useState([]);
  const [candidates, setCandidates] = useState({
    president: [],
    vicePresident: [],
    secretary: [],
    treasurer: [],
  });
  const [hasVoted, setHasVoted] = useState(false);
  const scrollY = useRef(new Animated.Value(0)).current;
  const scrollViewRef = useRef();

  useEffect(() => {
    // Fetch candidates from backend API
    const fetchCandidates = async () => {
      try {
        console.log('Token used for candidates fetch:', token);
        const response = await fetch('http://192.168.1.7:8000/api/candidates/', {
          headers: {
            Authorization: `Token ${token}`,
          },
        });
        if (response.status === 401) {
          Alert.alert('Authentication Error', 'Please login again.');
          return;
        }
        const data = await response.json();
        console.log('Candidates API response:', data);

        // Debug: Log raw position names from API data
        data.forEach((candidate, index) => {
          console.log(`Candidate ${index} position name:`, candidate.position ? candidate.position.name : 'No position');
        });

        if (!Array.isArray(data)) {
          Alert.alert('Error', 'Unexpected data format received from candidates API');
          return;
        }
        // Map and sanitize data to handle nested objects and nulls
        let sanitizedData = data.map(c => ({
          ...c,
          position: c.position || { name: '' },
          party: c.party || null,
        }));

        const sanitizePositionName = (pos) =>
          pos && pos.name ? pos.name.trim().toLowerCase() : '';

        const presidentCandidates = sanitizedData.filter(
          c => sanitizePositionName(c.position) === 'president'
        );
        let vpCandidates = sanitizedData.filter(
          c => {
            const posName = sanitizePositionName(c.position);
            // Adjust filter to match 'vice-president' with hyphen as in your data
            return posName === 'vice president' || posName === 'vp' || posName === 'vicepresident' || posName === 'vice-president';
          }
        );
        const secretaryCandidates = sanitizedData.filter(
          c => sanitizePositionName(c.position) === 'secretary'
        );
        const treasurerCandidates = sanitizedData.filter(
          c => sanitizePositionName(c.position) === 'treasurer'
        );

        // Debug: Log counts of candidates per position
        console.log('President candidates count:', presidentCandidates.length);
        console.log('Vice President candidates count:', vpCandidates.length);
        console.log('Secretary candidates count:', secretaryCandidates.length);
        console.log('Treasurer candidates count:', treasurerCandidates.length);

        // Add default candidate if no VP candidates
        if (vpCandidates.length === 0) {
          vpCandidates = [
            {
              id: -1,
              name: 'No Vice President Candidate',
              image: null,
              position: { name: 'Vice President' },
              party: null,
            },
          ];
        }

        setCandidates({
          president: presidentCandidates,
          vicePresident: vpCandidates,
          secretary: secretaryCandidates,
          treasurer: treasurerCandidates,
        });
      } catch (error) {
        Alert.alert('Error', 'Failed to fetch candidates');
        console.error(error);
      }
    };
    fetchCandidates();
  }, [token]);

  const renderCandidates = (title, list, selected, setSelected) => (
    <View style={styles.positionSection}>
      <Text style={styles.positionTitle}>{title}</Text>
      <ScrollView style={styles.candidateListScroll} nestedScrollEnabled={true}>
        {list.map((candidate) => {
          // Fix: Use candidate.photo or candidate.image for photo URL, fallback to default image
          const imageSource = candidate.photo
            ? { uri: candidate.photo }
            : candidate.image
            ? { uri: candidate.image }
            : require('../assets/profile.jpg'); // Use your jpg fallback here

          // Fix: Use candidate.first_name and candidate.last_name if available, else fallback to candidate.name
          const candidateName = candidate.first_name && candidate.last_name
            ? `${candidate.first_name} ${candidate.last_name}`
            : candidate.name || 'Unknown Candidate';

          const isSelected = Array.isArray(selected)
            ? selected.includes(candidate.id)
            : selected === candidate.id;

          const toggleSelection = () => {
            if (Array.isArray(selected)) {
              if (selected.includes(candidate.id)) {
                // Remove candidate from selection
                setSelected(selected.filter(id => id !== candidate.id));
              } else {
                // Add candidate if less than 2 selected
                if (selected.length < 2) {
                  setSelected([...selected, candidate.id]);
                } else {
                  Alert.alert('Selection Limit', 'You can only select up to 2 candidates for this position.');
                }
              }
            } else {
              setSelected(candidate.id);
            }
          };

          return (
            <TouchableOpacity
              key={candidate.id}
              style={styles.candidateBox}
              onPress={toggleSelection}
            >
              <View style={styles.candidateInfo}>
                <Image source={imageSource} style={styles.candidateImage} />
                <Text style={styles.candidateName}>{candidateName}</Text>
              </View>
              <View style={styles.sideSection}>
                <View style={styles.checkbox}>
                  {isSelected && <View style={styles.checked} />}
                </View>
                <Text style={styles.positionLabel}>{title}</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );

  const submitVoteForPosition = async (candidateId, positionId) => {
    try {
      if (!candidateId || !positionId) {
        throw new Error('Candidate and Position are required');
      }
      const response = await fetch('http://192.168.1.7:8000/api/votes/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify({
          candidate: candidateId,
          position: positionId,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Vote submission failed');
      }
      return data;
    } catch (error) {
      throw error;
    }
  };

  const handleSubmitVote = async () => {
    if (hasVoted) {
      Alert.alert('Vote Already Cast', 'You already vote you can only vote once');
      return;
    }
    if (
      !selectedPresident ||
      selectedVP.length === 0 ||
      selectedSecretary.length === 0 ||
      selectedTreasurer.length === 0
    ) {
      Alert.alert(
        'Incomplete Vote',
        'Please select a candidate for each position before submitting.'
      );
      return;
    }
    try {
      // Submit vote for president (single)
      if (candidates.president.length > 0) {
        await submitVoteForPosition(selectedPresident, candidates.president[0]?.position.id);
      } else {
        throw new Error('No president position found');
      }

      // Submit votes for VP (multiple)
      if (candidates.vicePresident.length > 0) {
        for (const vpId of selectedVP) {
          await submitVoteForPosition(vpId, candidates.vicePresident[0]?.position.id);
        }
      } else {
        throw new Error('No vice president position found');
      }

      // Submit votes for Secretary (multiple)
      if (candidates.secretary.length > 0) {
        for (const secId of selectedSecretary) {
          await submitVoteForPosition(secId, candidates.secretary[0]?.position.id);
        }
      } else {
        throw new Error('No secretary position found');
      }

      // Submit votes for Treasurer (multiple)
      if (candidates.treasurer.length > 0) {
        for (const treasId of selectedTreasurer) {
          await submitVoteForPosition(treasId, candidates.treasurer[0]?.position.id);
        }
      } else {
        throw new Error('No treasurer position found');
      }

      setHasVoted(true);
      Alert.alert('Success', 'Your votes have been submitted.');
      navigation.navigate('Success');
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const scrollToTop = () => {
    scrollViewRef.current?.scrollTo({ y: 0, animated: true });
  };

  const showScrollToTop = scrollY.interpolate({
    inputRange: [100, 200],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>LIST OF CANDIDATE</Text>
      </View>

      <Text style={styles.sectionLabel}>BALLOT POSITION</Text>

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        ref={scrollViewRef}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      >
        {renderCandidates('President', candidates.president, selectedPresident, setSelectedPresident)}
        {renderCandidates('Vice President', candidates.vicePresident, selectedVP, setSelectedVP)}
        {renderCandidates('Secretary', candidates.secretary, selectedSecretary, setSelectedSecretary)}
        {renderCandidates('Treasurer', candidates.treasurer, selectedTreasurer, setSelectedTreasurer)}
      </ScrollView>

      {/* Submit Button */}
      <TouchableOpacity style={styles.submitButton} onPress={handleSubmitVote}>
        <Text style={styles.submitButtonText}>SUBMIT VOTE</Text>
      </TouchableOpacity>

      {/* Scroll to top button */}
      <Animated.View style={[styles.scrollTopButton, { opacity: showScrollToTop }]}>
        <TouchableOpacity onPress={scrollToTop}>
          <Icon name="arrow-up" size={24} color="#fff" />
        </TouchableOpacity>
      </Animated.View>

      {/* Footer Navigation */}
      <View style={styles.bottomNav}>
        {[
          { name: 'home', label: 'Home', action: () => navigation.navigate('Home') },
          { name: 'hand-pointer-o', label: 'Vote', action: () => {} },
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
  container: { flex: 1, backgroundColor: 'white' },
  header: {
    backgroundColor: '#002D62',
    padding: 15,
    marginHorizontal: 15,
    borderRadius: 10,
    marginTop: 50,
  },
  headerText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
  sectionLabel: {
    fontWeight: 'bold',
    fontSize: 18,
    textAlign: 'center',
    marginVertical: 10,
  },
  scrollContainer: {
    paddingHorizontal: 10,
    paddingBottom: 200,
  },
  positionSection: {
    backgroundColor: '#4A90E2',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },
  candidateListScroll: {
    maxHeight: 140,
  },
  positionTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    color: 'black',
    marginBottom: 5,
  },
  candidateBox: {
    flexDirection: 'row',
    backgroundColor: '#001F4D',
    borderRadius: 5,
    marginBottom: 10,
    overflow: 'hidden',
  },
  candidateInfo: {
    flex: 3,
    padding: 10,
    alignItems: 'center',
  },
  candidateImage: {
    width: 60,
    height: 60,
    borderRadius: 5,
    marginBottom: 5,
  },
  candidateName: {
    color: 'white',
    fontSize: 12,
  },
  sideSection: {
    flex: 1,
    backgroundColor: '#FFC72C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkbox: {
    width: 16,
    height: 16,
    borderWidth: 1,
    borderColor: 'black',
    backgroundColor: 'white',
    marginBottom: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checked: {
    width: 10,
    height: 10,
    backgroundColor: 'black',
  },
  positionLabel: {
    fontWeight: 'bold',
    fontSize: 12,
    textAlign: 'center',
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
  submitButton: {
    position: 'absolute',
    bottom: 80,
    right: 20,
    backgroundColor: '#002D62',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    elevation: 4,
  },
  submitButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  scrollTopButton: {
    position: 'absolute',
    bottom: 150,
    right: 20,
    backgroundColor: '#002D62',
    borderRadius: 30,
    padding: 12,
    elevation: 4,
  },
});

export default VoteScreen;
