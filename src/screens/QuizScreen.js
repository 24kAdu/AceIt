import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, useColorScheme, ActivityIndicator, ScrollView } from 'react-native';
import { X, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react-native';
import { colors } from '../theme/colors';
import { generateQuestions } from '../services/ai';
import Animated, { FadeIn, FadeInDown, FadeOut } from 'react-native-reanimated';

export default function QuizScreen({ navigation, route }) {
  const isDark = useColorScheme() === 'dark';
  const theme = isDark ? colors.dark : colors.light;
  const { subject } = route.params || { subject: 'Practice Test' };

  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [error, setError] = useState('');

  const fetchQuiz = async () => {
    try {
      setLoading(true);
      setError('');
      const generated = await generateQuestions(subject, 'medium', 10);
      if (!Array.isArray(generated) || generated.length === 0) {
         throw new Error("AI returned zero questions. Please try again.");
      }
      setQuestions(generated);
      setCurrentIndex(0);
      setSelectedOption(null);
      setIsSubmitted(false);
      setScore(0);
    } catch (err) {
      setError(err.message || 'Failed to load questions.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuiz();
  }, [subject]);

  if (loading) {
    return (
      <SafeAreaView style={[styles.centerContainer, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={[styles.loadingText, { color: theme.text }]}>Generating your fresh {subject} questions via Gemini AI...</Text>
      </SafeAreaView>
    );
  }

  if (error || questions.length === 0) {
    return (
      <SafeAreaView style={[styles.centerContainer, { backgroundColor: theme.background }]}>
        <AlertCircle size={48} color={theme.error} style={{ marginBottom: 16 }} />
        <Text style={[styles.loadingText, { color: theme.error, marginTop: 0 }]}>{error || 'No questions generated.'}</Text>
        
        <View style={styles.errorActions}>
          <TouchableOpacity style={[styles.retryBtn, { backgroundColor: colors.primary }]} onPress={fetchQuiz}>
            <RefreshCw size={20} color="#FFF" style={{ marginRight: 8 }} />
            <Text style={styles.backBtnText}>Retry AI Generation</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.retryBtn, { backgroundColor: theme.cardBorder }]} onPress={() => navigation.goBack()}>
            <Text style={[styles.backBtnText, { color: theme.text }]}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const currentQuestion = questions[currentIndex];
  // Safeguard against missing data
  if (!currentQuestion || !Array.isArray(currentQuestion.options)) {
      return (
          <SafeAreaView style={[styles.centerContainer, { backgroundColor: theme.background }]}>
             <Text style={[styles.loadingText, { color: theme.error }]}>Question malformed generated.</Text>
          </SafeAreaView>
      );
  }

  const progressPercent = ((currentIndex) / questions.length) * 100;

  const handleSubmit = () => {
    if (isSubmitted) {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(curr => curr + 1);
        setSelectedOption(null);
        setIsSubmitted(false);
      } else {
        navigation.replace('Results', { score, total: questions.length, subject });
      }
    } else {
      if (selectedOption === currentQuestion.correct) {
        setScore(curr => curr + 1);
      }
      setIsSubmitted(true);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <X size={28} color={theme.text} />
        </TouchableOpacity>
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { width: `${progressPercent}%` }]} />
        </View>
        <Text style={[styles.timer, { color: theme.text }]}>
          {currentIndex + 1}/{questions.length}
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Animated.View key={currentIndex} entering={FadeIn.duration(400)} exiting={FadeOut.duration(300)}>
          <Text style={[styles.questionText, { color: theme.text }]}>
            {currentQuestion.question}
          </Text>

          <View style={styles.optionsContainer}>
            {currentQuestion.options.map((opt, index) => {
              const isSelected = selectedOption === index;
              const isCorrect = isSubmitted && index === currentQuestion.correct;
              const isWrong = isSubmitted && isSelected && index !== currentQuestion.correct;
              
              let bgColor = theme.card;
              let borderColor = theme.border;
              let textColor = theme.text;
              
              if (isSelected) {
                bgColor = colors.primary;
                borderColor = colors.primary;
                textColor = '#FFF';
              }
              
              if (isSubmitted) {
                if (isCorrect) {
                  bgColor = theme.success;
                  borderColor = theme.success;
                  textColor = '#FFF';
                } else if (isWrong) {
                  bgColor = theme.error;
                  borderColor = theme.error;
                  textColor = '#FFF';
                } else {
                  bgColor = theme.cardBorder;
                  borderColor = theme.cardBorder;
                  textColor = theme.textSecondary;
                }
              }

              return (
                <TouchableOpacity
                  key={index}
                  disabled={isSubmitted}
                  style={[
                    styles.optionBtn,
                    { backgroundColor: bgColor, borderColor: borderColor }
                  ]}
                  onPress={() => setSelectedOption(index)}
                >
                  <Text style={[styles.optionText, { color: textColor }]}>
                    {String.fromCharCode(65 + index)}. {opt}
                  </Text>
                  {isSubmitted && isCorrect && <CheckCircle size={20} color="#FFF" style={styles.optionIcon} />}
                  {isSubmitted && isWrong && <AlertCircle size={20} color="#FFF" style={styles.optionIcon} />}
                </TouchableOpacity>
              )
            })}
          </View>

          {isSubmitted && (
            <Animated.View entering={FadeInDown.duration(400)} style={[styles.explanationCard, { backgroundColor: theme.cardBorder }]}>
              <Text style={[styles.explanationTitle, { color: theme.text }]}>Explanation</Text>
              <Text style={[styles.explanationText, { color: theme.textSecondary }]}>
                {currentQuestion.explanation}
              </Text>
            </Animated.View>
          )}
        </Animated.View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.nextButton, { opacity: selectedOption !== null ? 1 : 0.5 }]}
          disabled={selectedOption === null}
          onPress={handleSubmit}
        >
          <Text style={styles.nextButtonText}>
            {isSubmitted ? (currentIndex === questions.length - 1 ? 'See Results' : 'Next Question') : 'Submit Answer'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  centerContainer: {
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center',
    padding: 20
  },
  loadingText: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 10,
    marginBottom: 30,
  },
  progressBarContainer: {
    flex: 1,
    height: 8,
    backgroundColor: 'rgba(108, 99, 255, 0.2)',
    borderRadius: 4,
    marginHorizontal: 16,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  timer: {
    fontSize: 16,
    fontWeight: '700',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  questionText: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 32,
    lineHeight: 32,
  },
  optionsContainer: {
    marginBottom: 16,
  },
  optionBtn: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 2,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  optionText: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  optionIcon: {
    marginLeft: 10,
  },
  explanationCard: {
    padding: 20,
    borderRadius: 16,
    marginTop: 8,
  },
  explanationTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 8,
  },
  explanationText: {
    fontSize: 15,
    lineHeight: 22,
  },
  footer: {
    padding: 20,
  },
  nextButton: {
    backgroundColor: colors.primary,
    paddingVertical: 20,
    borderRadius: 16,
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '800',
  },
  errorActions: {
    marginTop: 30,
    width: '100%',
    gap: 12
  },
  retryBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 16,
  },
  backBtnText: {
    fontWeight: '700',
    fontSize: 16,
  }
});
