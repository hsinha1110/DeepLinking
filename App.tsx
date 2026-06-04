import React from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { HomeScreen, ProfileScreen, SettingsScreen } from './src/screens';

const Drawer = createDrawerNavigator();

function DrawerNavigator() {
  return (
    <Drawer.Navigator initialRouteName="Home">
      <Drawer.Screen name="Home" component={HomeScreen} />
      <Drawer.Screen name="Profile" component={ProfileScreen} />
      <Drawer.Screen name="Settings" component={SettingsScreen} />
    </Drawer.Navigator>
  );
}

const linking = {
  prefixes: ['deeplinking://'],
  config: {
    screens: {
      Home: 'home',
      Profile: 'profile',
      Settings: 'settings',
    },
  },
};
function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />

      <NavigationContainer linking={linking}>
        <DrawerNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;

/* 
1. Register a URL Scheme in Info.plist.
2. Add RCTLinkingManager methods in AppDelegate.swift.
3. Create a linking configuration object in React Native.
4. Define the URL scheme in prefixes.
5. Map URLs to screens inside config.screens.
6. Pass the linking object to NavigationContainer.
7. Now URLs like deeplinking://profile can open the Profile screen directly.
*/
