import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, useColorScheme, FlatList, TextInput } from 'react-native';
import { ArrowLeft, ChevronRight, Search } from 'lucide-react-native';
import { colors } from '../theme/colors';
import Animated, { FadeInDown, FadeInRight, Layout } from 'react-native-reanimated';

const FLOW_CONFIG = {
  driving: [
    { title: "Where are you located?", options: ["Canada", "USA"] },
    { 
      title: "Select your jurisdiction",
      dependsOn: {
        "Canada": ["Alberta", "British Columbia", "Manitoba", "New Brunswick", "Newfoundland and Labrador", "Nova Scotia", "Ontario", "Prince Edward Island", "Quebec", "Saskatchewan"],
        "USA": ["Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware", "Florida", "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming"]
      } 
    }
  ],
  test_prep: [
    { title: "Which test?", options: ["SAT", "ACT"] },
    {
      title: "Which section?",
      dependsOn: {
        "SAT": ["Math", "Reading", "Writing"],
        "ACT": ["Math", "Reading", "Writing", "Science"]
      }
    }
  ],
  school: [
    { title: "What grade are you in?", options: ["Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12", "University"] },
    { title: "Select the subject", options: ["Math", "Science", "English", "History", "French", "Biology", "Chemistry", "Physics", "Calculus"] }
  ],
  aws: [
    { title: "Which AWS Certification?", options: ["AWS Cloud Practitioner", "AWS Solutions Architect", "AWS Developer", "AWS SysOps Administrator", "AWS DevOps Engineer"] }
  ],
  medical: [
    { title: "Which exam are you studying for?", options: ["NCLEX-RN", "NCLEX-PN", "MCAT", "Medical School Exams"] }
  ],
  citizenship: [
    { title: "Which country?", options: ["🇨🇦 Canada", "🇺🇸 United States", "🇬🇧 United Kingdom", "🇦🇺 Australia"] }
  ],
  ap: [
    { title: "Which AP Subject?", options: ["AP Calculus AB", "AP Calculus BC", "AP Biology", "AP Chemistry", "AP Physics", "AP History", "AP English", "AP Psychology", "AP Computer Science"] }
  ],
  professional: [
    { title: "Which certification?", options: ["Google Cloud", "Microsoft Azure", "CompTIA A+", "CompTIA Security+", "PMP Project Management", "Real Estate License"] }
  ]
};

export default function CategoryScreen({ route, navigation }) {
  const { categoryId, title } = route.params || { categoryId: 'school', title: 'School' };
  const isDark = useColorScheme() === 'dark';
  const theme = isDark ? colors.dark : colors.light;

  const [stepIndex, setStepIndex] = useState(0);
  const [selections, setSelections] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const flow = FLOW_CONFIG[categoryId] || [];
  const currentStep = flow[stepIndex];

  // Determine current options based on dependsOn logic or straight array
  const rawOptions = useMemo(() => {
    if (!currentStep) return [];
    if (currentStep.dependsOn) {
      const prevSelection = selections[stepIndex - 1];
      return currentStep.dependsOn[prevSelection] || [];
    }
    return currentStep.options || [];
  }, [currentStep, selections, stepIndex]);

  // Filter if searchable
  const isSearchable = rawOptions.length > 8;
  const displayOptions = useMemo(() => {
    if (!searchQuery) return rawOptions;
    return rawOptions.filter(opt => opt.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [rawOptions, searchQuery]);

  const handleSelect = (option) => {
    const newSelections = [...selections, option];
    setSelections(newSelections);
    setSearchQuery(''); // reset search

    if (stepIndex + 1 < flow.length) {
      setStepIndex(stepIndex + 1);
    } else {
      // Finished flow. Compile full topic string for AI prompt.
      let finalTopic = '';
      if (categoryId === 'driving') {
        finalTopic = `${newSelections[1]} ${newSelections[0]} Drivers License laws and rules`;
      } else if (categoryId === 'test_prep') {
        finalTopic = `${newSelections[0]} Test - ${newSelections[1]} section`;
      } else if (categoryId === 'school') {
        finalTopic = `${newSelections[0]} ${newSelections[1]}`;
      } else {
        finalTopic = newSelections.join(' ');
      }
      
      navigation.navigate('Quiz', { subject: finalTopic });
      // Reset after moving on just in case user comes back
      setStepIndex(0);
      setSelections([]);
    }
  };

  const handleBack = () => {
    if (stepIndex > 0) {
      setStepIndex(stepIndex - 1);
      setSelections(selections.slice(0, -1));
      setSearchQuery('');
    } else {
      navigation.goBack();
    }
  };

  if (!currentStep) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
         <TouchableOpacity style={[styles.backButton, { backgroundColor: theme.cardBorder, margin: 20 }]} onPress={() => navigation.goBack()}>
          <ArrowLeft size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: theme.text, paddingHorizontal: 20 }]}>Configuration not found.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <TouchableOpacity style={[styles.backButton, { backgroundColor: theme.cardBorder }]} onPress={handleBack}>
          <ArrowLeft size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
        <View style={{ width: 48 }} />
      </View>
      
      <View style={styles.content}>
        <Animated.Text key={currentStep.title} entering={FadeInDown.delay(50)} style={[styles.subtitle, { color: theme.textSecondary }]}>
          {currentStep.title}
        </Animated.Text>
        
        {isSearchable && (
          <Animated.View entering={FadeInDown.delay(100)} style={[styles.searchBox, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <Search size={20} color={theme.textSecondary} style={styles.searchIcon} />
            <TextInput
              style={[styles.searchInput, { color: theme.text }]}
              placeholder="Search..."
              placeholderTextColor={theme.textSecondary}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </Animated.View>
        )}

        <FlatList
          data={displayOptions}
          keyExtractor={(item, idx) => `${item}-${idx}`}
          contentContainerStyle={{ paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => (
            <Animated.View 
              entering={FadeInRight.delay(100 + Math.min(index * 50, 400))} 
              layout={Layout.springify()}
            >
              <TouchableOpacity 
                style={[styles.topicCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}
                onPress={() => handleSelect(item)}
              >
                <Text style={[styles.topicName, { color: theme.text }]}>{item}</Text>
                <View style={[styles.topicIconContainer, { backgroundColor: theme.cardBorder }]}>
                  <ChevronRight size={20} color={colors.primary} />
                </View>
              </TouchableOpacity>
            </Animated.View>
          )}
        />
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
    marginBottom: 20,
  },
  backButton: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 20, fontWeight: '700' },
  content: { flex: 1, paddingHorizontal: 20 },
  subtitle: { fontSize: 22, fontWeight: '800', marginBottom: 20 },
  searchBox: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 16, borderWidth: 1, marginBottom: 16 },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 16, height: 24 },
  topicCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderRadius: 20, borderWidth: 1, marginBottom: 12 },
  topicName: { fontSize: 16, fontWeight: '600', flex: 1, paddingRight: 10 },
  topicIconContainer: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
});
