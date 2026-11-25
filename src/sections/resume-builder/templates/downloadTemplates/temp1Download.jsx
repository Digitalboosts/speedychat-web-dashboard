import { Document, Image, Link, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import React from 'react';
import { getFullTemplateConfig } from '../configs/templateConfigs';
import { mapResumeData } from '../../utils/data';
import { Font } from '@react-pdf/renderer';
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

export default function temp1Download({ data, design }) {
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

  let pageMargins = '15px';
  if (margin === 1) {
    pageMargins = '10px';
  }
  if (margin === 2) {
    pageMargins = '15px';
  }
  if (margin === 3) {
    pageMargins = '20px';
  }
  if (margin === 4) {
    pageMargins = '25px';
  }
  if (margin === 5) {
    pageMargins = '30px';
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
    image,
  } = data || {};

  const pdfStyles = StyleSheet.create({
    page: {
      flexDirection: 'row',
      height: '1330px',
      width: '940px',
    },
    sidebar: {
      width: sidebarWidth,
      backgroundColor: secondary,
      color: '#fff',
      padding: pageMargins,
      flexDirection: 'column',
      alignItems: 'center',
    },
    main: {
      backgroundColor: '#fff',
      width: mainWidth,
      padding: pageMargins,
      flexDirection: 'column',
      color: '#1e1e1e',
    },
    name: {
      fontSize: panelFontSize + 8,
      fontWeight: 'bold',
      color: '#fff',
      marginBottom: 8,
    },
    section: {
      marginBottom: sectionSpacing,
    },
    heading: {
      fontSize: headingFontSize,
      fontWeight: 'bold',
      color: primary,
      paddingBottom: 4,
      borderBottom: `1px solid ${secondary}`,
      width: '100%',
    },
    sidebarHeading: {
      fontSize: headingFontSize,
      fontWeight: 'bold',
      color: primary,
      paddingBottom: 4,
      borderBottom: `1px solid ${primary}`,
      width: '100%',
    },
    subHeading1: {
      fontSize: subHeadingFontSize1,
      fontWeight: 'bold',
      marginTop: '5px',
    },
    subHeading2: {
      fontSize: subHeadingFontSize2,
      color: primary,
      marginTop: '3px',
      fontWeight: 'bold',
    },
    text: {
      color: '#1e1e1e',
      fontSize: fontSize,
      marginTop: '3px',
    },

    sidebarSection: {
      width: '100%',
      marginBottom: sectionSpacing,
    },
    sidebarText: {
      color: '#fff',
      fontSize: fontSize,
      marginTop: '4px',
    },
    name: {
      color: '#fff',
      fontSize: '22px',
      fontWeight: 'bold',
    },
    email: {
      color: '#fff',
      fontSize: fontSize,
    },
    phone: {
      color: '#fff',
      fontSize: fontSize,
    },
    address: {
      color: '#fff',
      fontSize: fontSize,
    },
    linkedin: {
      color: '#fff',
      fontSize: fontSize,
    },
    GitHub: {
      color: '#fff',
      fontSize: fontSize,
    },
    Portfolio: {
      color: '#fff',
      fontSize: fontSize,
    },
  });

  logger.log('imageUrl:', image);

  return (
    <Document>
      <Page style={pdfStyles.page} wrap>
        {/* ------------------------------- SIDEBAR --------------------------------- */}
        <View style={pdfStyles.sidebar}>
          {/* Candidate Image */}
          <View
            style={{
              width: 125,
              height: 125,
              borderRadius: 100,
              overflow: 'hidden',
              marginBottom: 16,
              alignSelf: 'center',
              backgroundColor: primary,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {image ? (
              <Image
                src={image}
                style={{
                  width: 125,
                  height: 125,
                  borderRadius: 100,
                  objectFit: 'cover',
                }}
              />
            ) : (
              <Text
                style={{
                  fontSize: 65,
                  color: secondary,
                  fontWeight: 'bold',
                  textAlign: 'center',
                }}
              >
                {((personalInformation?.firstName?.charAt(0) || '') + (personalInformation?.lastName?.charAt(0) || '')).toUpperCase() || ''}
              </Text>
            )}
          </View>

          {/* Personal Info */}
          {personalInformation && (
            <View style={pdfStyles.sidebarSection}>
              {/* Personal Info Section */}
              <Text style={pdfStyles.name}>
                {personalInformation?.firstName || ''} {personalInformation?.lastName || ''}
              </Text>
              <Text style={[pdfStyles.heading, { color: primary }]}>
                {personalInformation?.position}
              </Text>
              <View style={pdfStyles.sidebarText}>
                {Object.entries(personalInformation).map(([key, value]) => {
                  if (!value || key === 'firstName' || key === 'lastName' || key === 'position')
                    return null;
                  // Check if value contains a link (http, https, mailto, www)
                  const isLink =
                    typeof value === 'string' &&
                    (value.startsWith('http') ||
                      value.startsWith('mailto:') ||
                      value.startsWith('www.'));
                  return isLink ? (
                    <Link key={key} style={pdfStyles.sidebarText} src={value}>
                      {key.charAt(0).toUpperCase() + key.slice(1)}
                    </Link>
                  ) : (
                    <Text key={key} style={pdfStyles.sidebarText}>
                      {value}
                    </Text>
                  );
                })}
              </View>
            </View>
          )}

          {/* Skills Section */}
          {skills && skills.length > 0 && (
            <View style={pdfStyles.sidebarSection}>
              <Text style={pdfStyles.sidebarHeading}>SKILLS</Text>
              <View
                style={{
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                  gap: 5,
                  marginTop: 8,
                  width: '100%',
                }}
              >
                {skills.map((skill) =>
                  skill.keywords.map((keyword, idx) => (
                    <Text key={keyword + idx} style={pdfStyles.sidebarText}>
                      {keyword}
                    </Text>
                  ))
                )}
              </View>
            </View>
          )}

          {/* Interests Section */}
          {interests && interests.length > 0 && (
            <View style={pdfStyles.sidebarSection}>
              <Text style={pdfStyles.sidebarHeading}>INTERESTS</Text>
              <View
                style={{
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                  gap: 5,
                  marginTop: 8,
                  width: '100%',
                }}
              >
                {interests.map((interest, idx) => (
                  <Text key={interest + idx} style={pdfStyles.sidebarText}>
                    {interest}
                  </Text>
                ))}
              </View>
            </View>
          )}

          {/* Languages Section */}
          {languages && languages.length > 0 && (
            <View style={pdfStyles.sidebarSection}>
              <Text style={pdfStyles.sidebarHeading}>LANGUAGES</Text>
              <View
                style={{
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                  gap: 5,
                  marginTop: 8,
                  width: '100%',
                }}
              >
                {languages.map((lang, idx) => (
                  <Text key={lang + idx} style={pdfStyles.sidebarText}>
                    {lang.language}
                  </Text>
                ))}
              </View>
            </View>
          )}
        </View>

        {/* -------------------------------- MAIN CONTENT --------------------------- */}
        {/* Main content */}
        <View style={pdfStyles.main}>
          {summary && (
            <View style={pdfStyles.section}>
              <Text style={pdfStyles.heading}>SUMMARY</Text>
              <Text style={pdfStyles.text}>{summary}</Text>
            </View>
          )}
          {/* Experience Section */}
          {experience && experience.length > 0 && (
            <View style={pdfStyles.section}>
              <Text style={pdfStyles.heading}>EXPERIENCE</Text>
              {experience.map((exp, idx) => (
                <View key={idx} style={{ marginBottom: 8 }}>
                  <View
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      width: '100%',
                    }}
                  >
                    <Text style={pdfStyles.subHeading1}>{exp.position}</Text>
                    <Text style={pdfStyles.text}>
                      {' '}
                      {exp.startDate} to {exp.endDate}{' '}
                    </Text>
                  </View>
                  <Text style={pdfStyles.subHeading2}>{exp.company}</Text>
                  <Text style={pdfStyles.text}>{exp.location}</Text>
                  {exp.responsibilities && (
                    <Text style={pdfStyles.text}>
                      {exp.responsibilities.split('\n').map((line, i) => (
                        <Text key={i}>
                          {line}
                          {'\n'}
                        </Text>
                      ))}
                    </Text>
                  )}
                  {exp.achievements && exp.achievements.trim() !== '' && (
                    <Text style={pdfStyles.text}>Achievements: {exp.achievements}</Text>
                  )}
                </View>
              ))}
            </View>
          )}
          {/* Education Section */}
          {education && education.length > 0 && (
            <View style={pdfStyles.section}>
              <Text style={pdfStyles.heading}>EDUCATION</Text>
              {education.map((edu, idx) => (
                <View key={idx} style={{ marginBottom: 8 }}>
                  <View
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      width: '100%',
                    }}
                  >
                    <Text style={pdfStyles.subHeading1}>
                      {edu.degree} in {edu.major}
                    </Text>
                    <Text style={pdfStyles.text}> {edu.graduationDate} </Text>
                  </View>
                  <Text style={pdfStyles.subHeading2}>{edu.institution}</Text>
                  <Text style={pdfStyles.text}> {edu.location} </Text>{' '}
                  {edu.additionalDetails && edu.additionalDetails.trim() !== '' && (
                    <Text style={pdfStyles.text}>{edu.additionalDetails}</Text>
                  )}
                </View>
              ))}
            </View>
          )}
          {/* Projects Section */}
          {projects && projects.length > 0 && (
            <View style={pdfStyles.section}>
              <Text style={pdfStyles.heading}>PROJECTS</Text>
              {projects.map((project, idx) => (
                <View key={idx} style={{ marginBottom: 8 }}>
                  <Text style={pdfStyles.subHeading2}>{project.title}</Text>
                  <Text style={pdfStyles.text}>{project.description}</Text>
                  {project.technologiesUsed && project.technologiesUsed.length > 0 && (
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
              <Text style={pdfStyles.heading}>CERTIFICATIONS</Text>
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
              <Text style={pdfStyles.heading}>AWARDS</Text>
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
              <Text style={pdfStyles.heading}>EXTRACURRICULAR ACTIVITIES</Text>
              <View
                style={{
                  flexDirection: 'column',
                  marginTop: 8,
                  width: '100%',
                }}
              >
                {extracurricularActivities.map((activity, idx) => (
                  <Text
                    key={activity + idx}
                    style={{
                      color: '#1e1e1e',
                      fontSize: fontSize,
                      marginBottom: 8,
                    }}
                  >
                    • {activity}
                  </Text>
                ))}
              </View>
            </View>
          )}

          {/* Social Works Section */}
          {socialWorks && socialWorks.length > 0 && (
            <View style={pdfStyles.section}>
              <Text style={pdfStyles.heading}>SOCIAL WORKS</Text>
              {socialWorks.map((work, idx) => (
                <View key={idx} style={{ marginBottom: 8 }}>
                  <View
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      width: '100%',
                    }}
                  >
                    <Text style={pdfStyles.subHeading1}>{work.role}</Text>
                    <Text style={pdfStyles.text}>
                      {work.startDate} to {work.endDate}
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
              <Text style={pdfStyles.heading}>REFERENCES</Text>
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
        </View>
      </Page>
    </Document>
  );
}
