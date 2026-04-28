import React, { useEffect, useState } from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme as NavigationDarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useColorScheme, StatusBar } from 'react-native';

// Screen Imports
import SplashScreen from './src/screens/SplashScreen';
import HomeScreen from './src/screens/HomeScreen';
import CategoryScreen from './src/screens/CategoryScreen';
import QuizScreen from './src/screens/QuizScreen';
import ResultsScreen from './src/screens/ResultsScreen';
import ProfileScreen from './src/screens/ProfileScreen';

import { colors } from './src/theme/colors';

const Stack = createNativeStackNavigator();

export default function App() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  
  const [isSplashReady, setIsSplashReady] = useState(false);

  useEffect(() => {
    // Simulate splash/loading tasks
    setTimeout(() => {
      setIsSplashReady(true);
    }, 2500);
  }, []);

  const CustomDarkTheme = {
    ...NavigationDarkTheme,
    colors: {
      ...NavigationDarkTheme.colors,
      background: colors.dark.background,
      card: colors.dark.card,
      text: colors.dark.text,
      border: colors.dark.border,
      primary: colors.primary,
    },
  };

  const CustomLightTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: colors.light.background,
      card: colors.light.card,
      text: colors.light.text,
      border: colors.light.border,
      primary: colors.primary,
    },
  };

  if (!isSplashReady) {
    return <SplashScreen />;
  }

  return (
    <>
      <StatusBar 
        barStyle={isDark ? 'light-content' : 'dark-content'} 
        backgroundColor={isDark ? colors.dark.background : colors.light.background} 
      />
      <NavigationContainer theme={isDark ? CustomDarkTheme : CustomLightTheme}>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerShown: false,
            animation: 'fade_from_bottom',
          }}
        >
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Category" component={CategoryScreen} />
          <Stack.Screen name="Quiz" component={QuizScreen} />
          <Stack.Screen name="Results" component={ResultsScreen} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}
