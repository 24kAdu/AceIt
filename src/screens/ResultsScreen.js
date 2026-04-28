import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, useColorScheme } from 'react-native';
import { CheckCircle, RefreshCw, Home } from 'lucide-react-native';
import { colors } from '../theme/colors';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function ResultsScreen({ navigation }) {
  const isDark = useColorScheme() === 'dark';
  const theme = isDark ? colors.dark : colors.light;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <Animated.View entering={FadeInDown.delay(200)} style={styles.content}>
        <View style={styles.iconContainer}>
          <CheckCircle size={64} color={colors.primary} />
        </View>
        <Text style={[styles.scoreTitle, { color: theme.textSecondary }]}>Your Score</Text>
        <Text style={[styles.score, { color: theme.text }]}>85%</Text>
        
        <View style={[styles.statsCard, { backgroundColor: theme.card }]}>
          <Text style={[styles.statsTitle, { color: theme.text }]}>Excellent Work!</Text>
          <Text style={[styles.statsDesc, { color: theme.textSecondary }]}>
            You mastered the science basics. We recommend reviewing Biology concepts for the next time.
          </Text>
        </View>
      </Animated.View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.primaryBtn} onPress={() => navigation.navigate('Home')}>
          <Home size={20} color="#FFF" />
          <Text style={styles.primaryBtnText}>Back to Home</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.secondaryBtn, { borderColor: theme.border }]} onPress={() => navigation.navigate('Category')}>
          <RefreshCw size={20} color={theme.text} />
          <Text style={[styles.secondaryBtnText, { color: theme.text }]}>Try Another Quiz</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  iconContainer: {
    marginBottom: 24,
  },
  scoreTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  score: {
    fontSize: 64,
    fontWeight: '900',
    color: colors.primary,
    marginBottom: 32,
  },
  statsCard: {
    width: '100%',
    padding: 24,
    borderRadius: 20,
    alignItems: 'center',
  },
  statsTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 8,
  },
  statsDesc: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  footer: {
    padding: 20,
  },
  primaryBtn: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 18,
    borderRadius: 16,
    marginBottom: 12,
  },
  primaryBtnText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 8,
  },
  secondaryBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 18,
    borderRadius: 16,
    borderWidth: 2,
  },
  secondaryBtnText: {
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 8,
  },
});
