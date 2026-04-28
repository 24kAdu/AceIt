import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, useColorScheme } from 'react-native';
import Animated, { FadeInUp, FadeInDown } from 'react-native-reanimated';
import { Play, User, Zap, BookOpen, FileText, Activity, Cloud, Briefcase, Globe, BarChart } from 'lucide-react-native';
import { colors } from '../theme/colors';

const CATEGORIES = [
  { id: 'school', title: 'School', desc: 'Grade 1-12 & Uni', icon: BookOpen, color: '#4F46E5' },
  { id: 'test_prep', title: 'SAT / ACT', desc: 'College Admission', icon: FileText, color: '#F59E0B' },
  { id: 'driving', title: 'Drivers License', desc: 'USA & Canada', icon: Activity, color: '#10B981' },
  { id: 'aws', title: 'AWS Certifications', desc: 'Cloud Practitioner, SAA...', icon: Cloud, color: '#EC4899' },
  { id: 'medical', title: 'Medical / Nursing', desc: 'NCLEX, MCAT, etc.', icon: Briefcase, color: '#3B82F6' },
  { id: 'citizenship', title: 'Citizenship Test', desc: 'US, UK, CA, AU', icon: Globe, color: '#8B5CF6' },
  { id: 'ap', title: 'AP Exams', desc: 'Calculus, Bio, History...', icon: BarChart, color: '#EF4444' },
  { id: 'professional', title: 'Professional Certs', desc: 'Azure, CompTIA, PMP', icon: Briefcase, color: '#14B8A6' },
];

export default function HomeScreen({ navigation }) {
  const isDark = useColorScheme() === 'dark';
  const theme = isDark ? colors.dark : colors.light;

  const handleCategoryPress = (category) => {
    navigation.navigate('Category', { categoryId: category.id, title: category.title });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Header Section */}
        <Animated.View entering={FadeInDown.delay(100).duration(600)} style={styles.header}>
          <View>
            <Text style={[styles.greeting, { color: theme.textSecondary }]}>Hello, Student 👋</Text>
            <Text style={[styles.title, { color: theme.text }]}>What are we learning today?</Text>
          </View>
          <TouchableOpacity 
            style={[styles.profileButton, { backgroundColor: theme.cardBorder }]}
            onPress={() => navigation.navigate('Profile')}
          >
            <User size={24} color={theme.text} />
          </TouchableOpacity>
        </Animated.View>

        {/* Daily Streak Card */}
        <Animated.View entering={FadeInDown.delay(200).duration(600)}>
          <TouchableOpacity style={[styles.streakCard, { backgroundColor: colors.primary }]}>
            <View style={styles.streakInfo}>
              <Zap size={32} color="#FFF" fill="#FFF" />
              <View style={styles.streakTextContainer}>
                <Text style={styles.streakTitle}>3 Day Streak!</Text>
                <Text style={styles.streakSub}>Keep it up! Do a quiz today.</Text>
              </View>
            </View>
            <View style={styles.streakAction}>
              <Text style={styles.streakActionText}>Go</Text>
              <Play size={16} color={colors.primary} fill={colors.primary} />
            </View>
          </TouchableOpacity>
        </Animated.View>

        {/* Categories Grid */}
        <Animated.View entering={FadeInUp.delay(300).duration(600)} style={styles.categoriesSection}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Categories</Text>
          </View>

          <View style={styles.gridContainer}>
            {CATEGORIES.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <Animated.View 
                  key={item.id} 
                  entering={FadeInUp.delay(300 + (index * 50)).duration(400)}
                  style={styles.cardWrapper}
                >
                  <TouchableOpacity 
                    activeOpacity={0.7}
                    onPress={() => handleCategoryPress(item)}
                    style={[
                      styles.categoryCard, 
                      { 
                        backgroundColor: theme.card,
                        borderColor: theme.cardBorder,
                        borderWidth: 1,
                      }
                    ]}
                  >
                    <View style={[styles.iconContainer, { backgroundColor: `${item.color}15` }]}>
                      <IconComponent size={28} color={item.color} />
                    </View>
                    <Text style={[styles.categoryTitle, { color: theme.text }]} numberOfLines={1}>
                      {item.title}
                    </Text>
                    <Text style={[styles.categoryDesc, { color: theme.textSecondary }]} numberOfLines={2}>
                      {item.desc}
                    </Text>
                  </TouchableOpacity>
                </Animated.View>
              );
            })}
          </View>
        </Animated.View>
        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  greeting: { fontSize: 16, fontWeight: '500', marginBottom: 4 },
  title: { fontSize: 24, fontWeight: '800', maxWidth: '80%' },
  profileButton: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center' },
  streakCard: { borderRadius: 20, padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 },
  streakInfo: { flexDirection: 'row', alignItems: 'center' },
  streakTextContainer: { marginLeft: 16 },
  streakTitle: { color: '#FFF', fontSize: 18, fontWeight: '700', marginBottom: 4 },
  streakSub: { color: 'rgba(255,255,255,0.8)', fontSize: 14 },
  streakAction: { backgroundColor: '#FFF', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20 },
  streakActionText: { color: colors.primary, fontWeight: '700', marginRight: 4 },
  sectionHeader: { marginBottom: 16 },
  sectionTitle: { fontSize: 20, fontWeight: '700' },
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  cardWrapper: { width: '48%', marginBottom: 16 },
  categoryCard: { borderRadius: 20, padding: 16, height: 160, position: 'relative' },
  iconContainer: { width: 50, height: 50, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  categoryTitle: { fontSize: 16, fontWeight: '700', marginBottom: 6 },
  categoryDesc: { fontSize: 13, lineHeight: 18 },
  bottomPadding: { height: 40 },
});
