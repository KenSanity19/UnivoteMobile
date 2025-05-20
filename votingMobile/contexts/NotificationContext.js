import React, { createContext, useState } from 'react';

export const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [votedCandidates, setVotedCandidates] = useState([]);

  const addNotification = (notification) => {
    setNotifications((prev) => [notification, ...prev]);
  };

  const clearNotifications = () => {
    setNotifications([]);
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
        votedCandidates,
        setVotedCandidatesList,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};
