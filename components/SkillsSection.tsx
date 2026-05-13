import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const COLORS = {
  textDark: '#f1f5f9',
  textMutedDark: '#94a3b8',
  accent1: '#ef4444',
  accent2: '#3b82f6',
  cardBg: '#1e293b',
  border: '#334155'
};

const SKILLS = [
  'PHP', 'Laravel', 'Node.js', 'Express.js', 
  'MySQL', 'MongoDB', 'Redis', 'REST APIs', 
  'Socket.IO', 'Swagger', 'JWT', 'Stripe API', 
  'OpenAI API', 'WordPress'
];

export default function SkillsSection() {
  return (
    <View style={styles.section}>
      <View style={styles.headerContainer}>
        <Text style={styles.sectionNumber}>03.</Text>
        <Text style={styles.sectionTitle}>Tech Stack & Skills</Text>
        <View style={styles.line} />
      </View>
      
      <Text style={styles.description}>
        Here are a few technologies I've been working with recently. I specialize in building solid backends, robust APIs, and integrating third-party services.
      </Text>

      <View style={styles.skillsGrid}>
        {SKILLS.map((skill, index) => (
          <View key={index} style={styles.skillBadge}>
            <Text style={styles.skillBullet}>▹ </Text>
            <Text style={styles.skillText}>{skill}</Text>
          </View>
        ))}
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
  description: {
    color: COLORS.textMutedDark,
    fontSize: 16,
    lineHeight: 28,
    marginBottom: 40,
    maxWidth: 700,
  },
  skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  skillBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBg,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    minWidth: 140,
  },
  skillBullet: {
    color: COLORS.accent1,
    fontSize: 16,
    fontWeight: 'bold',
  },
  skillText: {
    color: COLORS.textMutedDark,
    fontSize: 16,
    fontWeight: '500',
  },
});
