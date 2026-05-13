import React from 'react';
import { View, Text, StyleSheet, Pressable, Linking } from 'react-native';

const COLORS = {
  textDark: '#f1f5f9',
  textMutedDark: '#94a3b8',
  accent1: '#ef4444',
  accent2: '#3b82f6',
  cardBg: '#1e293b',
};

export default function ContactSection() {
  const openLink = (url: string) => {
    Linking.openURL(url);
  };

  return (
    <View style={styles.section}>
      <Text style={styles.sectionNumber}>06. What's Next?</Text>
      <Text style={styles.sectionTitle}>Get In Touch</Text>

      <Text style={styles.description}>
        I'm currently looking for new opportunities. Whether you have a question, a project proposal, or just want to say hi, my inbox is always open. I'll try my best to get back to you!
      </Text>

      <Pressable style={styles.button}>
        <Text style={styles.buttonText}>Say Hello</Text>
      </Pressable>

      <View style={styles.socialLinks}>
        <Pressable onPress={() => openLink('https://github.com/karthik1718php/')}>
          <Text style={styles.socialIcon}>GitHub</Text>
        </Pressable>
        <Pressable onPress={() => openLink('https://www.linkedin.com/in/karthik-a-9a1013188/')}>
          <Text style={styles.socialIcon}>LinkedIn</Text>
        </Pressable>
        <Pressable onPress={() => openLink('mailto:karthikarumugam1102@gmail.com')}>
          <Text style={styles.socialIcon}>Email</Text>
        </Pressable>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Built with React Native Web & Expo</Text>
        <Text style={styles.footerText}>© {new Date().getFullYear()} Karthik Arumugam. All rights reserved.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingVertical: 100,
    alignItems: 'center',
    maxWidth: 600,
    alignSelf: 'center',
  },
  sectionNumber: {
    color: COLORS.accent1,
    fontSize: 16,
    fontFamily: 'monospace',
    marginBottom: 20,
  },
  sectionTitle: {
    color: COLORS.textDark,
    fontSize: 48,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
  },
  description: {
    color: COLORS.textMutedDark,
    fontSize: 18,
    lineHeight: 28,
    textAlign: 'center',
    marginBottom: 40,
  },
  button: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: COLORS.accent1,
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 8,
    marginBottom: 60,
  },
  buttonText: {
    color: COLORS.accent1,
    fontSize: 16,
    fontWeight: 'bold',
  },
  socialLinks: {
    flexDirection: 'row',
    gap: 32,
    marginBottom: 40,
  },
  socialIcon: {
    color: COLORS.textMutedDark,
    fontSize: 16,
    fontFamily: 'monospace',
    textDecorationLine: 'underline',
  },
  footer: {
    alignItems: 'center',
    gap: 8,
  },
  footerText: {
    color: COLORS.textMutedDark,
    fontSize: 14,
    fontFamily: 'monospace',
  },
});
