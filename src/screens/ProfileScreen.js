import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, useColorScheme, Image } from 'react-native';
import { ArrowLeft, Settings, Award, Flame, Book, LogOut } from 'lucide-react-native';
import { colors } from '../theme/colors';

export default function ProfileScreen({ navigation }) {
  const isDark = useColorScheme() === 'dark';
  const theme = isDark ? colors.dark : colors.light;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <TouchableOpacity style={[styles.backButton, { backgroundColor: theme.cardBorder }]} onPress={() => navigation.goBack()}>
          <ArrowLeft size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: theme.text }]}>Profile</Text>
        <TouchableOpacity style={[styles.backButton, { backgroundColor: theme.cardBorder }]}>
          <Settings size={24} color={theme.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.profileSection}>
        <View style={styles.avatarContainer}>
          <Image 
            source={{ uri: 'https://ui-avatars.com/api/?name=User+Name&background=6C63FF&color=fff&size=128' }} 
            style={styles.avatar} 
          />
        </View>
        <Text style={[styles.userName, { color: theme.text }]}>User Name</Text>
        <Text style={[styles.userEmail, { color: theme.textSecondary }]}>student@example.com</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={[styles.statBox, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Flame size={28} color="#F59E0B" fill="#F59E0B" />
          <Text style={[styles.statValue, { color: theme.text }]}>3</Text>
          <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Day Streak</Text>
        </View>
        <View style={[styles.statBox, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Award size={28} color={colors.primary} />
          <Text style={[styles.statValue, { color: theme.text }]}>12</Text>
          <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Tests Passed</Text>
        </View>
        <View style={[styles.statBox, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Book size={28} color="#10B981" />
          <Text style={[styles.statValue, { color: theme.text }]}>128</Text>
          <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Questions</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={[styles.actionBtn, { backgroundColor: theme.card }]}>
          <LogOut size={20} color={theme.error} />
          <Text style={[styles.actionText, { color: theme.error }]}>Log Out</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 10,
    marginBottom: 30,
  },
  backButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
  },
  profileSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  userName: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    marginHorizontal: 6,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '800',
    marginVertical: 8,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  actions: {
    paddingHorizontal: 20,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
  },
  actionText: {
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 12,
  },
});
