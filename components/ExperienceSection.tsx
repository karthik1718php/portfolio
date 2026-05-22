import React from "react";
import { StyleSheet, Text, View } from "react-native";

const COLORS = {
  textDark: "#f1f5f9",
  textMutedDark: "#94a3b8",
  accent1: "#ef4444",
  border: "#334155",
};

const EXPERIENCE = [
  {
    role: "Senior Software Developer",
    company: "Ventura Soft Systems",
    period: "Dec 2025 - Present",
    description: [
      "Developed and maintained a Sports Betting & Casino Gaming Admin Dashboard using PHP Laravel and MySQL.",
      "Built account statement and bet listing modules with AJAX, filters, pagination, and MySQL query optimization for better performance.",
      "Worked with Git branch-based development and automated deployment to the server for individual feature releases.",
    ],
  },
  {
    role: "Backend Developer",
    company: "Self Learning",
    period: "Aug 2025 - Nov 2025",
    description: [
      "Developed scalable RESTful APIs using Node.js (Express) and MongoDB with JWT authentication and CRUD operations.",
      "Integrated OpenAI GPT APIs and AI tools to build chatbot and AI-powered content generation features.",
      "Built mini projects using async/await, middleware, MongoDB aggregation, and explored microservices architecture.",
    ],
  },
  {
    role: "Senior Software Developer",
    company: "Tender Software India Pvt Ltd",
    period: "Sept 2024 - July 2025",
    description: [
      "Developed scalable backend modules for VIVA and VEINS medical conference platforms using Laravel, PHP, and MySQL.",
      "Built RESTful APIs for registration, scheduling, workflow automation, and reporting functionalities.",
      "Designed optimized database schemas to efficiently manage complex conference data with improved performance.",
    ],
  },
  {
    role: "Senior Backend Developer",
    company: "Agrolen Technologies Pvt Ltd",
    period: "Apr 2023 - Feb 2024",
    description: [
      "Built backend modules for automated milk intake data ingestion ensuring data integrity and accuracy across the supply chain.",
      "Implemented secure JWT-based authentication and role-based access control for multi-tenant mobile and web applications.",
      "Developed dispatch tracking APIs for accurate real-time delivery quantity management across distribution points.",
    ],
  },
  {
    role: "Associate PHP Developer",
    company: "Sparkout Tech Solutions Pvt Ltd",
    period: "Dec 2021 - Apr 2023",
    description: [
      "Designed and developed a secure Estate Registry platform using Laravel, PHP, and MySQL with role-based access control.",
      "Built backend modules for estate information collection, validation, and structured data management.",
      "Implemented real-time communication features using Socket.IO for instant notifications and live status updates.",
      "Ensured platform security through authentication workflows, input validation, and data sanitization practices.",
    ],
  },
  {
    role: "Web Developer",
    company: "App Innovation Technologies Pvt Ltd",
    period: "Jun 2018 - Nov 2021",
    description: [
      "Handled both Laravel and WordPress projects for web application and CMS development.",
      "Developed secure backend modules using Laravel, PHP, and MySQL for customer onboarding and workflow management.",
      "Built RESTful APIs, authentication systems, and third-party integrations for scalable web applications.",
      "Developed custom WordPress plugins, frontend templates, and store management features for client platforms.",
      "Optimized website and application performance through database tuning, caching, lazy loading, and asset optimization.",
    ],
  },
];

export default function ExperienceSection() {
  return (
    <View style={styles.section}>
      <View style={styles.headerContainer}>
        <Text style={styles.sectionNumber}>04.</Text>
        <Text style={styles.sectionTitle}>Where I've Worked</Text>
        <View style={styles.line} />
      </View>

      <View style={styles.timeline}>
        {EXPERIENCE.map((job, index) => (
          <View key={index} style={styles.jobContainer}>
            <View style={styles.timelineMarker}>
              <View style={styles.dot} />
              {index !== EXPERIENCE.length - 1 && (
                <View style={styles.verticalLine} />
              )}
            </View>
            <View style={styles.jobContent}>
              <Text style={styles.roleTitle}>
                {job.role} <Text style={styles.company}>@ {job.company}</Text>
              </Text>
              <Text style={styles.period}>{job.period}</Text>
              <View style={styles.descriptionList}>
                {job.description.map((desc, i) => (
                  <View key={i} style={styles.bulletItem}>
                    <Text style={styles.bullet}>▹</Text>
                    <Text style={styles.descText}>{desc}</Text>
                  </View>
                ))}
              </View>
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
    maxWidth: 800,
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 40,
  },
  sectionNumber: {
    color: COLORS.accent1,
    fontSize: 24,
    fontWeight: "mono",
    marginRight: 10,
    fontFamily: "monospace",
  },
  sectionTitle: {
    color: COLORS.textDark,
    fontSize: 32,
    fontWeight: "bold",
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
    marginLeft: 20,
  },
  timeline: {
    paddingLeft: 10,
  },
  jobContainer: {
    flexDirection: "row",
    marginBottom: 40,
  },
  timelineMarker: {
    alignItems: "center",
    marginRight: 24,
  },
  dot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: COLORS.accent1,
    backgroundColor: "#0f172a",
    zIndex: 1,
  },
  verticalLine: {
    width: 2,
    flex: 1,
    backgroundColor: COLORS.border,
    marginTop: 8,
  },
  jobContent: {
    flex: 1,
    paddingTop: -4, // align with dot
  },
  roleTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.textDark,
    marginBottom: 4,
  },
  company: {
    color: COLORS.accent1,
  },
  period: {
    fontSize: 14,
    color: COLORS.textMutedDark,
    fontFamily: "monospace",
    marginBottom: 16,
  },
  descriptionList: {
    gap: 12,
  },
  bulletItem: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  bullet: {
    color: COLORS.accent1,
    marginRight: 12,
    fontSize: 16,
    marginTop: 2,
  },
  descText: {
    color: COLORS.textMutedDark,
    fontSize: 15,
    lineHeight: 24,
    flex: 1,
  },
});
