import React from 'react';
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';

const COLORS = {
  textDark: '#f1f5f9',
  textMutedDark: '#94a3b8',
  accent1: '#ef4444',
};

export default function AboutSection() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 1024;

  return (
    <View style={styles.section}>
      <View style={styles.headerContainer}>
        <Text style={styles.sectionNumber}>01.</Text>
        <Text style={styles.sectionTitle}>About Me</Text>
        <View style={styles.line} />
      </View>
      
      <View style={[styles.content, { flexDirection: isDesktop ? 'row' : 'column' }]}>
        <View style={styles.textContainer}>
          <Text style={styles.paragraph}>
            Hello! I'm Karthik, a Senior PHP Laravel Developer with over 6.5 years of experience in crafting robust and scalable backend systems. My journey in web development started with simple PHP scripts, but quickly evolved into architecting complex, high-traffic APIs and distributed microservices.
          </Text>
          <Text style={styles.paragraph}>
            Fast-forward to today, and I've had the privilege of building <Text style={styles.highlight}>Real-time chat applications, medical conference platforms, sports betting admin dashboards, and e-commerce systems</Text>. My main focus these days is building accessible, inclusive products and digital experiences that perform flawlessly under heavy loads.
          </Text>
          <Text style={styles.paragraph}>
            I strongly believe in clean code, TDD, and solid software architecture. When I'm not writing Laravel controllers or fine-tuning Redis caches, you can find me exploring the latest in AI integrations like the OpenAI API.
          </Text>
        </View>
        <View style={styles.imageContainer}>
          {/* Placeholder for an Image */}
          <View style={styles.imagePlaceholder}>
            <Text style={{ color: COLORS.textMutedDark }}>[Profile Photo]</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingVertical: 80,
    maxWidth: 900,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 40,
  },
  sectionNumber: {
    color: COLORS.accent1,
    fontSize: 24,
    fontWeight: 'mono',
    marginRight: 10,
    fontFamily: 'monospace',
  },
  sectionTitle: {
    color: COLORS.textDark,
    fontSize: 32,
    fontWeight: 'bold',
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#334155',
    marginLeft: 20,
  },
  content: {
    gap: 40,
  },
  textContainer: {
    flex: 3,
  },
  paragraph: {
    color: COLORS.textMutedDark,
    fontSize: 16,
    lineHeight: 28,
    marginBottom: 20,
  },
  highlight: {
    color: COLORS.accent1,
  },
  imageContainer: {
    flex: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagePlaceholder: {
    width: 250,
    height: 250,
    borderWidth: 2,
    borderColor: COLORS.accent1,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
  },
});
