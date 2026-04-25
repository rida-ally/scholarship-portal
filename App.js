import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import * as Linking from 'expo-linking';

// 1. Imports from the 'components' folder
import Home from './components/Home'; 
import Login from './components/Login';
import Dashboard from './components/Dashboard'; 
import UpdatePassword from './components/UpdatePassword'; 
import ProfileForm from './components/ProfileForm';
import ScholarshipApplication from './components/ScholarshipApplication';
import ApplyStep2 from './components/ApplyStep2';
import ApplyStep3 from './components/ApplyStep3';
import ApplyStep4 from './components/ApplyStep4';
import ApplyStep5 from './components/ApplyStep5';
import AdminDashboard from './components/AdminDashboard';
import AdminSettings from './components/AdminSettings';
import AdminNotifications from './components/AdminNotifications';
import AdminFAQs from './components/AdminFAQs'; 
import AdminScholarships from './components/AdminScholarships';

// 2. Corrected Admin Imports (Matching your sidebar spelling EXACTLY)

const Stack = createStackNavigator();
const prefix = Linking.createURL('/');

export default function App() {
  const linking = {
    prefixes: [prefix],
    config: {
      screens: {
        Home: 'home',
        Login: 'login',
        UpdatePassword: 'update-password', 
        Dashboard: 'dashboard',
      },
    },
  };

  return (
    <NavigationContainer linking={linking}>
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{ headerShown: false }} 
      >
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="UpdatePassword" component={UpdatePassword} />
        <Stack.Screen name="Dashboard" component={Dashboard} />
        <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
        <Stack.Screen name="ProfileForm" component={ProfileForm} />
        <Stack.Screen name="ScholarshipApplication" component={ScholarshipApplication} />
        <Stack.Screen name="ApplyStep2" component={ApplyStep2} />
        <Stack.Screen name="ApplyStep3" component={ApplyStep3} />
        <Stack.Screen name="ApplyStep4" component={ApplyStep4} />
        <Stack.Screen name="ApplyStep5" component={ApplyStep5} />
        <Stack.Screen name="AdminSettings" component={AdminSettings} />
        <Stack.Screen name="AdminNotifications" component={AdminNotifications} />
        
        {/* Admin Screens */}
        <Stack.Screen name="AdminFAQs" component={AdminFAQs} />
        <Stack.Screen name="AdminScholarships" component={AdminsScholarships} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}