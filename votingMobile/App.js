import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthProvider } from './contexts/AuthContext';

import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import ProfileScreen from './screens/ProfileScreen';
import VoteScreen from './screens/VoteScreen'; 
import NotificationScreen from './screens/NotificationScreen';
import GuideScreen from './screens/GuideScreen';
import SuccessScreen from './screens/SuccessScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
          <Stack.Screen name="Vote" component={VoteScreen} />
          <Stack.Screen name="Notification" component={NotificationScreen} />
          <Stack.Screen name='Guide' component={GuideScreen} />
          <Stack.Screen name="Success" component={SuccessScreen} />
          <Stack.Screen name="CandidatesInfo" component={require('./screens/CandidatesInfoScreen').default} />
        </Stack.Navigator>
      </NavigationContainer>
    </AuthProvider>
  );
}
