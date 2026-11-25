import React, { useRef } from 'react';
import { mapResumeData } from '../utils/data';
import Summary from './sections/summary';
import Skills from './sections/skills';
import Experience from './sections/experience';
import Education from './sections/education';
import Interests from './sections/interests';
import Projects from './sections/projects';
import Awards from './sections/awards';
import References from './sections/references';
import Languages from './sections/languages';
import ExtracurricularActivities from './sections/extracurricularActivities';
import SocialWorks from './sections/socialWorks';
import { resumeTemplateStyles } from '../utils/resumeTemplateStyles';
import { useResumeData } from '../context/ResumeContext';
import PersonalInformation from './sections/personalInformation';
import ImageSection from './sections/image';
import Certifications from './sections/certifications';
import { getSectionWrapperStyle } from '../utils/sectionWrapperStyle';
import SectionWrapper from '../components/SectionWrapper';
import { width } from '@mui/system';
import { getTemplateConfig } from './configs/templateConfigs';
const API_KEY = import.meta.env.VITE_API_BASE_URL;

function Temp2({ design, resumeSettings = {}, data }) {
  const { resumeData, selectedSection, setSelectedSection, updateField } = useResumeData();
  const summaryRef = useRef(null);
  const personalInformationRef = useRef(null);
  const skillsRef = useRef(null);
  const {
    image,
    personalInformation,
    summaryText,
    educationList,
    experienceList,
    skillsList,
    projectsList,
    certificationsList,
    languages,
    extracurricularActivities,
    socialWorks,
    interestsList,
    awardsList,
    workList,
    referencesList,
    customSection,
    sectionNames,
    designPanelConfig,
    originalData,
  } = mapResumeData(resumeData);

  const tempStyle = resumeTemplateStyles.temp2;
  const personalInfoConfig = getTemplateConfig('temp2', 'personalInformation');

  // Extract design values with defaults from designPanelConfig or design prop
  // Extract design values with defaults from designPanelConfig or design prop
  const layout = design?.columnLayout || designPanelConfig?.columnLayout || 1;
  const primary =
    design?.color?.primary || design?.color || designPanelConfig?.color?.primary || '#70bfffff';
  const secondary = design?.color?.secondary || designPanelConfig?.color?.secondary || '#23395d';
  const baseFontSize = 12 + ((design?.fontSize || designPanelConfig?.fontSize || 3) - 3) * 2;
  const sectionSpacing =
    8 + ((design?.sectionSpacing || designPanelConfig?.sectionSpacing || 3) - 1) * 12;
  const pageMargins = design?.pageMargins || designPanelConfig?.pageMargins || 2;
  const fontStyle = design?.fontStyle || designPanelConfig?.fontStyle || 'Arial, sans-serif';
  const personalInfoStyle = {
    ...personalInfoConfig?.style,
    ...(sectionSpacing ? { spacing: sectionSpacing } : {}),
    ...(design?.personalInformationStyle || {}),
  };

  // Calculate layout widths based on column layout
  let mainWidth = '100%';

  const sectionStyle = (key) => getSectionWrapperStyle(key, selectedSection, sectionSpacing);
  const awardsRef = useRef(null);
  const educationRef = useRef(null);
  const projectsRef = useRef(null);
  const languagesRef = useRef(null);
  const socialWorksRef = useRef(null);
  const interestsRef = useRef(null);
  const experienceRef = useRef(null);

  const handleSelect = (key, e) => {
    e.stopPropagation();
    setSelectedSection && setSelectedSection(key);
  };

  const handleDeselectAll = () => setSelectedSection && setSelectedSection(null);

  return (
    <div
      onClick={handleDeselectAll}
      style={{
        display: 'flex',
        fontFamily: fontStyle || 'Arial, sans-serif',
        fontSize: baseFontSize,
        background: '#fff',
        overflow: 'hidden',
        width: 940,
        minHeight: 1330,
        position: 'relative',
        // border: "1px solid red"
      }}
    >
      <div
        style={{
          width: mainWidth,
          padding: `${16 + (pageMargins || 2) * 6}px ${32 + (pageMargins || 2) * 8}px`,
          background: '#fff',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Personal Information and Image side by side */}
        {
          (personalInformation || image) && (
            <div style={{ display: 'flex', alignItems: 'flex-start' }}>
              {personalInformation && (
                <SectionWrapper
                  sectionKey="personalInformation"
                  spacing={sectionSpacing}
                  childRef={personalInformationRef}
                  toolbar={{
                    add: (e) => {
                      e.stopPropagation();
                      const comp = personalInformationRef.current;
                      comp && comp.addEntry && comp.addEntry();
                    },
                    delete: (e) => {
                      e.stopPropagation();
                      const comp = personalInformationRef.current;
                      comp && comp.deleteEntry && comp.deleteEntry();
                    },
                    moveUp: (e) => {
                      e.stopPropagation();
                      const comp = personalInformationRef.current;
                      comp && comp.moveUp && comp.moveUp();
                    },
                    moveDown: (e) => {
                      e.stopPropagation();
                      const comp = personalInformationRef.current;
                      comp && comp.moveDown && comp.moveDown();
                    },
                    settingsOptions: [
                      { key: 'showFirstName', label: 'First Name' },
                      { key: 'showLastName', label: 'Last Name' },
                      { key: 'showPosition', label: 'Position' }, // <-- Add this line
                      { key: 'showEmail', label: 'Email' },
                      { key: 'showPhone', label: 'Phone' },
                      { key: 'showAddress', label: 'Address' },
                      { key: 'showLinkedin', label: 'LinkedIn' },
                      { key: 'showGitHub', label: 'GitHub' },
                      { key: 'showPortfolio', label: 'Portfolio' },
                    ],
                    onSettingsChange: (nextSettings) => {
                      updateField('personalInformationSectionSettings', nextSettings);
                    },
                  }}
                >
                  <PersonalInformation
                    templateId="temp2"
                    ref={personalInformationRef}
                    personalInformation={personalInformation}
                    sectionNames={sectionNames}
                    originalData={originalData}
                    sectionStyle={{
                      layout: 'header',
                      subtitleFontSize: 18,
                      subtitleFontWeight: 500,
                      infoFontSize: 14,
                      infoColor: '#444',
                      backgroundColor: '#fff',
                      color: '#222',
                      spacing: sectionSpacing,
                      headingVisible: false,
                      nameFontSize: 32,
                      nameFontWeight: 700,
                      nameColor: primary,
                      minWidth: '100%',
                    }}
                  />
                </SectionWrapper>
              )}
              {/* {image && (
                <div style={{ marginLeft: 32, display: 'flex', alignItems: 'center' }}>
                  <ImageSection imageUrl={image} sectionStyle={{}} />
                </div>
              )} */}
            </div>
          )
        }

        {/* Summary Section - Functionality from SectionWrapper, design from attached image */}
        {summaryText !== null && (
          <Summary
            templateId="temp2"
            ref={summaryRef}
            summaryText={summaryText}
            sectionNames={sectionNames}
            originalData={originalData}
            sectionStyle={{
              ...tempStyle.summarySection,
              primaryColor: primary,
              secondaryColor: secondary,
              fontSize: baseFontSize,
              spacing: sectionSpacing,
            }}
          />
        )}

        {/* Skills Section - Only show if skills exist */}
        {
          skillsList && (
            <SectionWrapper
              sectionKey="skills"
              spacing={sectionSpacing}
              childRef={skillsRef}
              toolbar={{
                add: (e) => { e.stopPropagation(); const comp = skillsRef.current; comp && comp.addEntry && comp.addEntry(); },
                delete: (e) => { e.stopPropagation(); const comp = skillsRef.current; comp && comp.deleteEntry && comp.deleteEntry(); },
                moveUp: (e) => { e.stopPropagation(); const comp = skillsRef.current; comp && comp.moveUp && comp.moveUp(); },
                moveDown: (e) => { e.stopPropagation(); const comp = skillsRef.current; comp && comp.moveDown && comp.moveDown(); }
              }}
            >
              <Skills
                ref={skillsRef}
                skillsList={skillsList}
                sectionNames={sectionNames}
                originalData={originalData}
                templateId="temp2"
                sectionStyle={{
                  // Custom style for pill header and multi-column plain text
                  pillHeader: true,
                  pillHeaderBg: '#e0e0e0',
                  pillHeaderColor: '#444',
                  pillHeaderFontStyle: 'italic',
                  pillHeaderFontWeight: 700,
                  pillHeaderBorderRadius: 20,
                  pillHeaderPadding: '6px 24px',
                  pillHeaderMarginBottom: 12,
                  fontSize: baseFontSize,
                  fontFamily: fontStyle,
                  columns: 3,
                  color: '#222',
                  spacing: sectionSpacing,
                  backgroundColor: 'transparent',
                  // fallback for other props
                  primaryColor: primary,
                  secondaryColor: secondary,
                  fontSize: baseFontSize,
                  spacing: sectionSpacing,
                }}
                pillHeader={true}
              />
            </SectionWrapper>
          )
        }

        {/* Experience Section - Only show if experience exists */}
        {
          experienceList && (
            <Experience
              templateId="temp2"
              ref={experienceRef}
              experienceList={experienceList}
              sectionNames={sectionNames}
              originalData={originalData}
              sectionStyle={{
                primaryColor: primary,
                secondaryColor: secondary,
                fontSize: baseFontSize,
                spacing: sectionSpacing,
                underline: true,
                // headingFontSize: 22,
              }}
            />
          )
        }

        {/* Interests Section - Only show if interests exist */}
        {
          interestsList && (
            <SectionWrapper
              sectionKey="interests"
              spacing={sectionSpacing}
              childRef={interestsRef}  // <-- Add this ref
              toolbar={{
                add: (e) => {  // <-- Define the add function
                  e.stopPropagation();
                  const comp = interestsRef.current;
                  comp && comp.addEntry && comp.addEntry();
                },
                delete: (e) => {  // <-- Define the delete function
                  e.stopPropagation();
                  const comp = interestsRef.current;
                  comp && comp.deleteEntry && comp.deleteEntry();
                },
                moveUp: (e) => {  // <-- Define the moveUp function
                  e.stopPropagation();
                  const comp = interestsRef.current;
                  comp && comp.moveUp && comp.moveUp();
                },
                moveDown: (e) => {  // <-- Define the moveDown function
                  e.stopPropagation();
                  const comp = interestsRef.current;
                  comp && comp.moveDown && comp.moveDown();
                }
              }}
            >
              <Interests
                templateId="temp2"
                interestsList={interestsList}
                sectionNames={sectionNames}
                originalData={originalData}
                sectionStyle={{
                  color: '#222', // Interest items text color (black)
                  headingColor: primary, // Heading text color
                  underline: true,
                  underlineColor: secondary, // Underline color
                  primaryColor: primary,     // fallback for heading
                  secondaryColor: secondary, // fallback for underline
                  fontSize: baseFontSize,
                  spacing: sectionSpacing,
                  // headingFontSize: 22,
                }}
              />
            </SectionWrapper>
          )
        }

        {/* Languages Section - Only show if languages exist */}
        {
          languages && (
            <SectionWrapper
              sectionKey="languages"
              onClick={(e) => handleSelect('languages', e)}
              childRef={languagesRef}
              toolbar={{
                add: (e) => { e.stopPropagation(); const comp = languagesRef.current; comp && comp.addEntry && comp.addEntry(); },
                delete: (e) => { e.stopPropagation(); const comp = languagesRef.current; comp && comp.deleteEntry && comp.deleteEntry(); },
                moveUp: (e) => { e.stopPropagation(); const comp = languagesRef.current; comp && comp.moveUp && comp.moveUp(); },
                moveDown: (e) => { e.stopPropagation(); const comp = languagesRef.current; comp && comp.moveDown && comp.moveDown(); }
              }}
            >
              <Languages
                templateId="temp2"
                ref={languagesRef}
                languages={languages}
                sectionNames={sectionNames}
                originalData={originalData}
                sectionStyle={{
                  // backgroundColor: secondary,
                  color: 'black',
                  primaryColor: primary,
                  secondaryColor: secondary,
                  fontSize: baseFontSize,
                  spacing: sectionSpacing,
                }}
              />
            </SectionWrapper>
          )
        }

        {/* Education Section - Only show if education exists */}
        {
          educationList && (
            <Education
              ref={educationRef}
              educationList={educationList}
              templateId="temp2"
              sectionNames={sectionNames}
              originalData={originalData}
              sectionStyle={{
                primaryColor: primary,
                secondaryColor: secondary,
                fontSize: baseFontSize,
                spacing: sectionSpacing,
              }}
            />
          )
        }

        {/* Projects Section - Only show if projects exist */}
        {
          projectsList && (
            <Projects
              ref={projectsRef}
              projectsList={projectsList}
              templateId="temp2"
              sectionNames={sectionNames}
              originalData={originalData}
              sectionStyle={{
                primaryColor: primary,
                secondaryColor: secondary,
                fontSize: baseFontSize,
                spacing: sectionSpacing,
              }}
            />
          )
        }

        {/* Certifications Section - Only show if certifications exist */}
        {
          certificationsList && (
            <SectionWrapper
              sectionKey="certifications"
              spacing={sectionSpacing}
              childRef={null}
              toolbar={{
                add: (e) => { e.stopPropagation(); },
                delete: (e) => { e.stopPropagation(); },
                moveUp: (e) => { e.stopPropagation(); },
                moveDown: (e) => { e.stopPropagation(); },
                settingsOptions: [
                  { key: 'showName', label: 'Name' },
                  { key: 'showAuthority', label: 'Authority' },
                  { key: 'showDate', label: 'Date' },
                  { key: 'showDescription', label: 'Description' },
                ],
                onSettingsChange: (nextSettings) => { },
              }}
            >
              <Certifications
                projectsList={certificationsList}
                templateId="temp2"
                sectionNames={sectionNames}
                originalData={originalData}
                sectionStyle={{
                  primaryColor: primary,
                  secondaryColor: secondary,
                  fontSize: baseFontSize,
                  spacing: sectionSpacing,
                }}
              />
            </SectionWrapper>
          )
        }

        {/* Awards Section - Only show if awards exist */}
        {
          awardsList !== null && (

              <Awards
                templateId="temp2"
                awardsList={awardsList}
                sectionNames={sectionNames}
                originalData={originalData}
                sectionStyle={{
                  primaryColor: primary,
                  secondaryColor: secondary,
                  fontSize: baseFontSize,
                  spacing: sectionSpacing,
                }}
              />
          )
        }

        {/* Extracurricular Activities Section - Only show if activities exist */}
        {
          extracurricularActivities && (
              <ExtracurricularActivities
                extracurricularActivities={extracurricularActivities}
                sectionNames={sectionNames}
                originalData={originalData}
                templateId="temp2"
                sectionStyle={{
                  primaryColor: primary,
                  secondaryColor: secondary,
                  fontSize: baseFontSize,
                  spacing: sectionSpacing,
                }}
              />
          )
        }

        {/* Social Works Section - Only show if social works exist */}
        {
          socialWorks && (
            <SectionWrapper
              sectionKey="socialWorks"
              onClick={(e) => handleSelect('socialWorks', e)}
              childRef={socialWorksRef}
              toolbar={{
                add: (e) => { e.stopPropagation(); const comp = socialWorksRef.current; comp && comp.addEntry && comp.addEntry(); },
                delete: (e) => { e.stopPropagation(); const comp = socialWorksRef.current; comp && comp.deleteEntry && comp.deleteEntry(); },
                moveUp: (e) => { e.stopPropagation(); const comp = socialWorksRef.current; comp && comp.moveUp && comp.moveUp(); },
                moveDown: (e) => { e.stopPropagation(); const comp = socialWorksRef.current; comp && comp.moveDown && comp.moveDown(); }
              }}
            >
              <SocialWorks
                templateId="temp2"
                ref={socialWorksRef}
                socialWorks={socialWorks}
                sectionNames={sectionNames}
                originalData={originalData}
                sectionStyle={{
                  primaryColor: primary,
                  secondaryColor: secondary,
                  fontSize: baseFontSize,
                  spacing: sectionSpacing,
                }}
              />
            </SectionWrapper>
          )
        }

        {/* References Section - Only show if references exist */}
        {
          referencesList && (

              <References
                templateId="temp2"
                referencesList={referencesList}
                sectionNames={sectionNames}
                originalData={originalData}
                sectionStyle={{
                  primaryColor: primary,
                  secondaryColor: secondary,
                  fontSize: baseFontSize,
                  spacing: sectionSpacing,
                }}
              />
          )
        }
      </div >
    </div >
  );
}

export default Temp2;
