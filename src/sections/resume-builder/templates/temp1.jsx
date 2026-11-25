import React, { useEffect, useRef, useState } from 'react';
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
// import { useResumeData } from '../context/ResumeContext';
import PersonalInformation from './sections/personalInformation';
import ImageSection from './sections/image';
import Certifications from './sections/certifications';
import { getSectionWrapperStyle } from '../utils/sectionWrapperStyle';
// import SectionWrapper from '../components/SectionWrapper';
import { useSelector } from 'react-redux';
import { useResumeData } from '../context/ResumeContext';
import SectionWrapper from '../components/SectionWrapper';
import { getTemplateConfig } from './configs/templateConfigs';
import { logger } from 'src/utils/logger';
const API_KEY = import.meta.env.VITE_API_BASE_URL;

function Temp1({ design, resumeSettings = {}, data }) {
  const { token } = useSelector((store) => store.AuthReducer);
  const resumeData = data && typeof data === 'object' ? data : {};
  const { selectedSection, setSelectedSection, updateImage, updateField } = useResumeData();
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

  const tempStyle = resumeTemplateStyles.temp1;

  // Get template configuration
  const config = getTemplateConfig("temp1", 'summary');
  logger.log("config:", config);
  logger.log("designPanelConfig:", designPanelConfig);
  // Extract design values with defaults from designPanelConfig or design prop
  const layout = design?.columnLayout || designPanelConfig?.columnLayout || 1;
  const primary =
    design?.color?.primary || design?.color || designPanelConfig?.color?.primary || '#5e7588';
  const secondary = design?.color?.secondary || designPanelConfig?.color?.secondary || '#5e7588';
  // const baseFontSize = 12 + ((design?.fontSize || designPanelConfig?.fontSize || 3) - 3) * 2;
  // Helper: checks if user has changed font size from the default config value
  const configFontSize = config?.responsibilities?.style?.fontSize;
  const panelFontSize = design?.fontSize || designPanelConfig?.fontSize;

  // If panelFontSize is set AND different from config, use panelFontSize; else use configFontSize
  const baseFontSize =
    panelFontSize !== undefined && panelFontSize !== null && panelFontSize !== configFontSize
      ? 12 + (panelFontSize - 3) * 2
      : configFontSize || 12;

  const sectionSpacing =
    8 + ((design?.sectionSpacing || designPanelConfig?.sectionSpacing || 3) - 1) * 12;
  const pageMargins = design?.pageMargins || designPanelConfig?.pageMargins || 2;
  const fontStyle = design?.fontStyle || designPanelConfig?.fontStyle || 'Arial, sans-serif';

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

  // If resumeData is empty (null, undefined, or an empty object), only show PersonalInformation with novalue
  const isEmptyResume =
    !resumeData || (typeof resumeData === 'object' && Object.keys(resumeData).length === 0);

  // Wrapper style helper now imported from utility.
  const sectionStyle = (key) => getSectionWrapperStyle(key, selectedSection, sectionSpacing);

  const handleSelect = (key, e) => {
    // Prevent toggling off when clicking inside active editable content unless clicking wrapper again
    e.stopPropagation();
    setSelectedSection(key);
  };

  const handleDeselectAll = () => setSelectedSection(null);

  const summaryRef = useRef(null);
  const awardsRef = useRef(null);
  const personalInformationRef = useRef(null);
  const skillsRef = useRef(null);
  const experienceRef = useRef(null);
  const educationRef = useRef(null);
  const projectsRef = useRef(null);
  const languagesRef = useRef(null);
  const socialWorksRef = useRef(null);
  const workRef = useRef(null);
  const certificationsRef = useRef(null);
  const extracurricularActivitiesRef = useRef(null);
  const interestsRef = useRef(null);
  const referencesRef = useRef(null);

  // File input ref for image upload
  const fileInputRef = useRef();
  const [uploadingImage, setUploadingImage] = useState(false);
logger.log("uploadingImage state in temp1:", uploadingImage);
  // Handler for image section click
  const handleImageClick = (e) => {
    e.stopPropagation();
    if (fileInputRef.current) fileInputRef.current.click();
  };

  const handleRemoveImage = (e) => {
    e.stopPropagation();
    updateImage(null); // or updateImage('') depending on your context
  };

  // Handler for file selection and upload
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      setUploadingImage(true);
      const formData = new FormData();
      // A4 page size in px (at 96dpi)
      const A4_HEIGHT = 1123;
      const A4_WIDTH = 794;

      // Helper to render all main sections as an array
      const mainSections = [
        summaryText !== null && (
          <SectionWrapper
            key="summary"
            sectionKey="summary"
            spacing={sectionSpacing}
            childRef={summaryRef}
            toolbar={{
              add: (e) => {
                e.stopPropagation();
                const comp = summaryRef.current;
                comp && comp.addEntry && comp.addEntry();
              },
              delete: (e) => {
                e.stopPropagation();
                const comp = summaryRef.current;
                comp && comp.deleteEntry && comp.deleteEntry();
              },
              moveUp: (e) => {
                e.stopPropagation();
                const comp = summaryRef.current;
                comp && comp.moveUp && comp.moveUp();
              },
              moveDown: (e) => {
                e.stopPropagation();
                const comp = summaryRef.current;
                comp && comp.moveDown && comp.moveDown();
              },
            }}
          >
            <Summary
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
          </SectionWrapper>
        ),
        educationList && (
          <Education
            ref={educationRef}
            educationList={educationList}
            templateId="temp1"
            sectionNames={sectionNames}
            originalData={originalData}
            sectionStyle={{
              primaryColor: primary,
              secondaryColor: secondary,
              fontSize: baseFontSize,
              spacing: sectionSpacing,
            }}
          />
        ),
        projectsList && (
          <div
            key="projects"
            style={sectionStyle('projects')}
            onClick={(e) => handleSelect('projects', e)}
          >
            <Projects
              projectsList={projectsList}
              templateId="temp1"
              sectionNames={sectionNames}
              originalData={originalData}
              sectionStyle={{
                primaryColor: primary,
                secondaryColor: secondary,
                fontSize: baseFontSize,
                spacing: sectionSpacing,
              }}
            />
          </div>
        ),
        certificationsList && (
          <div
            key="certifications"
            style={sectionStyle('certifications')}
            onClick={(e) => handleSelect('certifications', e)}
          >
            <Certifications
              projectsList={certificationsList}
              templateId="temp1"
              sectionNames={sectionNames}
              originalData={originalData}
              sectionStyle={{
                primaryColor: primary,
                secondaryColor: secondary,
                fontSize: baseFontSize,
                spacing: sectionSpacing,
              }}
            />
          </div>
        ),
        awardsList !== null && (
          <SectionWrapper
            key="awards"
            sectionKey="awards"
            spacing={sectionSpacing}
            childRef={awardsRef}
            toolbar={{
              add: (e) => {
                e.stopPropagation();
                const comp = awardsRef.current;
                comp && comp.addEntry && comp.addEntry();
              },
              delete: (e) => {
                e.stopPropagation();
                const comp = awardsRef.current;
                comp && comp.deleteEntry && comp.deleteEntry();
              },
              moveUp: (e) => {
                e.stopPropagation();
                const comp = awardsRef.current;
                comp && comp.moveUp && comp.moveUp();
              },
              moveDown: (e) => {
                e.stopPropagation();
                const comp = awardsRef.current;
                comp && comp.moveDown && comp.moveDown();
              },
              settingsOptions: [
                { key: 'showTitle', label: 'Title', defaultValue: true },
                { key: 'showAwarder', label: 'Awarder', defaultValue: true },
                { key: 'showDate', label: 'Date', defaultValue: true },
                { key: 'showSummary', label: 'Summary', defaultValue: true },
              ],
            }}
          >
            <Awards
              awardsList={awardsList}
              sectionNames={sectionNames}
              originalData={originalData}
              templateId="temp1"
              sectionStyle={{
                primaryColor: primary,
                secondaryColor: secondary,
                fontSize: baseFontSize,
                spacing: sectionSpacing,
              }}
            />
          </SectionWrapper>
        ),
        extracurricularActivities && (
          <div
            key="extracurricularActivities"
            style={sectionStyle('extracurricularActivities')}
            onClick={(e) => handleSelect('extracurricularActivities', e)}
          >
            <ExtracurricularActivities
              extracurricularActivities={extracurricularActivities}
              sectionNames={sectionNames}
              originalData={originalData}
              templateId="temp1"
              sectionStyle={{
                primaryColor: primary,
                secondaryColor: secondary,
                fontSize: baseFontSize,
                spacing: sectionSpacing,
                // underline: true,
              }}
            />
          </div>
        ),
        socialWorks && (
          <div
            key="socialWorks"
            style={sectionStyle('socialWorks')}
            onClick={(e) => handleSelect('socialWorks', e)}
          >
            <SocialWorks
              templateId="temp1"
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
          </div>
        ),
        referencesList && (
          <div
            key="references"
            style={sectionStyle('references')}
            onClick={(e) => handleSelect('references', e)}
          >
            <References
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
          </div>
        ),
      ].filter(Boolean);

      formData.append('files', file);
      const response = await fetch(`${API_KEY}generate/image/blob/url/`, {
        method: 'POST',
        body: formData,
        headers: {
          Authorization: `Bearer ${token.access}`,
        },
        // PDF preview logic
        // const pdfUrl = resumeData.final_resume;
      });
      const result = await response.json();
      logger.log('Image upload result:', result);
      if (result?.res_blob_url) {
        logger.log('Updating image in ResumeContext:', result.res_blob_url);
        updateImage(result?.res_blob_url);
      }
    } catch (err) {
      logger.error('Image upload failed', err);
    } finally {
      setUploadingImage(false);
    }
  };

  const divRef = useRef(null);
  const [showHr, setShowHr] = useState(false);

  useEffect(() => {
    const div = divRef.current;
    if (!div) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const height = entry.contentRect.height;
        logger.log('Div height changed:', height, 'px');
        if (height > 1123) {
          logger.log('Height exceeds A4 page height!');
          setShowHr(true);
        }
      }
    });
    observer.observe(div);
    return () => observer.unobserve(div);
  }, []);

  return (
    <div
      ref={divRef}
      onClick={handleDeselectAll}
      style={{
        display: 'flex',
        fontFamily: fontStyle || 'Arial, sans-serif',
        fontSize: baseFontSize,
        background: '#fff',
        overflow: 'hidden',
        width: 940,
        height: 1930,
        position: 'relative',
      }}
    >
      {/* Left Sidebar */}
      <div
        style={{
          background: secondary,
          color: primary,
          width: sidebarWidth,
          padding: `${2 + (pageMargins || 2) * 8}px ${2 + (pageMargins || 2) * 8}px`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Image above Personal Information or fallback to first letter of name */}
        <div
          style={{
            marginBottom: 24,
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            position: 'relative',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
          onClick={handleImageClick}
        >
          <ImageSection
            handleRemoveImage={handleRemoveImage}
            imageUrl={image}
            firstName={personalInformation?.firstName || personalInformation?.lastName || ''}
            lastName={personalInformation?.lastName || personalInformation?.firstName || ''}
            sectionStyle={{
              primaryColor: primary,
              secondaryColor: primary,
            }}
            uploading={uploadingImage}
          />
          <input
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            ref={fileInputRef}
            onChange={handleImageChange}
          />
        </div>
        {/* Always show Personal Information, pass novalue if empty */}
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
            templateId="temp1"
            ref={personalInformationRef}
            personalInformation={isEmptyResume ? { novalue: true } : personalInformation}
            sectionNames={sectionNames}
            originalData={originalData}
            sectionStyle={{
              layout: 'sidebar',
              backgroundColor: secondary,
              color: '#fff',
              fontSize: baseFontSize,
              spacing: sectionSpacing,
              headingVisible: true,
              nameFontSize: 22,
              nameFontWeight: 600,
              nameColor: '#fff',
            }}
          />
        </SectionWrapper>
        {/* Show skills section if not empty resume AND (has skills OR section is selected) */}
        {!isEmptyResume && (skillsList || selectedSection === 'skills') && (
          <SectionWrapper
            sectionKey="skills"
            spacing={sectionSpacing}
            childRef={skillsRef}
            toolbar={{
              add: (e) => {
                e.stopPropagation();
                const comp = skillsRef.current;
                comp && comp.addEntry && comp.addEntry();
              },
              delete: (e) => {
                e.stopPropagation();
                const comp = skillsRef.current;
                comp && comp.deleteEntry && comp.deleteEntry();
              },
              moveUp: (e) => {
                e.stopPropagation();
                const comp = skillsRef.current;
                comp && comp.moveUp && comp.moveUp();
              },
              moveDown: (e) => {
                e.stopPropagation();
                const comp = skillsRef.current;
                comp && comp.moveDown && comp.moveDown();
              },
              // Add settingsOptions if needed
            }}
          >
            <Skills
              ref={skillsRef}
              skillsList={skillsList}
              sectionNames={sectionNames}
              originalData={originalData}
              templateId="temp1"
              sectionStyle={{
                primaryColor: primary,
                secondaryColor: primary,
                fontSize: baseFontSize,
                spacing: sectionSpacing,
                underline: true,
              }}
            />
          </SectionWrapper>
        )}
        {!isEmptyResume && interestsList && (
          <SectionWrapper
            sectionKey="interests"
            spacing={sectionSpacing}
            childRef={interestsRef}
            toolbar={{
              add: (e) => {
                e.stopPropagation();
                const comp = interestsRef.current;
                comp && comp.addEntry && comp.addEntry();
              },
              delete: (e) => {
                e.stopPropagation();
                const comp = interestsRef.current;
                comp && comp.deleteEntry && comp.deleteEntry();
              },
              moveUp: (e) => {
                e.stopPropagation();
                const comp = interestsRef.current;
                comp && comp.moveUp && comp.moveUp();
              },
              moveDown: (e) => {
                e.stopPropagation();
                const comp = interestsRef.current;
                comp && comp.moveDown && comp.moveDown();
              },
            }}
          >
            <Interests
              templateId="temp1"
              ref={interestsRef}
              interestsList={interestsList}
              sectionNames={sectionNames}
              originalData={originalData}
              sectionStyle={{
                backgroundColor: secondary,
                color: '#fff',
                primaryColor: primary,
                secondaryColor: primary,
                fontSize: baseFontSize,
                spacing: sectionSpacing,
                underline: true, // <-- Disable underline for Temp1
              }}
            />
          </SectionWrapper>
        )}
        {!isEmptyResume && languages && (
          <SectionWrapper
            sectionKey="languages"
            onClick={(e) => handleSelect('languages', e)}
            childRef={languagesRef}
            toolbar={{
              add: (e) => {
                e.stopPropagation();
                const comp = languagesRef.current;
                comp && comp.addEntry && comp.addEntry();
              },
              delete: (e) => {
                e.stopPropagation();
                const comp = languagesRef.current;
                comp && comp.deleteEntry && comp.deleteEntry();
              },
              moveUp: (e) => {
                e.stopPropagation();
                const comp = languagesRef.current;
                comp && comp.moveUp && comp.moveUp();
              },
              moveDown: (e) => {
                e.stopPropagation();
                const comp = languagesRef.current;
                comp && comp.moveDown && comp.moveDown();
              },
            }}
          >
            <Languages
              templateId="temp1"
              ref={languagesRef}
              languages={languages}
              sectionNames={sectionNames}
              originalData={originalData}
              sectionStyle={{
                backgroundColor: secondary,
                color: '#fff',
                primaryColor: primary,
                secondaryColor: primary,
                fontSize: baseFontSize,
                spacing: sectionSpacing,
                underline: true,
              }}
            />
          </SectionWrapper>
        )}
      </div>
      {!isEmptyResume && (
        <div
          style={{
            width: mainWidth,
            padding: `${2 + (pageMargins || 2) * 6}px ${2 + (pageMargins || 2) * 8}px`,
            background: '#fff',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Summary Section - Only show if summary exists */}
          {summaryText !== null && (
            <Summary
              templateId="temp1"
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
                underline: true,
              }}
            />
          )}

          {/* Experience Section - Only show if experience exists */}
          {resumeData.experience && (
            <Experience
              templateId="temp1"
              ref={experienceRef}
              experienceList={resumeData.experience}
              sectionNames={sectionNames}
              originalData={originalData}
              sectionStyle={{
                ...tempStyle.summarySection,
                primaryColor: primary,
                secondaryColor: secondary,
                fontSize: baseFontSize,
                spacing: sectionSpacing,
                underline: true,
              }}
            // sectionSettings prop removed; Experience now reads from context
            />
          )}

          {/* Education Section - Only show if education exists */}
          {educationList && (
            <Education
              templateId="temp1"
              ref={educationRef}
              educationList={educationList}
              sectionNames={sectionNames}
              originalData={originalData}
              sectionStyle={{
                primaryColor: primary,
                secondaryColor: secondary,
                fontSize: baseFontSize,
                spacing: sectionSpacing,
                underline: true,
              }}
            />
          )}

          {/* Projects Section - Only show if projects exist */}
          {projectsList && (
            <Projects
              templateId="temp1"
              ref={projectsRef}
              projectsList={projectsList}
              sectionNames={sectionNames}
              originalData={originalData}
              sectionStyle={{
                primaryColor: primary,
                secondaryColor: secondary,
                fontSize: baseFontSize,
                spacing: sectionSpacing,
                underline: true,
              }}
            />
          )}

          {/* Certifications Section - Only show if certifications exist */}
          {certificationsList && (
            <SectionWrapper
              sectionKey="certifications"
              spacing={sectionSpacing}
              childRef={certificationsRef}
              toolbar={{
                add: (e) => {
                  e.stopPropagation();
                  const comp = certificationsRef.current;
                  comp && comp.addEntry && comp.addEntry();
                },
                delete: (e) => {
                  e.stopPropagation();
                  const comp = certificationsRef.current;
                  comp && comp.deleteEntry && comp.deleteEntry();
                },
                moveUp: (e) => {
                  e.stopPropagation();
                  const comp = certificationsRef.current;
                  comp && comp.moveUp && comp.moveUp();
                },
                moveDown: (e) => {
                  e.stopPropagation();
                  const comp = certificationsRef.current;
                  comp && comp.moveDown && comp.moveDown();
                },
                settingsOptions: [
                  { key: 'showName', label: 'Name' },
                  { key: 'showAuthority', label: 'Authority' },
                  { key: 'showDate', label: 'Date' },
                  { key: 'showDescription', label: 'Description' },
                ],
                onSettingsChange: (nextSettings) => {
                  updateField('certificationsSectionSettings', nextSettings);
                },
              }}
            >
              <Certifications
                ref={certificationsRef}
                projectsList={certificationsList}
                templateId="temp1"
                sectionNames={sectionNames}
                originalData={originalData}
                sectionStyle={{
                  primaryColor: primary,
                  secondaryColor: secondary,
                  fontSize: baseFontSize,
                  spacing: sectionSpacing,
                  underline: true,
                }}
              />
            </SectionWrapper>
          )}

          {/* Awards Section - Only show if awards exist */}
          {awardsList !== null && (
            <Awards
              awardsList={awardsList}
              sectionNames={sectionNames}
              originalData={originalData}
              templateId="temp1"
              sectionStyle={{
                primaryColor: primary,
                secondaryColor: secondary,
                fontSize: baseFontSize,
                spacing: sectionSpacing,
                underline: true,
              }}
            />
          )}

          {/* Work Section - Only show if work exists */}
          {workList && (
            <SectionWrapper
              sectionKey="work"
              spacing={sectionSpacing}
              childRef={workRef}
              toolbar={{
                add: (e) => {
                  e.stopPropagation();
                  const comp = workRef.current;
                  comp && comp.addEntry && comp.addEntry();
                },
                delete: (e) => {
                  e.stopPropagation();
                  const comp = workRef.current;
                  comp && comp.deleteEntry && comp.deleteEntry();
                },
                moveUp: (e) => {
                  e.stopPropagation();
                  const comp = workRef.current;
                  comp && comp.moveUp && comp.moveUp();
                },
                moveDown: (e) => {
                  e.stopPropagation();
                  const comp = workRef.current;
                  comp && comp.moveDown && comp.moveDown();
                },
              }}
            >
              <Work
                ref={workRef}
                workList={workList}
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
          )}

          {/* Extracurricular Activities Section - Only show if activities exist */}
          {extracurricularActivities && (
            <ExtracurricularActivities
              ref={extracurricularActivitiesRef}
              extracurricularActivities={extracurricularActivities}
              sectionNames={sectionNames}
              originalData={originalData}
              templateId="temp1"
              sectionStyle={{
                primaryColor: primary,
                secondaryColor: secondary,
                fontSize: baseFontSize,
                spacing: sectionSpacing,
                underline: true,
              }}
            />
          )}

          {/* Social Works Section - Only show if social works exist */}
          {socialWorks && (
            <SectionWrapper
              sectionKey="socialWorks"
              onClick={(e) => handleSelect('socialWorks', e)}
              childRef={socialWorksRef}
              toolbar={{
                add: (e) => {
                  e.stopPropagation();
                  const comp = socialWorksRef.current;
                  comp && comp.addEntry && comp.addEntry();
                },
                delete: (e) => {
                  e.stopPropagation();
                  const comp = socialWorksRef.current;
                  comp && comp.deleteEntry && comp.deleteEntry();
                },
                moveUp: (e) => {
                  e.stopPropagation();
                  const comp = socialWorksRef.current;
                  comp && comp.moveUp && comp.moveUp();
                },
                moveDown: (e) => {
                  e.stopPropagation();
                  const comp = socialWorksRef.current;
                  comp && comp.moveDown && comp.moveDown();
                },
              }}
            >
              <SocialWorks
                templateId="temp1"
                ref={socialWorksRef}
                socialWorks={socialWorks}
                sectionNames={sectionNames}
                originalData={originalData}
                sectionStyle={{
                  primaryColor: primary,
                  secondaryColor: secondary,
                  fontSize: baseFontSize,
                  spacing: sectionSpacing,
                  underline: true,
                }}
              />
            </SectionWrapper>
          )}

          {/* References Section - Only show if references exist */}
          {referencesList && (
            <SectionWrapper
              sectionKey="references"
              spacing={sectionSpacing}
              childRef={referencesRef}
              toolbar={{
                add: (e) => {
                  e.stopPropagation();
                  const comp = referencesRef.current;
                  comp && comp.addEntry && comp.addEntry();
                },
                delete: (e) => {
                  e.stopPropagation();
                  const comp = referencesRef.current;
                  comp && comp.deleteEntry && comp.deleteEntry();
                },
                moveUp: (e) => {
                  e.stopPropagation();
                  const comp = referencesRef.current;
                  comp && comp.moveUp && comp.moveUp();
                },
                moveDown: (e) => {
                  e.stopPropagation();
                  const comp = referencesRef.current;
                  comp && comp.moveDown && comp.moveDown();
                },
                settingsOptions: [
                  { key: 'showName', label: 'Name' },
                  { key: 'showPosition', label: 'Position' },
                  { key: 'showCompany', label: 'Company' },
                  { key: 'showContact', label: 'Contact' },
                ],
                onSettingsChange: (nextSettings) => {
                  updateField('referencesSectionSettings', nextSettings);
                },
              }}
            >
              <References
                ref={referencesRef}
                referencesList={referencesList}
                sectionNames={sectionNames}
                originalData={originalData}
                templateId="temp1"
                sectionStyle={{
                  primaryColor: primary,
                  secondaryColor: secondary,
                  fontSize: baseFontSize,
                  spacing: sectionSpacing,
                  underline: true
                }}
              />
            </SectionWrapper>
          )}
        </div>
      )}

      {/* {showHr && (
        <div
          style={{
            position: 'absolute',
            height: '30px',
            background: '#f7f8fa',
            top: 1123,
            left: 0,
            width: '100%',
            zIndex: 10,
          }}
        ></div>
      )} */}
    </div>
  );
}

export default Temp1;
