import React, { useRef, useState } from 'react';
import { ScrollView, StyleSheet, View, Text, useWindowDimensions, Pressable, Linking } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import ExperienceSection from '@/components/ExperienceSection';
import ProjectsSection from '@/components/ProjectsSection';
import ServicesSection from '@/components/ServicesSection';
import ContactSection from '@/components/ContactSection';

// Colors for the theme
const COLORS = {
  backgroundDark: '#0f172a', // Slate 900
  backgroundLight: '#f8fafc', // Slate 50
  textDark: '#f1f5f9', // Slate 100
  textLight: '#0f172a', // Slate 900
  textMutedDark: '#94a3b8', // Slate 400
  textMutedLight: '#64748b', // Slate 500
  accent1: '#ef4444', // Laravel Red
  accent2: '#3b82f6', // PHP Blue
  cardDark: '#1e293b', // Slate 800
  cardLight: '#ffffff', // White
  borderDark: '#334155', // Slate 700
  borderLight: '#e2e8f0', // Slate 200
};

export default function Portfolio() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 1024;
  
  // Hardcode dark mode for now for the sleek portfolio vibe
  const isDarkMode = true; 
  
  const colors = {
    background: isDarkMode ? COLORS.backgroundDark : COLORS.backgroundLight,
    text: isDarkMode ? COLORS.textDark : COLORS.textLight,
    textMuted: isDarkMode ? COLORS.textMutedDark : COLORS.textMutedLight,
    card: isDarkMode ? COLORS.cardDark : COLORS.cardLight,
    border: isDarkMode ? COLORS.borderDark : COLORS.borderLight,
  };

  const scrollViewRef = useRef<ScrollView>(null);
  const [sectionY, setSectionY] = useState<Record<string, number>>({});

  const handleLayout = (section: string) => (e: any) => {
    setSectionY((prev) => ({ ...prev, [section]: e.nativeEvent.layout.y }));
  };

  const scrollToSection = (section: string) => {
    if (scrollViewRef.current && sectionY[section] !== undefined) {
      scrollViewRef.current.scrollTo({ y: sectionY[section], animated: true });
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
      <ScrollView 
        ref={scrollViewRef}
        contentContainerStyle={[styles.scrollContent, { paddingHorizontal: isDesktop ? 80 : 24 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Navigation / Header */}
        <View style={styles.navContainer}>
          <Text style={[styles.logoText, { color: colors.text }]}>KA<Text style={{ color: COLORS.accent1 }}>.</Text></Text>
          {isDesktop && (
            <View style={styles.navLinks}>
              {['About', 'Services', 'Skills', 'Experience', 'Projects', 'Contact'].map((item) => (
                <Pressable key={item} onPress={() => scrollToSection(item)}>
                  <Text style={[styles.navLink, { color: colors.textMuted }]}>{item}</Text>
                </Pressable>
              ))}
            </View>
          )}
          <Pressable style={styles.resumeButtonWrapper}>
            <View style={styles.resumeButton}>
              <Text style={styles.resumeButtonText}>Resume</Text>
            </View>
          </Pressable>
        </View>

        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Text style={[styles.greeting, { color: COLORS.accent2 }]}>Hi, my name is</Text>
          <Text style={[styles.heroName, { color: colors.text, fontSize: isDesktop ? 72 : 48 }]}>
            Karthik Arumugam.
          </Text>
          <Text style={[styles.heroRole, { color: colors.textMuted, fontSize: isDesktop ? 64 : 40 }]}>
            I build robust backend systems.
          </Text>
          <Text style={[styles.heroDescription, { color: colors.textMuted, maxWidth: isDesktop ? '60%' : '100%' }]}>
            I'm a Senior PHP Laravel Developer with 6.5+ years of experience specializing in building (and occasionally designing) exceptional, scalable, and high-performance digital architectures. Currently, I'm focused on complex API integrations and performance optimization.
          </Text>
          
          <View style={styles.heroActionContainer}>
            <Pressable style={styles.primaryButton} onPress={() => scrollToSection('Projects')}>
              <Text style={styles.primaryButtonText}>Check out my work!</Text>
            </Pressable>
            <Pressable style={styles.secondaryButton} onPress={() => scrollToSection('Contact')}>
              <Text style={styles.secondaryButtonText}>Contact Me</Text>
            </Pressable>
          </View>
        </View>

        <View onLayout={handleLayout('About')}>
          <AboutSection />
        </View>
        <View onLayout={handleLayout('Services')}>
          <ServicesSection />
        </View>
        <View onLayout={handleLayout('Skills')}>
          <SkillsSection />
        </View>
        <View onLayout={handleLayout('Experience')}>
          <ExperienceSection />
        </View>
        <View onLayout={handleLayout('Projects')}>
          <ProjectsSection />
        </View>
        <View onLayout={handleLayout('Contact')}>
          <ContactSection />
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 24,
    maxWidth: 1200,
    width: '100%',
    alignSelf: 'center',
  },
  navContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 24,
    marginBottom: 40,
  },
  logoText: {
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: -1,
  },
  navLinks: {
    flexDirection: 'row',
    gap: 32,
  },
  navLink: {
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  resumeButtonWrapper: {
    overflow: 'hidden',
    borderRadius: 8,
  },
  resumeButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#ef4444',
    borderRadius: 8,
    backgroundColor: 'transparent',
  },
  resumeButtonText: {
    color: '#ef4444',
    fontWeight: '600',
    fontSize: 14,
  },
  heroSection: {
    minHeight: '80vh',
    justifyContent: 'center',
    marginBottom: 80,
  },
  greeting: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
    fontFamily: 'monospace',
  },
  heroName: {
    fontWeight: '800',
    letterSpacing: -1,
    marginBottom: 8,
  },
  heroRole: {
    fontWeight: '800',
    letterSpacing: -1,
    marginBottom: 24,
    lineHeight: 70,
  },
  heroDescription: {
    fontSize: 18,
    lineHeight: 28,
    marginBottom: 40,
  },
  heroActionContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  primaryButton: {
    backgroundColor: '#ef4444',
    paddingHorizontal: 28,
    paddingVertical: 16,
    borderRadius: 8,
  },
  primaryButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#3b82f6',
    paddingHorizontal: 28,
    paddingVertical: 16,
    borderRadius: 8,
  },
  secondaryButtonText: {
    color: '#3b82f6',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
