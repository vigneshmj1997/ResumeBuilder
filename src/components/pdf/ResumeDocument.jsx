// src/ResumeDocument.jsx
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

// Define styles (similar to CSS, but uses camelCase and specific PDF units)
const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#ffffff',
    fontFamily: 'Helvetica',
    fontSize: 12,
  },
  header: {
    backgroundColor: '#2c3e50',
    color: 'white',
    padding: 30,
    marginBottom: 0,
  },
  name: {
    fontSize: 28,
    marginBottom: 10,
    fontWeight: 'bold',
  },
  contactRow: {
    flexDirection: 'row',
    gap: 20,
    fontSize: 10,
  },
  body: {
    flexDirection: 'row',
    flex: 1,
  },
  mainColumn: {
    flex: 2,
    padding: 30,
  },
  sideColumn: {
    flex: 1,
    backgroundColor: '#f4f6f8',
    padding: 30,
  },
  sectionTitle: {
    fontSize: 14,
    color: '#2c3e50',
    textTransform: 'uppercase',
    marginBottom: 10,
    paddingBottom: 5,
    borderBottomWidth: 2,
    borderBottomColor: '#2980b9',
    fontWeight: 'bold',
  },
  textBlock: {
    fontSize: 10,
    valuesHeight: 1.5,
    color: '#444',
    marginBottom: 10,
  },
  bulletPoint: {
    fontSize: 10,
    valuesHeight: 1.5,
    color: '#444',
    marginLeft: 10,
    marginBottom: 2,
  },
  skillsWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  skillBadge: {
    backgroundColor: '#dfe6e9',
    color: '#2d3436',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
    fontSize: 9,
    marginBottom: 5,
  }
});

// Helper to parse text into valuess and bullet points for the PDF
const parseText = (text) => {
  console.log(text)
  return text.map((values, index) => {
    console.log("values", values);

    return Object.entries(values).map(([key, value]) => {
      return (
        <Text key={key} style={styles.textBlock}>
          {value}
        </Text>
      );
    });


  });
};

export default function ResumeDocument({ data }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.name}>{data.name}</Text>
          <View style={styles.contactRow}>
            <Text>✉ {data.email}</Text>
            <Text>☎ {data.phone}</Text>
          </View>
        </View>

        {/* Body */}
        <View style={styles.body}>
          {/* Main Column */}
          <View style={styles.mainColumn}>
            <View style={{ marginBottom: 20 }}>
              <Text style={styles.sectionTitle}>Professional Summary</Text>
              <Text style={styles.textBlock}>{data.summary}</Text>
            </View>

            <View style={{ marginBottom: 20 }}>
              <Text style={styles.sectionTitle}>Experience</Text>
              {parseText(data.experience)}
            </View>

            <View>
              <Text style={styles.sectionTitle}>Education</Text>
              {parseText(data.education)}
            </View>
          </View>

          {/* Sidebar Column */}
          <View style={styles.sideColumn}>
            <Text style={styles.sectionTitle}>Skills</Text>
            <View style={styles.skillsWrapper}>
              {data.skills.map((skill, index) => (
                <Text key={index} style={styles.skillBadge}>{skill.trim()}</Text>
              ))}
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
}