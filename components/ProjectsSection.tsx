import React from 'react';
import { View, Text, StyleSheet, Pressable, useWindowDimensions } from 'react-native';

const COLORS = {
  textDark: '#f1f5f9',
  textMutedDark: '#94a3b8',
  accent1: '#ef4444',
  accent2: '#3b82f6',
  cardBg: '#1e293b',
  cardHover: '#0f172a',
  border: '#334155'
};

const PROJECTS = [
  {
    title: 'Real-Time Chat & Collaboration App',
    description: 'Developed a high-performance, real-time communication platform supporting thousands of concurrent users. Handled presence detection, read receipts, and media attachments via AWS S3.',
    tech: ['Node.js', 'Socket.IO', 'Express', 'MongoDB'],
    links: { github: '#', external: '#' }
  },
  {
    title: 'Medical Conference Platform',
    description: 'Built a secure, HIPAA-compliant backend for virtual medical conferences. Handled secure video stream routing, attendee tracking, and CME credit generation systems.',
    tech: ['PHP', 'Laravel', 'REST APIs', 'WebSockets'],
    links: { github: '#', external: '#' }
  },
  {
    title: 'AI Customer Support Chatbot Integration',
    description: 'Integrated OpenAI API into a legacy CRM system to automate customer support responses. Reduced ticket resolution time by 40% and implemented custom context-window management for long conversation threads.',
    tech: ['Node.js', 'OpenAI API', 'MySQL', 'JWT'],
    links: { github: '#', external: '#' }
  }
];

export default function ProjectsSection() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 1024;

  return (
    <View style={styles.section}>
      <View style={styles.headerContainer}>
        <Text style={styles.sectionNumber}>05.</Text>
        <Text style={styles.sectionTitle}>Featured Projects</Text>
        <View style={styles.line} />
      </View>
      
      <View style={styles.projectsGrid}>
        {PROJECTS.map((project, index) => (
          <View key={index} style={[styles.projectCard, { width: isDesktop ? '48%' : '100%' }]}>
            <View style={styles.cardHeader}>
              <Text style={styles.folderIcon}>📁</Text>
              <View style={styles.links}>
                <Pressable onPress={() => {}}><Text style={styles.iconLink}>🔗</Text></Pressable>
                <Pressable onPress={() => {}}><Text style={styles.iconLink}>💻</Text></Pressable>
              </View>
            </View>
            <Text style={styles.projectTitle}>{project.title}</Text>
            <Text style={styles.projectDescription}>{project.description}</Text>
            <View style={styles.techStack}>
              {project.tech.map((tech, i) => (
                <Text key={i} style={styles.techItem}>{tech}</Text>
              ))}
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingVertical: 80,
    maxWidth: 1000,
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
  projectsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 24,
    justifyContent: 'space-between',
  },
  projectCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 8,
    padding: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    minHeight: 320,
    justifyContent: 'space-between',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  folderIcon: {
    fontSize: 32,
    color: COLORS.accent1,
  },
  links: {
    flexDirection: 'row',
    gap: 16,
  },
  iconLink: {
    fontSize: 20,
    opacity: 0.7,
  },
  projectTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.textDark,
    marginBottom: 16,
  },
  projectDescription: {
    color: COLORS.textMutedDark,
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 24,
  },
  techStack: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  techItem: {
    color: COLORS.textMutedDark,
    fontSize: 14,
    fontFamily: 'monospace',
  },
});
