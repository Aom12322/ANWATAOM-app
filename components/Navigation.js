// ไฟล์: components/Navigation.js

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// ตรวจสอบให้แน่ใจว่านำเข้า LoginScreen และ MainTabs อย่างถูกต้อง
import LoginScreen from '../pages/LoginScreen';
import MainTabs from './MainTabs';

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="LoginScreen">
        <Stack.Screen name="LoginScreen" component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator; // ต้องมี export default เพื่อให้ App.js นำไปใช้ได้