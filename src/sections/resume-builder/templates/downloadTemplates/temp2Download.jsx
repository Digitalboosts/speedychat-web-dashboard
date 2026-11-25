import { Document, Image, Link, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import React from 'react';
import { getFullTemplateConfig } from '../configs/templateConfigs';
import { mapResumeData } from '../../utils/data';
import { Font } from '@react-pdf/renderer';
import { logger } from 'src/utils/logger';

Font.register({
  family: 'Ubuntu',
  fonts: [
    {
      src: 'https://fonts.gstatic.com/s/questrial/v13/QdVUSTchPBm7nuUeVf7EuStkm20oJA.ttf',
    },
    {
      src: 'https://fonts.gstatic.com/s/questrial/v13/QdVUSTchPBm7nuUeVf7EuStkm20oJA.ttf',
      fontWeight: 'bold',
    },
    {
      src: 'https://fonts.gstatic.com/s/questrial/v13/QdVUSTchPBm7nuUeVf7EuStkm20oJA.ttf',
      fontWeight: 'normal',
      fontStyle: 'italic',
    },
  ],
});

Font.register({
  family: 'Raleway',
  fonts: [
    {
      src: 'https://fonts.gstatic.com/s/raleway/v22/1Ptug8zYS_SKggPNyC0ISg.ttf',
    },
    {
      src: 'https://fonts.gstatic.com/s/raleway/v22/1Ptug8zYS_SKggPNyC0ISg.ttf',
      fontWeight: 'bold',
    },
    {
      src: 'https://fonts.gstatic.com/s/raleway/v22/1Ptug8zYS_SKggPNyC0ISg.ttf',
      fontWeight: 'normal',
      fontStyle: 'italic',
    },
  ],
});

export default function Temp2Download({ data, design }) {
  const temp2Design = getFullTemplateConfig('temp2');
  const configFontSize = temp2Design?.responsibilities?.style?.fontSize;
  logger.log('designdesign:', temp2Design);

  const { designPanelConfig } = mapResumeData(data);
  logger.log('designPanelConfig:', designPanelConfig);

  // Extract design values with defaults from designPanelConfig or design prop
  const layout = design?.columnLayout || designPanelConfig?.columnLayout || 1;
  const primary =
    design?.color?.primary || design?.color || designPanelConfig?.color?.primary || '#5e7588';
  const secondary = design?.color?.secondary || designPanelConfig?.color?.secondary || '#5e7588';
  const panelFontSize = design?.fontSize || designPanelConfig?.fontSize;
  const fontStyle = design?.fontStyle || designPanelConfig?.fontStyle || 'Arial, sans-serif';

  const margin = design?.pageMargins || designPanelConfig?.pageMargins || 2;
  const spacing = design?.sectionSpacing || designPanelConfig?.sectionSpacing;

  logger.log('panelFontSize:', panelFontSize);

  // Calculate layout widths based on column layout
  let sidebarWidth = '30%';
  let mainWidth = '70%';

  if (layout === 2) {
    sidebarWidth = '35%';
    mainWidth = '65%';
  }
  if (layout === 3) {
    sidebarWidth = '25%';
    mainWidth = '75%';
  }
  if (layout === 4) {
    sidebarWidth = '40%';
    mainWidth = '60%';
  }

  // Section Spacing Configuration Based On design panel
  let sectionSpacing = '15px';
  if (spacing === 1) {
    sectionSpacing = '5px';
  }
  if (spacing === 2) {
    sectionSpacing = '10px';
  }
  if (spacing === 3) {
    sectionSpacing = '15px';
  }
  if (spacing === 4) {
    sectionSpacing = '20px';
  }
  if (spacing === 5) {
    sectionSpacing = '25px';
  }

  // Page Margins Configuration Based On design panel

  let pageMargins = '20px';
  if (margin === 1) {
    pageMargins = '15px';
  }
  if (margin === 2) {
    pageMargins = '20px';
  }
  if (margin === 3) {
    pageMargins = '25px';
  }
  if (margin === 4) {
    pageMargins = '30px';
  }
  if (margin === 5) {
    pageMargins = '35px';
  }
  // Fonts Configuration Based On design panel

  let headingFontSize = '15px';
  let subHeadingFontSize1 = '15px';
  let subHeadingFontSize2 = '14px';
  let fontSize = '6px';

  if (panelFontSize === 1) {
    headingFontSize = '10px';
    subHeadingFontSize1 = '9px';
    subHeadingFontSize2 = '8px';
    fontSize = '7px';
  }
  if (panelFontSize === 2) {
    headingFontSize = '11px';
    subHeadingFontSize1 = '10px';
    subHeadingFontSize2 = '9px';
    fontSize = '8px';
  }
  if (panelFontSize === 3) {
    headingFontSize = '12px';
    subHeadingFontSize1 = '11px';
    subHeadingFontSize2 = '10px';
    fontSize = '9px';
  }
  if (panelFontSize === 4) {
    headingFontSize = '13px';
    subHeadingFontSize1 = '12px';
    subHeadingFontSize2 = '11px';
    fontSize = '10px';
  }
  if (panelFontSize === 5) {
    headingFontSize = '14px';
    subHeadingFontSize1 = '13px';
    subHeadingFontSize2 = '12px';
    fontSize = '11px';
  }

  logger.log('datadata:', data);
  const {
    personalInformation,
    summary,
    experience,
    education,
    projects,
    skills,
    certifications,
    awards,
    languages,
    interests,
    workList,
    extracurricularActivities,
    socialWorks,
    references,
  } = data || {};

  const pdfStyles = StyleSheet.create({
    page: {
      flexDirection: 'column',
      padding: pageMargins,
      color: '#1e1e1e',
      width: '100%',
    },
    header: {
      fontSize: headingFontSize,
      fontWeight: 'bold',
      color: primary,
      marginBottom: 15,
    },
    name: {
      fontSize: 22,
      fontWeight: 'bold',
    },
    position: {
      fontSize: 12,
      marginBottom: 5,
    },
    contact: {
      fontSize: 10,
      color: '#555',
    },
    section: {
      marginBottom: 15,
    },
    sectionTitle: {
      fontSize: headingFontSize,
      fontWeight: 'bold',
      backgroundColor: primary,
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 50,
      marginBottom: 6,
    },
    subHeading1: {
      fontSize: subHeadingFontSize1,
      fontWeight: 'bold',
    },
    subHeading2: {
      fontSize: subHeadingFontSize2,
      color: primary,
      fontWeight: 'bold',
    },
    text: {
      color: '#1e1e1e',
      fontSize: fontSize,
      marginBottom: 3,
    },
    bullet: {
      fontSize: 9,
      marginLeft: 10,
    },
  });

  return (
    <Document>
      <Page style={pdfStyles.page} wrap>
        {/* HEADER */}
        {personalInformation && (
          <View style={pdfStyles.header}>
            <Text style={pdfStyles.name}>
              {personalInformation?.firstName} {personalInformation?.lastName}
            </Text>
            <Text style={pdfStyles.position}>{personalInformation?.position}</Text>
            {/* First line: phone and email */}
            <View style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: '10px' }}>
              {Object.entries(personalInformation).map(([key, value]) => {
                if (!value || key === 'firstName' || key === 'lastName' || key === 'position')
                  return null;
                // Only show phone and email in the first line
                if (
                  key.toLowerCase().includes('phone') ||
                  key.toLowerCase().includes('contact') ||
                  key.toLowerCase().includes('email')
                ) {
                  return (
                    <Text key={key} style={pdfStyles.contact}>
                      {value}
                    </Text>
                  );
                }
                return null;
              })}
            </View>
            {/* Second line: all links */}
            <View
              style={{
                display: 'flex',
                flexDirection: 'row',
                flexWrap: 'wrap',
                gap: '10px',
                marginTop: 2,
              }}
            >
              {Object.entries(personalInformation).map(([key, value]) => {
                if (!value || key === 'firstName' || key === 'lastName' || key === 'position')
                  return null;
                // Show only if value is a link
                const isLink =
                  typeof value === 'string' &&
                  (value.startsWith('http') ||
                    value.startsWith('mailto:') ||
                    value.startsWith('www.'));
                if (isLink) {
                  return (
                    <Link key={key} style={pdfStyles.contact} src={value}>
                      {key.charAt(0).toUpperCase() + key.slice(1)}
                    </Link>
                  );
                }
                return null;
              })}
            </View>
          </View>
        )}

        {/* SUMMARY */}
        {summary && (
          <View style={pdfStyles.section}>
            <Text style={pdfStyles.sectionTitle}>SUMMARY</Text>
            <Text style={pdfStyles.text}>{summary}</Text>
          </View>
        )}

        {/* SKILLS */}
        {skills && skills.length > 0 && (
          <View style={pdfStyles.section}>
            <Text style={pdfStyles.sectionTitle}>SKILLS</Text>
            <Text style={pdfStyles.text}>
              {skills.map((s) => s.keywords.join(', ')).join(' • ')}
            </Text>
          </View>
        )}

        {/* Interests Section */}
        {interests && interests.length > 0 && (
          <View style={pdfStyles.section}>
            <Text style={pdfStyles.sectionTitle}>INTERESTS</Text>
            <View style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: '4px' }}>
              {interests.map((interest, idx) => (
                <Text key={interest + idx} style={pdfStyles.text}>
                  {interest} {' • '}
                </Text>
              ))}
            </View>
          </View>
        )}

        {/* EXPERIENCE */}
        {experience && (
          <View style={pdfStyles.section}>
            <Text style={pdfStyles.sectionTitle}>PROFESSIONAL EXPERIENCE</Text>
            {experience.map((exp, i) => (
              <View key={i} style={{ marginBottom: 6 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={pdfStyles.subHeading1}>
                    {exp.position}, {exp.company}
                  </Text>
                  <Text style={pdfStyles.text}>
                    {exp.startDate} – {exp.endDate}
                  </Text>
                </View>
                <Text style={pdfStyles.subHeading2}>{exp.location}</Text>
                {exp.responsibilities?.split('\n').map((line, j) => (
                  <Text key={j} style={pdfStyles.bullet}>
                    • {line}
                  </Text>
                ))}
              </View>
            ))}
          </View>
        )}

        {/* EDUCATION */}
        {education && (
          <View style={pdfStyles.section}>
            <Text style={pdfStyles.sectionTitle}>EDUCATION</Text>
            {education.map((edu, i) => (
              <View key={i} style={{ marginBottom: 6 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={pdfStyles.subHeading1}>
                    {edu.degree}, {edu.institution}
                  </Text>
                  <Text style={pdfStyles.text}>{edu.graduationDate}</Text>
                </View>
                <Text style={pdfStyles.subHeading2}>{edu.location}</Text>
                {edu.additionalDetails && (
                  <Text style={pdfStyles.text}>{edu.additionalDetails}</Text>
                )}
              </View>
            ))}
          </View>
        )}

        {/* LANGUAGE */}
        {languages && (
          <View style={pdfStyles.section}>
            <Text style={pdfStyles.sectionTitle}>LANGUAGE</Text>
            {languages && <Text style={pdfStyles.text}>Languages: {languages.join(', ')}</Text>}
          </View>
        )}

        {/* PROJECTS */}
        {projects && projects.length > 0 && (
          <View style={pdfStyles.section}>
            <Text style={pdfStyles.sectionTitle}>PROJECTS</Text>
            {projects.map((project, idx) => (
              <View key={idx} style={{ marginBottom: 8 }}>
                <Text style={pdfStyles.subHeading2}>{project.title}</Text>
                <Text style={pdfStyles.text}>{project.description}</Text>
                {project.technologiesUsed?.length > 0 && (
                  <Text style={pdfStyles.text}>{project.technologiesUsed.join(', ')}</Text>
                )}
                {project.url && <Text style={pdfStyles.text}>{project.url}</Text>}
              </View>
            ))}
          </View>
        )}

        {/* Certifications Section */}
        {certifications && certifications.length > 0 && (
          <View style={pdfStyles.section}>
            <Text style={pdfStyles.sectionTitle}>CERTIFICATIONS</Text>
            {certifications.map((cert, idx) => (
              <View key={idx} style={{ marginBottom: 8 }}>
                <Text style={pdfStyles.subHeading1}>{cert.name}</Text>
                {cert.authority && <Text style={pdfStyles.subHeading2}>{cert.authority}</Text>}
                {cert.date && <Text style={pdfStyles.text}>{cert.date}</Text>}
                {cert.description && cert.description.trim() !== '' && (
                  <Text style={pdfStyles.text}>{cert.description}</Text>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Awards Section */}
        {awards && awards.length > 0 && (
          <View style={pdfStyles.section}>
            <Text style={pdfStyles.sectionTitle}>AWARDS</Text>
            {awards.map((award, idx) => (
              <View key={idx} style={{ marginBottom: 8 }}>
                <Text style={pdfStyles.subHeading1}>{award.title}</Text>
                {award.awarder && <Text style={pdfStyles.text}>Awarder: {award.awarder}</Text>}
                {award.date && <Text style={pdfStyles.text}>Date: {award.date}</Text>}
                {award.summary && award.summary.trim() !== '' && (
                  <Text style={pdfStyles.text}>{award.summary}</Text>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Extracurricular Activities Section */}
        {extracurricularActivities && extracurricularActivities.length > 0 && (
          <View style={pdfStyles.section}>
            <Text style={pdfStyles.sectionTitle}>EXTRACURRICULAR ACTIVITIES</Text>
            {extracurricularActivities.map((activity, idx) => (
              <Text key={idx} style={pdfStyles.text}>
                • {activity}
              </Text>
            ))}
          </View>
        )}

        {/* Social Works Section */}
        {socialWorks && socialWorks.length > 0 && (
          <View style={pdfStyles.section}>
            <Text style={pdfStyles.sectionTitle}>SOCIAL WORKS</Text>
            {socialWorks.map((work, idx) => (
              <View key={idx} style={{ marginBottom: 6 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={pdfStyles.subHeading1}>{work.role}</Text>
                  <Text style={pdfStyles.text}>
                    {work.startDate} – {work.endDate}
                  </Text>
                </View>
                <Text style={pdfStyles.subHeading2}>{work.organization}</Text>
                {work.description && <Text style={pdfStyles.text}>{work.description}</Text>}
              </View>
            ))}
          </View>
        )}

        {/* References Section */}
        {references && references.length > 0 && (
          <View style={pdfStyles.section}>
            <Text style={pdfStyles.sectionTitle}>REFERENCES</Text>
            {references.map((ref, idx) => (
              <View key={idx} style={{ marginBottom: 8 }}>
                <Text style={pdfStyles.subHeading1}>{ref.name}</Text>
                {ref.position && <Text style={pdfStyles.text}>Position: {ref.position}</Text>}
                {ref.company && <Text style={pdfStyles.text}>Company: {ref.company}</Text>}
                {ref.contact && <Text style={pdfStyles.text}>Contact: {ref.contact}</Text>}
              </View>
            ))}
          </View>
        )}
      </Page>
    </Document>
  );
}
