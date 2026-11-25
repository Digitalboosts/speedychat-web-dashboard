import React, { useRef, useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { toast } from 'sonner';
import { mapResumeData } from '../utils/data';
import { useResumeData } from '../context/ResumeContext';
import SectionWrapper from '../components/SectionWrapper';
import { getSectionWrapperStyle } from '../utils/sectionWrapperStyle';
import Experience from './sections/experience';
import Education from './sections/education';
import Skills from './sections/skills';
import Summary from './sections/summary';
import { resumeTemplateStyles } from '../utils/resumeTemplateStyles';
import Projects from './sections/projects';
import Certifications from './sections/certifications';
import Languages from './sections/languages';
import Interests from './sections/interests';
import Awards from './sections/awards';
import ExtracurricularActivities from './sections/extracurricularActivities';
import SocialWorks from './sections/socialWorks';
import References from './sections/references';
import { logger } from 'src/utils/logger';

// Add CSS for placeholder styling
const placeholderStyle = `
  [contenteditable][data-placeholder]:empty::before {
    content: attr(data-placeholder);
    color: #999;
    font-style: italic;
    pointer-events: none;
  }
  [contenteditable][data-placeholder]:empty:focus::before {
    content: "";
  }
`;

// Inject the CSS into the document head
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = placeholderStyle;
  if (!document.head.querySelector('style[data-skills-placeholder]')) {
    style.setAttribute('data-skills-placeholder', 'true');
    document.head.appendChild(style);
  }
}

