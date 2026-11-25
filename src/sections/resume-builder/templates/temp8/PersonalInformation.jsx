import React, { useState, useRef, useImperativeHandle, forwardRef, useEffect } from 'react';
import { useResumeData } from '../../context/ResumeContext';
import { getTemplateConfig } from '../configs/templateConfigs';
import { logger } from 'src/utils/logger';

const PersonalInformation = forwardRef((props, ref) => {
  const {
    personalInformation,
    sectionStyle,
    sectionNames = {},
    heading = 'Personal Information',
    originalData,
    templateId,
    sectionSettings: sectionSettingsProp
  } = props;
  const { updatePersonalInformation, updateTemplatePersonalInformation, updateField, resumeData, setSelectedSection, setResumeData, selectedSection } = useResumeData();

  // Default visibility: only show fields that already have data
  const defaultSettings = {
    showFirstName: Boolean(personalInformation?.firstName?.toString()?.trim()),
    showLastName: Boolean(personalInformation?.lastName?.toString()?.trim()),
    showJobTitle: Boolean(personalInformation?.jobTitle?.toString()?.trim()),
    showEmail: Boolean(personalInformation?.email?.toString()?.trim()),
    showPhone: Boolean(personalInformation?.phone?.toString()?.trim()),
    showAddress: Boolean(personalInformation?.address?.toString()?.trim()),
    showLinkedin: Boolean(personalInformation?.linkedin?.toString()?.trim()),
    showGitHub: Boolean(personalInformation?.github?.toString()?.trim()),
    showPortfolio: Boolean(personalInformation?.portfolio?.toString()?.trim()),
  };

  const sectionSettings = sectionSettingsProp || resumeData?.personalInformationSectionSettings || defaultSettings;

  const [activeIndex, setActiveIndex] = useState(-1);
  const [editingField, setEditingField] = useState(null);
  const [removed, setRemoved] = useState(false);
  const headingRef = useRef(null);
  const entryRefs = useRef([]);

  useEffect(() => {
    if (selectedSection !== 'personalInformation') {
      setActiveIndex(-1);
      setEditingField(null);
    }
  }, [selectedSection]);

  const currentHeading = sectionNames?.personalInformation || heading;

  const persist = (updatedPersonalInfo) => {
    if (templateId && typeof updateTemplatePersonalInformation === 'function') {
      updateTemplatePersonalInformation(templateId, updatedPersonalInfo);
      return;
    }
    if (typeof updatePersonalInformation === 'function') {
      updatePersonalInformation(updatedPersonalInfo);
    }
  };

  const handleFieldBlur = (field, e) => {
    const newValue = e.target.textContent?.trim() || '';
    const updated = { ...(personalInformation || {}), [field]: newValue };
    persist(updated);
    setEditingField(null);
  };

  const handleHeadingBlur = (e) => {
    const newHeading = e.target.textContent?.trim();
    if (newHeading && newHeading !== currentHeading) {
      updateField('sectionNames', 'personalInformation', newHeading);
    }
  };

  const handleFieldClick = (field) => {
    setEditingField(field);
  };

  useImperativeHandle(ref, () => ({
    moveUp: () => false,
    moveDown: () => false,
    remove: () => {
      setRemoved(true);
      setSelectedSection(null);
    },
    duplicate: () => false,
    addEntry: () => false,
    removeEntry: (idx) => false,
    improveWritingHeading: async (data) => {
      if (!data || typeof data.text !== 'string') return;
      updateField('sectionNames', 'personalInformation', data.text);
    },
    improveWritingEntry: async (idx, data) => {
      if (typeof idx !== 'number' || idx < 0) return;
      if (!data || typeof data.text !== 'string') return;
      const fields = ['firstName', 'lastName', 'jobTitle', 'email', 'phone', 'address', 'linkedin', 'github', 'portfolio'];
      const field = fields[idx];
      if (field) {
        const updatedPersonalInfo = {
          ...personalInformation,
          [field]: data.text,
        };
        persist(updatedPersonalInfo);
      }
    },
  }), [activeIndex, removed, personalInformation]);

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  if (!personalInformation) return null;

  return (
    <section
      data-section="personalInformation"
      style={{
        position: 'relative',
        ...sectionStyle,
        // paddingTop: 20,
        // paddingBottom: 40
      }}
    >
      {/* Section Heading - hidden but needed for SectionWrapper */}
      <div
        ref={headingRef}
        contentEditable={true}
        suppressContentEditableWarning
        spellCheck={false}
        onBlur={handleHeadingBlur}
        style={{
          position: 'absolute',
          left: '-9999px',
          opacity: 0,
          pointerEvents: 'none'
        }}
      >
        {currentHeading}
      </div>

      {/* Main Content - matches temp6 design structure */}
      <div style={{ width: '100%', fontFamily: 'Arial, sans-serif', color: '#333', marginBottom: 30 }}>
        {/* Name - large and prominent */}
        <div style={{
          // marginBottom: 8,
          lineHeight: 1.05
        }}>
          {sectionSettings?.showFirstName && (
            <span
              ref={el => entryRefs.current[0] = el}
              contentEditable={true}
              suppressContentEditableWarning
              spellCheck={false}
              onBlur={(e) => handleFieldBlur('firstName', e)}
              onClick={() => handleFieldClick('firstName')}
              data-placeholder="FIRST"
              style={{
                outline: 'none',
                minHeight: '1em',
                fontFamily: 'Arial, sans-serif',
                fontSize: 36,
                fontWeight: 900,
                color: '#000',
                textTransform: 'uppercase',
                letterSpacing: 3,
                marginRight: 8,
                display: 'inline-block',
                lineHeight: 1.05,
                backgroundColor: editingField === 'firstName' ? 'rgba(0, 0, 0, 0.05)' : 'transparent',
                // padding: '2px 4px',
                borderRadius: '2px'
              }}
            >
              {personalInformation?.firstName || ''}
            </span>
          )}
          {sectionSettings?.showLastName && (
            <span
              ref={el => entryRefs.current[1] = el}
              contentEditable={true}
              suppressContentEditableWarning
              spellCheck={false}
              onBlur={(e) => handleFieldBlur('lastName', e)}
              onClick={() => handleFieldClick('lastName')}
              data-placeholder="LAST"
              style={{
                outline: 'none',
                minHeight: '1em',
                fontFamily: 'Arial, sans-serif',
                fontSize: 36,
                fontWeight: 900,
                color: '#000',
                textTransform: 'uppercase',
                letterSpacing: 3,
                display: 'inline-block',
                lineHeight: 1.05,
                backgroundColor: editingField === 'lastName' ? 'rgba(0, 0, 0, 0.05)' : 'transparent',
                padding: '2px 4px',
                borderRadius: '2px'
              }}
            >
              {personalInformation?.lastName || ''}
            </span>
          )}
        </div>

        {/* Job Title */}
        {sectionSettings?.showJobTitle && (
          <div style={{ marginBottom: 30, lineHeight: 1.1 }}>
            <span
              ref={el => entryRefs.current[2] = el}
              contentEditable={true}
              suppressContentEditableWarning
              spellCheck={false}
              onBlur={(e) => handleFieldBlur('jobTitle', e)}
              onClick={() => handleFieldClick('jobTitle')}
              data-placeholder="JOB TITLE"
              style={{
                outline: 'none',
                minHeight: '1em',
                fontFamily: 'Arial, sans-serif',
                fontSize: 16,
                fontWeight: 400,
                color: '#666',
                textTransform: 'uppercase',
                letterSpacing: 2,
                lineHeight: 1.1,
                backgroundColor: editingField === 'jobTitle' ? 'rgba(0, 0, 0, 0.05)' : 'transparent',
                padding: '2px 4px',
                borderRadius: '2px'
              }}
            >
              {personalInformation?.jobTitle || ''}
            </span>
          </div>
        )}

        {/* Contact Section - two column layout like temp6 */}
        <div style={{ marginBottom: 20 }}>
          <h3 style={{
            fontSize: 14,
            fontWeight: 700,
            color: '#000',
            textTransform: 'uppercase',
            letterSpacing: 1,
            // marginBottom: 10,
            marginTop: 0
          }}>CONTACT</h3>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 0,
            fontSize: 14,
            color: '#333',
            lineHeight: 1.5,
            fontWeight: 400,
          }}>
            {/* Left Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {sectionSettings?.showPhone && (
                <div style={{ marginBottom: 2 }}>
                  <span style={{ fontWeight: 400, color: '#333' }}>Phone: </span>
                  <span
                    ref={el => entryRefs.current[3] = el}
                    contentEditable={true}
                    suppressContentEditableWarning
                    spellCheck={false}
                    onBlur={(e) => handleFieldBlur('phone', e)}
                    onClick={() => handleFieldClick('phone')}
                    data-placeholder="+123-456-7890"
                    style={{
                      outline: 'none',
                      color: '#333',
                      minHeight: '1em',
                      cursor: 'text',
                      display: 'inline',
                      backgroundColor: editingField === 'phone' ? 'rgba(0, 0, 0, 0.05)' : 'transparent',
                      padding: '1px 2px',
                      borderRadius: '2px'
                    }}
                  >
                    {personalInformation?.phone || ''}
                  </span>
                </div>
              )}
              
              {sectionSettings?.showEmail && (
                <div style={{ marginBottom: 2 }}>
                  <span style={{ fontWeight: 400, color: '#333' }}>Email: </span>
                  <span
                    ref={el => entryRefs.current[4] = el}
                    contentEditable={true}
                    suppressContentEditableWarning
                    spellCheck={false}
                    onBlur={(e) => handleFieldBlur('email', e)}
                    onClick={() => handleFieldClick('email')}
                    data-placeholder="hello@reallygreatsite.com"
                    style={{
                      outline: 'none',
                      color: '#333',
                      minHeight: '1em',
                      cursor: 'text',
                      display: 'inline',
                      backgroundColor: editingField === 'email' ? 'rgba(0, 0, 0, 0.05)' : 'transparent',
                      padding: '1px 2px',
                      borderRadius: '2px'
                    }}
                  >
                    {personalInformation?.email || ''}
                  </span>
                </div>
              )}
              
              {sectionSettings?.showLinkedin && (
                <div style={{ marginBottom: 2 }}>
                  <span style={{ fontWeight: 400, color: '#333' }}>LinkedIn: </span>
                  <span
                    ref={el => entryRefs.current[5] = el}
                    contentEditable={true}
                    suppressContentEditableWarning
                    spellCheck={false}
                    onBlur={(e) => handleFieldBlur('linkedin', e)}
                    onClick={() => handleFieldClick('linkedin')}
                    data-placeholder="linkedin.com/in/yourname"
                    style={{
                      outline: 'none',
                      color: '#333',
                      minHeight: '1em',
                      cursor: 'text',
                      display: 'inline',
                      backgroundColor: editingField === 'linkedin' ? 'rgba(0, 0, 0, 0.05)' : 'transparent',
                      padding: '1px 2px',
                      borderRadius: '2px'
                    }}
                  >
                    {personalInformation?.linkedin || ''}
                  </span>
                </div>
              )}
            </div>
            
            {/* Right Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {sectionSettings?.showAddress && (
                <div style={{ marginBottom: 2 }}>
                  <span style={{ fontWeight: 400, color: '#333' }}>Address: </span>
                  <span
                    ref={el => entryRefs.current[6] = el}
                    contentEditable={true}
                    suppressContentEditableWarning
                    spellCheck={false}
                    onBlur={(e) => handleFieldBlur('address', e)}
                    onClick={() => handleFieldClick('address')}
                    data-placeholder="123 Anywhere St., Any City"
                    style={{
                      outline: 'none',
                      color: '#333',
                      minHeight: '1em',
                      cursor: 'text',
                      display: 'inline',
                      backgroundColor: editingField === 'address' ? 'rgba(0, 0, 0, 0.05)' : 'transparent',
                      padding: '1px 2px',
                      borderRadius: '2px'
                    }}
                  >
                    {personalInformation?.address || ''}
                  </span>
                </div>
              )}
              
              {sectionSettings?.showGitHub && (
                <div style={{ marginBottom: 2 }}>
                  <span style={{ fontWeight: 400, color: '#333' }}>GitHub: </span>
                  <span
                    ref={el => entryRefs.current[7] = el}
                    contentEditable={true}
                    suppressContentEditableWarning
                    spellCheck={false}
                    onBlur={(e) => handleFieldBlur('github', e)}
                    onClick={() => handleFieldClick('github')}
                    data-placeholder="github.com/yourname"
                    style={{
                      outline: 'none',
                      color: '#333',
                      minHeight: '1em',
                      cursor: 'text',
                      display: 'inline',
                      backgroundColor: editingField === 'github' ? 'rgba(0, 0, 0, 0.05)' : 'transparent',
                      padding: '1px 2px',
                      borderRadius: '2px'
                    }}
                  >
                    {personalInformation?.github || ''}
                  </span>
                </div>
              )}
              
              {sectionSettings?.showPortfolio && (
                <div style={{ marginBottom: 2 }}>
                  <span style={{ fontWeight: 400, color: '#333' }}>Portfolio: </span>
                  <span
                    ref={el => entryRefs.current[8] = el}
                    contentEditable={true}
                    suppressContentEditableWarning
                    spellCheck={false}
                    onBlur={(e) => handleFieldBlur('portfolio', e)}
                    onClick={() => handleFieldClick('portfolio')}
                    data-placeholder="www.yourportfolio.com"
                    style={{
                      outline: 'none',
                      color: '#333',
                      minHeight: '1em',
                      cursor: 'text',
                      display: 'inline',
                      backgroundColor: editingField === 'portfolio' ? 'rgba(0, 0, 0, 0.05)' : 'transparent',
                      padding: '1px 2px',
                      borderRadius: '2px'
                    }}
                  >
                    {personalInformation?.portfolio || ''}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Placeholder styling */}
      <style>{`
        [data-placeholder]:empty:before { 
          content: attr(data-placeholder); 
          color: #888; 
          pointer-events: none; 
          font-style: italic;
        }
      `}</style>
    </section>
  );
});

PersonalInformation.displayName = 'Temp8PersonalInformation';

export default PersonalInformation;