import React, { useContext, useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, Modal, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import styles from './styles/NotificationScreenStyles';
import { NotificationContext } from '../contexts/NotificationContext';
import { AuthContext } from '../contexts/AuthContext';

const NotificationScreen = ({ navigation }) => {
  const { notifications } = useContext(NotificationContext);
  const { token } = useContext(AuthContext);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState(null);
  const [fetchedVotedCandidates, setFetchedVotedCandidates] = useState(null);
 
  const fetchVotedCandidates = async () => {
    try {
      const response = await fetch('http://192.168.1.8:8000/api/votes/user_votes/', {
        headers: {
          Authorization: `Token ${token}`,
        },
      });
      if (!response.ok) {
        throw new Error('Failed to fetch voted candidates');
      }
      const data = await response.json();
      setFetchedVotedCandidates(data);
    } catch (error) {
      console.error('Error fetching voted candidates:', error);
      setFetchedVotedCandidates([]);
    }
  };

  const handleNotificationPress = (notification) => {
    setSelectedNotification(notification);
    if (notification.type === 'vote_success') {
      fetchVotedCandidates();
      setModalVisible(true);
    }
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedNotification(null);
    setFetchedVotedCandidates(null);
  };

  // Helper function to format timestamps
  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const date = new Date(timestamp);
    if (isNaN(date.getTime())) {
      // Invalid date, fallback to current date
      return now.toLocaleDateString();
    }
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays === 1) return 'Yesterday';
    return date.toLocaleDateString();
  };

  // Group notifications by day label
  const groupNotificationsByDay = () => {
    const groups = {};
    notifications.forEach((notif) => {
      const date = new Date(notif.timestamp);
      const now = new Date();
      let label = '';
      if (isNaN(date.getTime())) {
        // If date is invalid, assign empty string label to avoid "Invalid Date" text
        label = '';
      } else {
        const diffDays = Math.floor((now - date) / 86400000);
        if (diffDays === 0) label = 'Today';
        else if (diffDays === 1) label = 'Yesterday';
        else label = date.toLocaleDateString();
      }
      if (!groups[label]) groups[label] = [];
      groups[label].push(notif);
    });
    return groups;
  };

  const groupedNotifications = groupNotificationsByDay();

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
      <ScrollView style={styles.notificationOverlayContainer}>
        {notifications.length === 0 ? (
          <View style={{ minHeight: 200, justifyContent: 'center' }}>
            <Text style={{ textAlign: 'center', marginTop: 20 }}>No notifications</Text>
          </View>
        ) : (
          Object.keys(groupedNotifications).map((day) => (
            <View key={day} style={styles.dayGroup}>
              <Text style={styles.dayGroupTitle}>{day}</Text>
              {groupedNotifications[day].map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.notificationBox}
                  onPress={() => handleNotificationPress(item)}
                >
                  {item.unread && <View style={styles.redDot} />}
                  {item.photo ? (
                    <Image source={{ uri: item.photo }} style={styles.photo} />
                  ) : (
                    <Icon name="bell" size={30} color="black" style={{ marginRight: 10 }} />
                  )}
                  <View style={styles.notificationTextContainer}>
                    <Text style={styles.notificationTitle}>{item.title || 'Notification'}</Text>
                    <Text style={styles.notificationText}>{item.message}</Text>
                    <Text style={styles.timestamp}>{formatTimestamp(item.timestamp)}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          ))
        )}
      </ScrollView>

      {/* Modal to show voted candidates receipt */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.positionTitle}>Your Voted Candidates</Text>
            <ScrollView style={styles.candidatesList}>
              {!fetchedVotedCandidates || fetchedVotedCandidates.length === 0 ? (
                <Text>No voted candidates found.</Text>
              ) : (
                fetchedVotedCandidates.map(({ position_name, candidate }, index) => {
                  const isAbstain = candidate && candidate.name && candidate.name.toLowerCase().includes('abstain');
                  const imageSource = isAbstain
                    ? require('../assets/abstain.png')
                    : candidate && candidate.photo
                      ? { uri: candidate.photo }
                      : candidate && candidate.image
                        ? { uri: candidate.image }
                        : require('../assets/abstain.png');

                  const candidateName = candidate
                    ? ((candidate.first_name && candidate.first_name.trim() !== '' ? candidate.first_name : '') +
                      (candidate.last_name && candidate.last_name.trim() !== '' ? ` ${candidate.last_name}` : '')).trim() || candidate.name || 'Unknown Candidate'
                    : 'No Candidate Selected';

                  return (
                    <View key={index} style={styles.positionSection}>
                      <Text style={styles.positionTitle}>{position_name.toUpperCase()}</Text>
                      <Image source={imageSource} style={styles.selectedCandidateImage} />
                      <Text style={styles.selectedCandidateName}>{candidateName}</Text>
                    </View>
                  );
                })
              )}
            </ScrollView>
            <TouchableOpacity style={styles.modalButton} onPress={closeModal}>
              <Text style={styles.modalButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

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