function EuropassTemplate({ design, resumeSettings = {}, data }) {
  const resumeData = data && typeof data === 'object' ? data : {};
  const { selectedSection, setSelectedSection, updateField } = useResumeData();
  const { token } = useSelector((store) => store.AuthReducer);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [tempDate, setTempDate] = useState('');
  const datePickerRef = useRef(null);
  logger.log("resumeDataRabi:", resumeData)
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

  // Fixed Europass styling - matches official format
  const primary = '#003d7a'; // EU Blue
  const secondary = '#f8f9fa'; // Light background
  const baseFontSize = 11;
  const sectionSpacing = 20;
  const pageMargins = 2;
  const fontStyle = 'Arial, sans-serif';

  // Wrapper style helper
  const sectionStyle = (key) => getSectionWrapperStyle(key, selectedSection, sectionSpacing);

  const handleSelect = (key, e) => {
    e.stopPropagation();
    setSelectedSection(key);
  };

  const handleDeselectAll = () => setSelectedSection(null);



  // Handle clicking outside date picker to close it
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (datePickerRef.current && !datePickerRef.current.contains(event.target)) {
        setShowDatePicker(false);
      }
    };

    if (showDatePicker) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [showDatePicker]);

  // Refs for each section
  const profileRef = useRef(null);
  const summaryRef = useRef(null);
  const experienceRef = useRef(null);
  const educationRef = useRef(null);
  const skillsRef = useRef(null);
  const projectsRef = useRef(null);
  const communicationRef = useRef(null);
  const languagesRef = useRef(null);
  const fileInputRef = useRef();
  const certificationsRef = useRef(null);
  const interestsRef = useRef(null);
  const awardsRef = useRef(null);
  const socialWorksRef = useRef(null);
  const referencesRef = useRef(null);


  const API_KEY = import.meta.env.VITE_API_BASE_URL;

  // Handler for image section click
  const handleImageClick = (e) => {
    e.stopPropagation();
    setUploadError(null);
    if (fileInputRef.current) fileInputRef.current.click();
  };

  // Handler for file selection and upload
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    setUploadError(null);

    try {
      if (!file.type.startsWith('image/')) {
        throw new Error('Please select a valid image file');
      }

      if (file.size > 5 * 1024 * 1024) {
        throw new Error('File size must be less than 5MB');
      }

      const formData = new FormData();
      formData.append('files', file);

      const authToken = token?.access;
      if (!authToken) {
        throw new Error('No authorization token available. Please log in again.');
      }

      const response = await fetch(`${API_KEY}generate/image/blob/url/`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${authToken}`,
        },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Upload failed with status: ${response.status}`);
      }

      const result = await response.json();
      logger.log('Image upload successful:', result);

      if (result?.res_blob_url) {
        const imageUrl = result?.res_blob_url;
        updateField('image', imageUrl);
      } else {
        throw new Error('No image URL returned from server');
      }

    } catch (error) {
      logger.error('Error uploading image:', error);
      setUploadError(error.message);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div
      onClick={handleDeselectAll}
      style={{
        display: 'flex',
        flexDirection: 'column',
        fontFamily: fontStyle,
        fontSize: baseFontSize,
        background: '#fff',
        overflow: 'hidden',
        width: 938,
        minHeight: 1214,
        position: 'relative',
      }}
    >
      {/* Europass Header with Logo */}
      <div style={{
        padding: '20px 30px 0px',
        backgroundColor: '#ffffff',
        position: 'relative',
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        marginBottom: '10px',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}>
          {/* EU Flag */}
          <div
            style={{
              width: '45px',
              height: '30px',
              backgroundColor: '#003d7a',
              borderRadius: '2px',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* 12 stars in a circle */}
            <div style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: '24px',
              height: '24px',
              transform: 'translate(-50%, -50%)',
            }}>
              {Array.from({ length: 12 }).map((_, i) => {
                const angle = (i * 30) * (Math.PI / 180); // 360/12 = 30deg per star
                const radius = 10;
                const x = radius * Math.cos(angle) + 15 - 4; // center + offset - half star size
                const y = radius * Math.sin(angle) + 14 - 4;
                return (
                  <svg
                    key={i}
                    width="4"
                    height="4"
                    viewBox="0 0 8 8"
                    style={{
                      position: 'absolute',
                      left: `${x}px`,
                      top: `${y}px`,
                      display: 'block',
                    }}
                  >
                    <polygon
                      points="4,0 5,3 8,3 5.5,5 6.5,8 4,6.5 1.5,8 2.5,5 0,3 3,3"
                      fill="#ffcc00"
                    />
                  </svg>
                );
              })}
            </div>
          </div>
          {/* Europass Text */}
          <div style={{
            fontSize: '22px',
            fontWeight: 'bold',
            color: '#663399',
            fontFamily: 'Arial, sans-serif',
          }}>
            europass
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div style={{
        padding: '0 30px 20px',
        display: 'flex',
        flexDirection: 'column',
      }}>

        {/* Personal Information Header */}
        <SectionWrapper
          sectionKey="personalInfo"
          spacing={sectionSpacing}
          childRef={profileRef}
          toolbar={{
            settingsOptions: [
              { key: 'showName', label: 'Show Name' },
              { key: 'showPersonalDetails', label: 'Show Personal Details' },
            ],
            onSettingsChange: (nextSettings) => {
              updateField('personalInfoSectionSettings', nextSettings);
            },
          }}
        >
          <div
            ref={profileRef}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedSection('personalInfo');
            }}
            style={{
              marginBottom: '30px',
              backgroundColor: selectedSection === 'personalInfo' ? 'rgba(0, 61, 122, 0.05)' : 'transparent',
              borderRadius: selectedSection === 'personalInfo' ? '4px' : '0',
              padding: selectedSection === 'personalInfo' ? '10px' : '0',
              cursor: 'pointer',
            }}
          >
            {/* Name Section */}
            <div style={{
              fontSize: '32px',
              fontWeight: 'bold',
              color: '#000',
              marginBottom: '10px',
              fontFamily: 'Arial, sans-serif',
              display: 'flex',
              gap: '8px',
            }}>
              <span
                contentEditable={true}
                suppressContentEditableWarning={true}
                data-placeholder="First Name"
                onBlur={e => updateField('personalInformation', { ...personalInformation, firstName: e.target.textContent?.trim() || '' })}
                onFocus={e => setSelectedSection('personalInfo')}
                onClick={e => e.stopPropagation()}
                style={{
                  cursor: 'text',
                  outline: 'none',
                  border: 'none',
                  backgroundColor: 'transparent',
                  minWidth: '80px',
                }}
                dangerouslySetInnerHTML={
                  document.activeElement !== profileRef.current
                    ? { __html: personalInformation?.firstName || '' }
                    : undefined
                }
              />
              <span
                contentEditable={true}
                suppressContentEditableWarning={true}
                data-placeholder="Last Name"
                onBlur={e => updateField('personalInformation', { ...personalInformation, lastName: e.target.textContent?.trim() || '' })}
                onFocus={e => setSelectedSection('personalInfo')}
                onClick={e => e.stopPropagation()}
                style={{
                  cursor: 'text',
                  outline: 'none',
                  border: 'none',
                  backgroundColor: 'transparent',
                  minWidth: '80px',
                }}
                dangerouslySetInnerHTML={
                  document.activeElement !== profileRef.current
                    ? { __html: personalInformation?.lastName || '' }
                    : undefined
                }
              />
            </div>

            {/* Separator Line */}
            <div style={{
              width: '100%',
              height: '2px',
              backgroundColor: '#ccc',
              marginBottom: '15px',
            }}></div>

            {/* Personal Details */}
            <div style={{
              fontSize: '13px',
              color: '#000',
              lineHeight: '1.6',
              fontFamily: 'Arial, sans-serif',
            }}>
              <div style={{ marginBottom: '8px' }}>
                <strong>Date of birth:</strong>
                <span
                  contentEditable={true}
                  suppressContentEditableWarning={true}
                  data-placeholder="DD/MM/YYYY"
                  onBlur={e => updateField('personalInformation', { ...personalInformation, dateOfBirth: e.target.textContent?.trim() || '' })}
                  onClick={e => e.stopPropagation()}
                  style={{
                    cursor: 'text',
                    outline: 'none',
                    border: 'none',
                    backgroundColor: 'transparent',
                    marginLeft: '5px',
                    minWidth: '80px',
                    display: 'inline-block',
                  }}
                  dangerouslySetInnerHTML={
                    document.activeElement !== profileRef.current
                      ? { __html: personalInformation?.dateOfBirth || '' }
                      : undefined
                  }
                />
                {' | '}
                <strong>Nationality:</strong>{' '}
                <span
                  contentEditable={true}
                  suppressContentEditableWarning={true}
                  data-placeholder="Nationality"
                  onBlur={e => updateField('personalInformation', { ...personalInformation, nationality: e.target.textContent?.trim() || '' })}
                  onClick={e => e.stopPropagation()}
                  style={{
                    cursor: 'text',
                    outline: 'none',
                    border: 'none',
                    backgroundColor: 'transparent',
                  }}
                  dangerouslySetInnerHTML={
                    document.activeElement !== profileRef.current
                      ? { __html: personalInformation?.nationality || '' }
                      : undefined
                  }
                />
                {' | '}
                <strong>Gender:</strong>{' '}
                <span
                  contentEditable={true}
                  suppressContentEditableWarning={true}
                  data-placeholder="Gender"
                  onBlur={e => {
                    const newValue = e.target.textContent?.trim() || '';
                    updateField('personalInformation', { ...personalInformation, gender: newValue });
                  }}
                  onFocus={e => setSelectedSection('personalInfo')}
                  onClick={e => e.stopPropagation()}
                  style={{
                    cursor: 'text',
                    outline: 'none',
                    border: 'none',
                    backgroundColor: 'transparent',
                    minWidth: '60px',
                    display: 'inline-block',
                  }}
                >
                  {personalInformation?.gender || ''}
                </span>
                {' | '}
                <strong>Phone number:</strong>{' '}
                <span
                  contentEditable={true}
                  suppressContentEditableWarning={true}
                  data-placeholder="Phone"
                  onBlur={e => {
                    // Only keep digits
                    const rawValue = e.target.textContent || '';
                    const numericValue = rawValue.replace(/\D/g, '');
                    updateField('personalInformation', { ...personalInformation, phone: numericValue });
                    if (rawValue !== numericValue) {
                      toast.warning('Only numbers are allowed in phone number.');
                    }
                  }}
                  onFocus={e => setSelectedSection('personalInfo')}
                  onClick={e => e.stopPropagation()}
                  style={{
                    cursor: 'text',
                    outline: 'none',
                    border: 'none',
                    backgroundColor: 'transparent',
                    minWidth: '100px',
                    display: 'inline-block',
                  }}
                >
                  {personalInformation?.phone || ''}
                </span>
                {' | '}
              </div>
              <div>
                <strong>Email address:</strong>{' '}
                <span
                  contentEditable={true}
                  suppressContentEditableWarning={true}
                  data-placeholder="Email"
                  onBlur={e => updateField('personalInformation', { ...personalInformation, email: e.target.textContent?.trim() || '' })}
                  onFocus={e => setSelectedSection('personalInfo')}
                  onClick={e => e.stopPropagation()}
                  style={{
                    cursor: 'text',
                    outline: 'none',
                    border: 'none',
                    backgroundColor: 'transparent',
                    minWidth: '120px',
                    display: 'inline-block',
                  }}
                >
                  {personalInformation?.email || ''}
                </span>
                {' | '}
                <strong>Address:</strong>{' '}
                <span
                  contentEditable={true}
                  suppressContentEditableWarning={true}
                  data-placeholder="Address"
                  onBlur={e => updateField('personalInformation', { ...personalInformation, address: e.target.textContent?.trim() || '' })}
                  onClick={e => e.stopPropagation()}
                  style={{
                    cursor: 'text',
                    outline: 'none',
                    border: 'none',
                    backgroundColor: 'transparent',
                  }}
                  dangerouslySetInnerHTML={
                    document.activeElement !== profileRef.current
                      ? { __html: personalInformation?.address || '' }
                      : undefined
                  }
                />
              </div>
            </div>
            <style>{`[contenteditable][data-placeholder]:empty:before { content: attr(data-placeholder); color: #999; font-style: italic; pointer-events: none; }`}</style>
          </div>
        </SectionWrapper>

        {/* Work Experience */}
        {/* <SectionWrapper
          sectionKey="experience"
          spacing={sectionSpacing}
          childRef={experienceRef}
          toolbar={{
            add: (e) => {
              e.stopPropagation();
              const comp = experienceRef.current;
              comp && comp.addEntry && comp.addEntry();
            },
            delete: (e) => {
              e.stopPropagation();
              const comp = experienceRef.current;
              comp && comp.deleteEntry && comp.deleteEntry();
            },
            moveUp: (e) => {
              e.stopPropagation();
              const comp = experienceRef.current;
              comp && comp.moveUp && comp.moveUp();
            },
            moveDown: (e) => {
              e.stopPropagation();
              const comp = experienceRef.current;
              comp && comp.moveDown && comp.moveDown();
            },
            // Add settingsOptions if needed
          }}
        > */}
        {summaryText !== null && (
          <Summary
            templateId="europass"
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
        <Experience
          ref={experienceRef}
          experienceList={experienceList}
          sectionStyle={{
            primaryColor: primary,
            secondaryColor: secondary,
            fontSize: baseFontSize,
            spacing: sectionSpacing,
            underline: true,
          }}
          sectionNames={sectionNames}
          originalData={originalData}
          templateId="europass"
        />
        {/* </SectionWrapper> */}

        {/* Education and Training */}
        <Education
          ref={educationRef}
          educationList={educationList}
          sectionStyle={{
            primaryColor: primary,
            secondaryColor: secondary,
            fontSize: baseFontSize,
            spacing: sectionSpacing,
            underline: true,
          }}
          sectionNames={sectionNames}
          originalData={originalData}
          templateId="europass"
        />

        {/* Digital Skills */}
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
          }}
        >
          <Skills
            ref={skillsRef}
            skillsList={skillsList}
            sectionStyle={{
              primaryColor: primary,
              secondaryColor: secondary,
              fontSize: baseFontSize,
              spacing: sectionSpacing,
              fontFamily: fontStyle,
            }}
            sectionNames={sectionNames}
            originalData={originalData}
            templateId="europass"
          />
        </SectionWrapper>

        {/* Projects Section - Only show if projects exist */}
        {
          projectsList && (
            <Projects
              ref={projectsRef}
              projectsList={projectsList}
              templateId="europass"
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
              templateId="europass"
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

        {/* Languages Section - Only show if languages exist */}
        {languages && (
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
              templateId="europass"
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

        {interestsList && (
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
              templateId="europass"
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

        {/* Awards Section - Only show if awards exist */}
        {
          awardsList !== null && (

            <Awards
              templateId="europass"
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
              templateId="europass"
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
                templateId="europass"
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
                // Add settingsOptions if you want toggles for fields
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
                templateId="europass"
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
            </SectionWrapper>
          )
        }

        {/* Footer */}
        <div style={{
          marginTop: '40px',
          paddingTop: '15px',
          borderTop: '1px solid #ccc',
          textAlign: 'center',
          fontSize: '10px',
          color: '#666',
        }}>
          <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>
            © European Union, 2002-2024 | europass.eu
          </div>
          <div>
            Page 1 / 1 | Curriculum vitae | {personalInformation?.firstName || '[First Name]'} {personalInformation?.lastName || '[Last Name]'}
          </div>
        </div>
      </div>
    </div >
  );
}

export default EuropassTemplate;
