import { Document, Image, Link, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import React from 'react';
import { getFullTemplateConfig } from '../configs/templateConfigs';
import { mapResumeData } from '../../utils/data';
import { Font } from '@react-pdf/renderer';
import europassLogo from './images/europass-logo.png'; // Adjust path according to your project structure
import { logger } from 'src/utils/logger';

// Font.register({
//   family: 'Ubuntu',
//   fonts: [
//     {
//       src: 'https://fonts.gstatic.com/s/questrial/v13/QdVUSTchPBm7nuUeVf7EuStkm20oJA.ttf',
//     },
//     {
//       src: 'https://fonts.gstatic.com/s/questrial/v13/QdVUSTchPBm7nuUeVf7EuStkm20oJA.ttf',
//       fontWeight: 'bold',
//     },
//     {
//       src: 'https://fonts.gstatic.com/s/questrial/v13/QdVUSTchPBm7nuUeVf7EuStkm20oJA.ttf',
//       fontWeight: 'normal',
//       fontStyle: 'italic',
//     },
//   ],
// });

// Font.register({
//   family: 'Raleway',
//   fonts: [
//     {
//       src: 'https://fonts.gstatic.com/s/raleway/v22/1Ptug8zYS_SKggPNyC0ISg.ttf',
//     },
//     {
//       src: 'https://fonts.gstatic.com/s/raleway/v22/1Ptug8zYS_SKggPNyC0ISg.ttf',
//       fontWeight: 'bold',
//     },
//     {
//       src: 'https://fonts.gstatic.com/s/raleway/v22/1Ptug8zYS_SKggPNyC0ISg.ttf',
//       fontWeight: 'normal',
//       fontStyle: 'italic',
//     },
//   ],
// });

export default function EuroPassDownload({ data, design }) {
  const temp1Design = getFullTemplateConfig('temp1');
  const configFontSize = temp1Design?.responsibilities?.style?.fontSize;
  logger.log('designdesign:', temp1Design);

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
      padding: pageMargins,
      fontFamily: 'Helvetica',
      fontSize: 10,
      color: '#1D1D1B',
    },
    // Europass Header Styles
    header: {
      marginBottom: 20,
      borderBottom: '1 solid #97AAD1',
      paddingBottom: 10,
    },
    name: {
      fontSize: 24,
      color: '#2F5496',
      marginBottom: 15,
    },
    personalInfo: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 5,
    },
    infoGrid: {
      display: 'flex',
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: '20px',
    },
    infoItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 5,
    },
    infoLabel: {
      fontWeight: 'bold',
      marginRight: 5,
      color: '#2F5496',
    },
    // Section Styles
    section: {
      marginBottom: sectionSpacing,
    },
    sectionTitle: {
      fontSize: headingFontSize,
      color: '#2F5496',
      padding: '2px 0px',
      marginBottom: 10,
      fontWeight: 'bold',
      borderBottom: '1px solid #2F5496',
    },
    // Content Styles
    contentBlock: {
      marginBottom: 8,
      paddingLeft: 15,
    },
    itemTitle: {
      fontSize: subHeadingFontSize1,
      fontWeight: 'bold',
      color: '#2F5496',
    },
    itemSubtitle: {
      fontSize: subHeadingFontSize2,
      color: '#666666',
    },
    dateLocation: {
      fontSize: fontSize,
      color: '#666666',
      marginBottom: 3,
    },
    description: {
      fontSize: fontSize,
      marginTop: 3,
      color: '#333333',
    },
    bulletPoints: {
      marginLeft: 10,
    },
    bullet: {
      fontSize: fontSize,
      marginBottom: 2,
    },
    skillGrid: {
      display: 'flex',
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: '5px',
      padding: '5px 15px',
    },
    skillItem: {
      //   backgroundColor: '#F5F5F5',
      //   padding: '4px 8px',
      //   borderRadius: 4,
      fontSize: fontSize,
    },
    languageTable: {
      width: '100%',
      marginTop: 5,
    },
    tableHeader: {
      flexDirection: 'row',
      backgroundColor: '#F5F5F5',
      padding: 5,
    },
    tableRow: {
      flexDirection: 'row',
      borderBottom: '1 solid #EEEEEE',
      padding: 5,
    },
    tableCell: {
      flex: 1,
      textAlign: 'center',
      fontSize: fontSize,
    },
  });

  return (
    <Document>
      <Page style={pdfStyles.page} wrap>
        {/* Personal Information Header - Europass Style */}
        <View style={pdfStyles.header}>
          <Image
            src={europassLogo}
            style={{
              width: 'auto',
              height: 30,
              alignSelf: 'flex-end',
            }}
          />
          <Text style={pdfStyles.name}>
            {personalInformation?.firstName} {personalInformation?.lastName}
          </Text>
          <View style={pdfStyles.infoGrid}>
            {personalInformation?.dateOfBirth && (
              <View style={pdfStyles.infoItem}>
                <Text style={pdfStyles.infoLabel}>Date of birth:</Text>
                <Text>{personalInformation.dateOfBirth}</Text>
              </View>
            )}
            {personalInformation?.nationality && (
              <View style={pdfStyles.infoItem}>
                <Text style={pdfStyles.infoLabel}>Nationality:</Text>
                <Text>{personalInformation.nationality}</Text>
              </View>
            )}
            {personalInformation?.email && (
              <View style={pdfStyles.infoItem}>
                <Text style={pdfStyles.infoLabel}>Email:</Text>
                <Text>{personalInformation.email}</Text>
              </View>
            )}
            {personalInformation?.phone && (
              <View style={pdfStyles.infoItem}>
                <Text style={pdfStyles.infoLabel}>Phone:</Text>
                <Text>{personalInformation.phone}</Text>
              </View>
            )}
            {personalInformation?.address && (
              <View style={pdfStyles.infoItem}>
                <Text style={pdfStyles.infoLabel}>Address:</Text>
                <Text>{personalInformation.address}</Text>
              </View>
            )}
          </View>
        </View>

        {/* Summary Section */}
        {summary && (
          <View style={pdfStyles.section}>
            <Text style={pdfStyles.sectionTitle}>PROFESSIONAL SUMMARY</Text>
            <Text style={pdfStyles.description}>{summary}</Text>
          </View>
        )}

        {/* Work Experience Section */}
        {experience && experience.length > 0 && (
          <View style={pdfStyles.section}>
            <Text style={pdfStyles.sectionTitle}>WORK EXPERIENCE</Text>
            {experience.map((exp, index) => (
              <View key={index} style={pdfStyles.contentBlock}>
                <Text style={pdfStyles.dateLocation}>
                  {exp.startDate} - {exp.endDate} | {exp.location}
                </Text>
                <Text style={pdfStyles.itemTitle}>{exp.position}</Text>
                <Text style={pdfStyles.itemSubtitle}>{exp.company}</Text>
                <View style={pdfStyles.bulletPoints}>
                  {exp.responsibilities?.split('\n').map((duty, i) => (
                    <Text key={i} style={pdfStyles.bullet}>
                      • {duty}
                    </Text>
                  ))}
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Education Section */}
        {education && education.length > 0 && (
          <View style={pdfStyles.section}>
            <Text style={pdfStyles.sectionTitle}>EDUCATION AND TRAINING</Text>
            {education.map((edu, index) => {
              // Handle date range display
              const dateRange = [];
              if (edu.startDate && edu.startDate.trim()) {
                dateRange.push(edu.startDate);
              }
              if (edu.endDate && edu.endDate.trim()) {
                if (dateRange.length > 0) {
                  dateRange.push(' - ');
                }
                dateRange.push(edu.endDate);
              } else if (edu.graduationDate && edu.graduationDate.trim()) {
                if (dateRange.length === 0) {
                  dateRange.push(edu.graduationDate);
                }
              }
              
              const dateLocationText = [];
              if (dateRange.length > 0) {
                dateLocationText.push(dateRange.join(''));
              }
              if (edu.location && edu.location.trim()) {
                if (dateLocationText.length > 0) {
                  dateLocationText.push(' | ');
                }
                dateLocationText.push(edu.location);
              }
              
              return (
                <View key={index} style={pdfStyles.contentBlock}>
                  {dateLocationText.length > 0 && (
                    <Text style={pdfStyles.dateLocation}>
                      {dateLocationText.join('')}
                    </Text>
                  )}
                  <View
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 2,
                    }}
                  >
                    {(edu.degree || edu.major) && (
                      <Text style={pdfStyles.itemTitle}>
                        {edu.degree && edu.major ? `${edu.degree} in ${edu.major}` : (edu.degree || edu.major)}
                      </Text>
                    )}
                    {edu.institution && (
                      <Text style={pdfStyles.itemSubtitle}>{edu.institution}</Text>
                    )}
                    {edu.additionalDetails && (
                      <Text style={pdfStyles.description}>{edu.additionalDetails}</Text>
                    )}
                  </View>
                </View>
              );
            })}
          </View>
        )}

        {/* Skills Section */}
        {skills && skills.length > 0 && (
          <View style={pdfStyles.section}>
            <Text style={pdfStyles.sectionTitle}>SKILLS</Text>
            <View style={pdfStyles.skillGrid}>
              {skills.map((skill) =>
                skill.keywords.map((keyword, idx) => (
                  <React.Fragment key={keyword + idx}>
                    <Text style={pdfStyles.skillItem}>{keyword}</Text>
                    {idx < skill.keywords.length - 1 && (
                      <Text style={[pdfStyles.skillItem, { backgroundColor: 'transparent' }]}>
                        {' '}
                        |{' '}
                      </Text>
                    )}
                  </React.Fragment>
                ))
              )}
            </View>
          </View>
        )}

        {/* Projects Section */}
        {projects && projects.length > 0 && (
          <View style={pdfStyles.section}>
            <Text style={pdfStyles.sectionTitle}>PROJECTS</Text>
            {projects.map((project, index) => (
              <View key={index} style={pdfStyles.contentBlock}>
                <Text style={pdfStyles.itemTitle}>{project.title}</Text>
                <Text style={pdfStyles.description}>{project.description}</Text>
                {project.technologiesUsed && (
                  <Text style={[pdfStyles.description, { color: '#2F5496' }]}>
                    Technologies: {project.technologiesUsed.join(', ')}
                  </Text>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Certifications Section */}
        {certifications && certifications.length > 0 && (
          <View style={pdfStyles.section}>
            <Text style={pdfStyles.sectionTitle}>CERTIFICATIONS</Text>
            {certifications.map((cert, index) => (
              <View key={index} style={pdfStyles.contentBlock}>
                <Text style={pdfStyles.dateLocation}>{cert.date}</Text>
                <Text style={pdfStyles.itemTitle}>{cert.name}</Text>
                <Text style={pdfStyles.itemSubtitle}>{cert.authority}</Text>
                {cert.description && <Text style={pdfStyles.description}>{cert.description}</Text>}
              </View>
            ))}
          </View>
        )}

        {/* Languages Section */}
        {languages && languages.length > 0 && (
          <View style={pdfStyles.section}>
            <Text style={pdfStyles.sectionTitle}>LANGUAGE SKILLS</Text>
            <View style={pdfStyles.languageTable}>
              <View style={pdfStyles.tableHeader}>
                <Text style={pdfStyles.tableCell}>Language</Text>
                <Text style={pdfStyles.tableCell}>Level</Text>
              </View>
              {languages.map((lang, index) => (
                <View key={index} style={pdfStyles.tableRow}>
                  <Text style={pdfStyles.tableCell}>{lang.language}</Text>
                  <Text style={pdfStyles.tableCell}>{lang.proficiency}</Text>
                </View>
              ))}
            </View>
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
            <View style={pdfStyles.bulletPoints}>
              {extracurricularActivities.map((activity, idx) => (
                <Text key={idx} style={pdfStyles.bullet}>
                  • {activity}
                </Text>
              ))}
            </View>
          </View>
        )}

        {/* Social Works Section */}
        {socialWorks && socialWorks.length > 0 && (
          <View style={pdfStyles.section}>
            <Text style={pdfStyles.sectionTitle}>SOCIAL WORKS</Text>
            {socialWorks.map((work, idx) => (
              <View key={idx} style={pdfStyles.contentBlock}>
                <Text style={pdfStyles.dateLocation}>
                  {work.startDate} – {work.endDate}
                </Text>
                <View>
                  <Text style={pdfStyles.itemTitle}>{work.role}</Text>
                  <Text style={pdfStyles.itemSubtitle}>{work.organization}</Text>
                  {work.description && (
                    <Text style={pdfStyles.description}>{work.description}</Text>
                  )}
                </View>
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
