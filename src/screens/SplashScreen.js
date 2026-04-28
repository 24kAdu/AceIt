import React, { useEffect } from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import Animated, { FadeIn, FadeInDown, Easing, withTiming, useSharedValue, useAnimatedStyle, withRepeat, withSequence } from 'react-native-reanimated';
import { colors } from '../theme/colors';

export default function SplashScreen() {
  const isDark = useColorScheme() === 'dark';
  const theme = isDark ? colors.dark : colors.light;

  const pulse = useSharedValue(1);

  useEffect(() => {
    pulse.value = withRepeat(
      withSequence(
        withTiming(1.05, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 1000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: pulse.value }],
    };
  });

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Animated.View style={[styles.logoContainer, animatedStyle]}>
        <View style={styles.iconPlaceholder}>
          <Text style={styles.iconText}>A</Text>
        </View>
      </Animated.View>
      <Animated.Text entering={FadeInDown.delay(300).duration(800)} style={[styles.title, { color: theme.text }]}>
        AceIt
      </Animated.Text>
      <Animated.Text entering={FadeInDown.delay(600).duration(800)} style={[styles.tagline, { color: theme.textSecondary }]}>
        Ace Any Exam
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: 24,
  },
  iconPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 30,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
  iconText: {
    fontSize: 56,
    fontWeight: '800',
    color: '#FFF',
  },
  title: {
    fontSize: 40,
    fontWeight: '900',
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  tagline: {
    fontSize: 18,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
});
