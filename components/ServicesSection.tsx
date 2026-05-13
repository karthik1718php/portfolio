import React from 'react';
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';

const COLORS = {
  textDark: '#f1f5f9',
  textMutedDark: '#94a3b8',
  accent1: '#ef4444',
  accent2: '#3b82f6',
  cardBg: '#1e293b',
  border: '#334155'
};

const SERVICES = [
  {
    title: 'Backend Architecture',
    description: 'Designing scalable and robust APIs using Laravel and Node.js. Focus on microservices and secure API architectures.',
    icon: '⚙️'
  },
  {
    title: 'Database Optimization',
    description: 'Expertise in MySQL and MongoDB schema design, indexing, query optimization, and implementing Redis caching strategies.',
    icon: '🗄️'
  },
  {
    title: 'AI Integration',
    description: 'Integrating OpenAI and other LLM APIs to build smart chatbots, automated workflows, and data processing pipelines.',
    icon: '🤖'
  },
  {
    title: 'API & Third-Party Integrations',
    description: 'Seamless integration with Stripe, Twilio, AWS, and other external services to extend your application capabilities.',
    icon: '🔌'
  }
];

export default function ServicesSection() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 1024;

  return (
    <View style={styles.section}>
      <View style={styles.headerContainer}>
        <Text style={styles.sectionNumber}>02.</Text>
        <Text style={styles.sectionTitle}>Services</Text>
        <View style={styles.line} />
      </View>
      
      <View style={styles.grid}>
        {SERVICES.map((service, index) => (
          <View key={index} style={[styles.card, { width: isDesktop ? '48%' : '100%' }]}>
            <Text style={styles.icon}>{service.icon}</Text>
            <Text style={styles.cardTitle}>{service.title}</Text>
            <Text style={styles.cardDesc}>{service.description}</Text>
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 24,
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: COLORS.cardBg,
    padding: 32,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    minHeight: 220,
  },
  icon: {
    fontSize: 40,
    marginBottom: 16,
  },
  cardTitle: {
    color: COLORS.textDark,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  cardDesc: {
    color: COLORS.textMutedDark,
    fontSize: 15,
    lineHeight: 24,
  },
});
