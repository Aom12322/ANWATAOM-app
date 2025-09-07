// ไฟล์: components/MainTabs.js

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Import หน้าจอต่างๆ
import HomeScreen from '../pages/HomeScreen';
import ActivityScreen from '../pages/ActivityScreen';
import ProfileScreen from '../pages/ProfileScreen'; // หน้าที่ต้องการให้ขึ้นเป็นหน้าแรก
import SettingsScreen from '../pages/SettingsScreen';

const Tab = createBottomTabNavigator();

const MainTabs = () => {
  return (
    <Tab.Navigator initialRouteName="Profile">
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Activity" component={ActivityScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
};

export default MainTabs;