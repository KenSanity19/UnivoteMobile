import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [votedCandidates, setVotedCandidates] = useState([]);

  // Load notifications and votedCandidates from AsyncStorage on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const storedNotifications = await AsyncStorage.getItem('notifications');
        const storedVotedCandidates = await AsyncStorage.getItem('votedCandidates');
        if (storedNotifications) {
          setNotifications(JSON.parse(storedNotifications));
        }
        if (storedVotedCandidates) {
          setVotedCandidates(JSON.parse(storedVotedCandidates));
        }
      } catch (error) {
        console.error('Failed to load notifications or voted candidates from storage', error);
      }
    };
    loadData();
  }, []);

  // Persist notifications to AsyncStorage whenever they change
  useEffect(() => {
    AsyncStorage.setItem('notifications', JSON.stringify(notifications)).catch((error) => {
      console.error('Failed to save notifications to storage', error);
    });
  }, [notifications]);

  // Persist votedCandidates to AsyncStorage whenever they change
  useEffect(() => {
    AsyncStorage.setItem('votedCandidates', JSON.stringify(votedCandidates)).catch((error) => {
      console.error('Failed to save voted candidates to storage', error);
    });
  }, [votedCandidates]);

  const addNotification = (notification) => {
    console.log('Notification added:', notification);
    // Remove existing welcome notifications for the same user before adding new one
    if (notification.title === 'Welcome' && notification.userEmail) {
      const filteredNotifications = notifications.filter(
        (notif) => !(notif.title === 'Welcome' && notif.userEmail === notification.userEmail)
      );
      setNotifications([notification, ...filteredNotifications]);
      return;
    }
    setNotifications((prev) => [notification, ...prev]);
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const clearVotedCandidates = () => {
    setVotedCandidates([]);
  };

  const removeWelcomeNotificationsForUser = (userEmail) => {
    setNotifications((prev) =>
      prev.filter((notif) => !(notif.title === 'Welcome' && notif.userEmail === userEmail))
    );
  };

  const setVotedCandidatesList = (candidates) => {
    setVotedCandidates(candidates);
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        addNotification,
        clearNotifications,
        clearVotedCandidates,
        removeWelcomeNotificationsForUser,
        votedCandidates,
        setVotedCandidatesList,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};
