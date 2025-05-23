import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
  Modal,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { AuthContext } from '../contexts/AuthContext';
import { NotificationContext } from '../contexts/NotificationContext';
import styles from './styles/VoteScreenStyles';

const VoteScreen = ({ navigation }) => {
  const { token } = useContext(AuthContext);
  const { setVotedCandidatesList, addNotification } = useContext(NotificationContext);
  const [positions, setPositions] = useState([]);
  const [candidatesByPosition, setCandidatesByPosition] = useState({});
  const [selectedCandidates, setSelectedCandidates] = useState({});
  const [expandedPosition, setExpandedPosition] = useState(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [tempSelectedCandidate, setTempSelectedCandidate] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        const response = await fetch('http://192.168.1.8:8000/api/candidates/', {
          headers: {
            Authorization: `Token ${token}`,
          },
        });
        if (response.status === 401) {
          Alert.alert('Authentication Error', 'Please login again.');
          return;
        }
        const data = await response.json();

        if (!Array.isArray(data)) {
          Alert.alert('Error', 'Unexpected data format received from candidates API');
          return;
        }

        // Group candidates by position name
        const groupedCandidates = {};
        data.forEach(candidate => {
          // Filter out candidates with no valid name
          const hasValidName = (candidate.first_name && candidate.first_name.trim() !== '') || (candidate.last_name && candidate.last_name.trim() !== '') || (candidate.name && candidate.name.trim() !== '');
          if (!hasValidName) {
            return; // skip this candidate
          }
          const posName = candidate.position && candidate.position.name ? candidate.position.name.trim() : 'Unknown';
          if (!groupedCandidates[posName]) {
            groupedCandidates[posName] = [];
          }
          groupedCandidates[posName].push(candidate);
        });

        // Reorder positions to have specified positions first
        const priorityPositions = ['President', 'Vice-president', 'Secretary', 'Treasurer', 'Class Representation'];
        const allPositions = Object.keys(groupedCandidates);
        const sortedPositions = [];

        // Add priority positions if they exist in allPositions
        priorityPositions.forEach(pos => {
          const foundPos = allPositions.find(p => p.toLowerCase() === pos.toLowerCase());
          if (foundPos) {
            sortedPositions.push(foundPos);
          }
        });

        // Add remaining positions that are not in priorityPositions
        allPositions.forEach(pos => {
          if (!priorityPositions.some(pri => pri.toLowerCase() === pos.toLowerCase())) {
            sortedPositions.push(pos);
          }
        });

        setPositions(sortedPositions);
        setCandidatesByPosition(groupedCandidates);
      } catch (error) {
        Alert.alert('Error', 'Failed to fetch candidates');
        console.error(error);
      }
    };

    const checkVoteStatus = async () => {
      try {
        const response = await fetch('http://192.168.1.8:8000/api/users/vote_status/', {
          headers: {
            Authorization: `Token ${token}`,
          },
        });
        if (response.status === 401) {
          Alert.alert('Authentication Error', 'Please login again.');
          return;
        }
        const data = await response.json();
        if (data.status && data.status.toLowerCase() === 'voted') {
          setHasVoted(true);
        } else {
          setHasVoted(false);
        }
      } catch (error) {
        console.error('Failed to check vote status', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCandidates();
    checkVoteStatus();
  }, [token]);

  const toggleSelection = (position, candidateId) => {
    setSelectedCandidates(prev => {
      const currentSelection = prev[position];
      // For simplicity, assume single selection per position
      if (currentSelection === candidateId) {
        // Deselect
        const newSelection = { ...prev };
        delete newSelection[position];
        return newSelection;
      } else {
        return { ...prev, [position]: candidateId };
      }
    });
  };

  const openModalForPosition = (position) => {
    setExpandedPosition(position);
    setTempSelectedCandidate(selectedCandidates[position] || null);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setExpandedPosition(null);
    setTempSelectedCandidate(null);
  };

  const confirmSelection = () => {
    if (expandedPosition && tempSelectedCandidate !== null) {
      setSelectedCandidates(prev => ({
        ...prev,
        [expandedPosition]: tempSelectedCandidate,
      }));
    }
    closeModal();
  };

  const renderSelectedCandidate = (position) => {
    const candidateId = selectedCandidates[position];
    const candidateList = candidatesByPosition[position] || [];
    const candidate = candidateList.find(c => c.id === candidateId);

    if (!candidate) {
      return (
        <TouchableOpacity style={styles.positionSection} key={position} onPress={() => openModalForPosition(position)}>
          <Text style={styles.positionTitle}>{position.toUpperCase()}</Text>
          <Text style={styles.noSelectionText}>Click to select your candidate</Text>
        </TouchableOpacity>
      );
    }

    const isAbstain = candidate.name && candidate.name.toLowerCase().includes('abstain');
    const imageSource = isAbstain
      ? require('../assets/abstain.png')
      : candidate.photo
        ? { uri: candidate.photo }
        : candidate.image
          ? { uri: candidate.image }
          : require('../assets/abstain.png');

    const candidateName = (candidate.first_name && candidate.first_name.trim() !== '' ? candidate.first_name : '') +
      (candidate.last_name && candidate.last_name.trim() !== '' ? ` ${candidate.last_name}` : '');

    const displayName = candidateName.trim() !== '' ? candidateName.trim() : (candidate.name || 'Unknown Candidate');

    return (
      <TouchableOpacity style={styles.positionSection} key={position} onPress={() => openModalForPosition(position)}>
        <Text style={styles.positionTitle}>{position.toUpperCase()}</Text>
        <Text style={styles.youSelectedText}>You Selected</Text>
        <Image source={imageSource} style={styles.selectedCandidateImage} />
        <Text style={styles.selectedCandidateName}>{candidateName}</Text>
      </TouchableOpacity>
    );
  };

  const handleSubmitVote = async () => {
    if (hasVoted) {
      Alert.alert('Vote Already Cast', 'You already voted; you can only vote once.');
      return;
    }
    // Check if all positions have a selected candidate
    for (const position of positions) {
      if (!(position in selectedCandidates)) {
        Alert.alert(
          'Incomplete Vote',
          `Please select a candidate for ${position} before submitting.`
        );
        return;
      }
    }
    try {
      for (const position of positions) {
        const candidateId = selectedCandidates[position];
        const candidateList = candidatesByPosition[position];
        const positionId = candidateList && candidateList.length > 0 ? candidateList[0].position.id : null;
        if (positionId === null) {
          throw new Error(`Position is required for ${position}`);
        }
        await submitVoteForPosition(candidateId, positionId);
      }
      setHasVoted(true);

      // Prepare voted candidates array to set in context
      const votedCandidatesArray = positions.map(position => {
        const candidateId = selectedCandidates[position];
        const candidateList = candidatesByPosition[position] || [];
        const candidate = candidateList.find(c => c.id === candidateId);
        return {
          position,
          candidate: candidate || null,
        };
      });

      setVotedCandidatesList(votedCandidatesArray);

      addNotification({
        id: Date.now(),
        type: 'vote_success',
        name: 'Voting Complete',
        message: 'Vote successful! Tap to view your voted candidates.',
        photo: null,
        votedCandidates: votedCandidatesArray,
      });

      navigation.navigate('Notification');
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const submitVoteForPosition = async (candidateId, positionId) => {
    try {
      const response = await fetch('http://192.168.1.8:8000/api/votes/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify({
          candidate: candidateId === null ? null : candidateId,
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

  if (isLoading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text>Loading...</Text>
      </View>
    );
  }

  if (hasVoted) {
    return (
      <View style={[styles.container, styles.centeredContainer]}>
        <View style={styles.messageCard}>
          <Icon name="check-circle" size={80} color="#FFC72C" style={styles.icon} />
          <Text style={styles.messageText}>
            <Text style={styles.boldText}>Your vote has been successfully submitted.{'\n'}</Text>
            <Text style={styles.lighterText}>Thank you for participating! You may only vote once.</Text>
          </Text>
          <TouchableOpacity
            style={[styles.castVoteButton, styles.homeButton]}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={[styles.castVoteButtonText, styles.homeButtonText]}>Home</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>STUDENT COUNCIL ELECTIONS 2025</Text>
        <Text style={styles.instructions}>
          Click to view and select the candidates.{"\n"}
          Click "VOTE" after selecting the candidates.
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {positions.map(position => renderSelectedCandidate(position))}
      </ScrollView>

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.positionTitle}>{expandedPosition && expandedPosition.toUpperCase()}</Text>
            <ScrollView style={styles.candidatesList}>
{expandedPosition && candidatesByPosition[expandedPosition]
  .filter(candidate => {
    const hasValidName = (candidate.first_name && candidate.first_name.trim() !== '') || (candidate.last_name && candidate.last_name.trim() !== '') || (candidate.name && candidate.name.trim() !== '');
    return hasValidName || (candidate.id === null); // keep Abstain option
  })
  .sort((a, b) => {
    if (a.id === null && b.id !== null) return 1;
    if (b.id === null && a.id !== null) return -1;
    return 0;
  })
  .map(candidate => {
    const isAbstain = candidate.name && candidate.name.toLowerCase().includes('abstain');
    const imageSource = isAbstain
      ? require('../assets/abstain.png')
      : candidate.photo
        ? { uri: candidate.photo }
        : candidate.image
          ? { uri: candidate.image }
          : require('../assets/abstain.png');

    const candidateName = (candidate.first_name && candidate.first_name.trim() !== '' ? candidate.first_name : '') +
      (candidate.last_name && candidate.last_name.trim() !== '' ? ` ${candidate.last_name}` : '');

    const displayName = candidateName.trim() !== '' ? candidateName.trim() : (candidate.name || 'Unknown Candidate');

    const isSelected = tempSelectedCandidate === candidate.id || (candidate.id === null && tempSelectedCandidate === null);

    return (
      <TouchableOpacity
        key={candidate.id === null ? 'abstain' : candidate.id}
        style={[styles.candidateBox, isSelected && styles.selectedCandidateBox]}
        onPress={() => setTempSelectedCandidate(candidate.id)}
      >
        <Image source={imageSource} style={styles.candidateImage} />
        <Text style={[styles.candidateName, { marginLeft: 10 }]}>{candidateName}</Text>
      </TouchableOpacity>
    );
  })}
            </ScrollView>
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.modalButton} onPress={closeModal}>
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalButton} onPress={confirmSelection}>
                <Text style={styles.modalButtonText}>Select</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <TouchableOpacity style={styles.castVoteButton} onPress={handleSubmitVote}>
        <Text style={styles.castVoteButtonText}>CAST VOTE</Text>
      </TouchableOpacity>

      <View style={styles.bottomNav}>
          {[
          { name: 'home', label: 'Home', action: () => navigation.navigate('Home') },
          { name: 'hand-pointer-o', label: 'Vote', action: () => {
              if (hasVoted) {
                Alert.alert('Vote Already Cast', 'You can only vote once and have already voted.');
              } else {
                navigation.navigate('Vote');
              }
            }
          },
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

export default VoteScreen;
