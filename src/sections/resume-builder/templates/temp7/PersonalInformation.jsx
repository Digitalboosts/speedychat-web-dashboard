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

  const [activeIndex, setActiveIndex] = useState(-1); // -1 means heading selected, 0 for content
  const [editingField, setEditingField] = useState(null); // Track which field is being edited
  const [removed, setRemoved] = useState(false);
  const [isLocalUpdate, setIsLocalUpdate] = useState(false);
  const headingRef = useRef(null);
  const entryRefs = useRef([]);

  const config = getTemplateConfig(templateId, 'personalInformation');

  // Clear activeIndex when section is deselected
  useEffect(() => {
    if (selectedSection !== 'personalInformation') {
      setActiveIndex(-1);
      setEditingField(null); // Also clear editing state when section is deselected
    }
  }, [selectedSection]);

  // Use dynamic heading from sectionNames, fallback to provided heading or default
  const currentHeading = sectionNames?.personalInformation || heading;

  // Persist changes function
  const persist = (updatedPersonalInfo) => {
    if (templateId && typeof updateTemplatePersonalInformation === 'function') {
      updateTemplatePersonalInformation(templateId, updatedPersonalInfo);
      return;
    }
    if (typeof updatePersonalInformation === 'function') {
      updatePersonalInformation(updatedPersonalInfo);
    }
  };

  // Handle field blur for data persistence
  const handleFieldBlur = (field, e) => {
    const el = e.currentTarget || e.target;
    const newValue = el.textContent?.trim() || '';

    // If the user cleared the field, ensure the element innerHTML is emptied
    // so the CSS placeholder (:empty) can show. Also normalize stray <br>.
    if (!newValue) {
      try {
        el.innerHTML = '';
      } catch (err) {
        // ignore
      }
    }

    const updated = { ...(personalInformation || {}), [field]: newValue };
    persist(updated);
    setEditingField(null);
  };

  // Handle section heading blur
  const handleHeadingBlur = (e) => {
    const newHeading = e.target.textContent?.trim();
    if (newHeading && newHeading !== currentHeading) {
      updateField('sectionNames', 'personalInformation', newHeading);
    }
  };

  // Handle clicks for field editing
  const handleFieldClick = (field) => {
    setEditingField(field);
  };

  // Toolbar API using useImperativeHandle
  useImperativeHandle(ref, () => ({
    // Standard toolbar methods
    moveUp: () => false,
    moveDown: () => false,
    remove: () => {
      setRemoved(true);
      setSelectedSection(null);
    },
    duplicate: () => false,
    
    // Entry management
    addEntry: () => false,
    removeEntry: (idx) => false,
    
    // AI improvement methods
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

  const baseFontSize = sectionStyle?.fontSize || 14;

  return (
    <section
      data-section="personalInformation"
      style={{
        position: 'relative',
        ...sectionStyle,
        paddingTop: 20,
        paddingBottom: 40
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

      {/* Main Content - matches the DREW FEIG screenshot exactly */}
      <div style={{ width: '100%' }}>
        {/* Header Row - Name on left, Job Title on right */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          width: '100%',
          marginBottom: 20,
          borderBottom: '4px solid #2B8A8A',
          paddingBottom: 15
        }}>
          {/* Name - Left Side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {sectionSettings?.showFirstName && (
              <span
                ref={el => entryRefs.current[0] = el}
                contentEditable={true}
                suppressContentEditableWarning
                spellCheck={false}
                onBlur={(e) => handleFieldBlur('firstName', e)}
                onClick={() => handleFieldClick('firstName')}
                data-placeholder="FIRSTNAME"
                style={{
                  outline: 'none',
                  fontSize: 34,
                  fontWeight: 700,
                  color: '#2B8A8A',
                  textTransform: 'uppercase',
                  letterSpacing: 3,
                  minHeight: '1em',
                  backgroundColor: editingField === 'firstName' ? 'rgba(43, 138, 138, 0.1)' : 'transparent',
                  padding: '2px 4px',
                  borderRadius: '2px',
                  lineHeight: 1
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
                data-placeholder="LASTNAME"
                style={{
                  outline: 'none',
                  fontSize: 34,
                  fontWeight: 700,
                  color: '#2B8A8A',
                  textTransform: 'uppercase',
                  letterSpacing: 3,
                  minHeight: '1em',
                  backgroundColor: editingField === 'lastName' ? 'rgba(43, 138, 138, 0.1)' : 'transparent',
                  padding: '2px 4px',
                  borderRadius: '2px',
                  lineHeight: 1
                }}
              >
                {personalInformation?.lastName || ''}
              </span>
            )}
          </div>
          
          {/* Job Title - Right Side */}
          {sectionSettings?.showJobTitle && (
            <div
              ref={el => entryRefs.current[2] = el}
              contentEditable={true}
              suppressContentEditableWarning
              spellCheck={false}
              onBlur={(e) => handleFieldBlur('jobTitle', e)}
              onClick={() => handleFieldClick('jobTitle')}
              data-placeholder="POSITION"
              style={{
                fontSize: 18,
                fontWeight: 400,
                color: '#333',
                textTransform: 'uppercase',
                letterSpacing: 2,
                outline: 'none',
                minHeight: '1em',
                backgroundColor: editingField === 'jobTitle' ? 'rgba(43, 138, 138, 0.1)' : 'transparent',
                padding: '4px 8px',
                borderRadius: '2px',
                textAlign: 'right',
                lineHeight: 1.2
              }}
            >
              {personalInformation?.jobTitle || ''}
            </div>
          )}
        </div>
        
        {/* Contact Information Row - exactly matching the screenshot */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '25px',
          fontSize: 14,
          color: '#666',
          width: '100%',
          flexWrap: 'wrap'
        }}>
          {[
            { key: 'email', setting: 'showEmail', placeholder: 'hello@reallygreasite.com', idx: 3 },
            { key: 'phone', setting: 'showPhone', placeholder: '+123-456-7890', idx: 4 },
            { key: 'address', setting: 'showAddress', placeholder: '123 Anywhere St., Any City, ST 12345', idx: 5 },
            { key: 'linkedin', setting: 'showLinkedin', placeholder: 'linkedin.com/in/yourname', idx: 6 },
            { key: 'github', setting: 'showGitHub', placeholder: 'github.com/yourname', idx: 7 },
            { key: 'portfolio', setting: 'showPortfolio', placeholder: 'www.yourportfolio.com', idx: 8 }
          ].reduce((acc, field, index, array) => {
            if (sectionSettings?.[field.setting]) {
              acc.push(
                <span
                  key={field.key}
                  ref={el => entryRefs.current[field.idx] = el}
                  contentEditable={true}
                  suppressContentEditableWarning
                  spellCheck={false}
                  onBlur={(e) => handleFieldBlur(field.key, e)}
                  onClick={() => handleFieldClick(field.key)}
                  data-placeholder={field.placeholder}
                  style={{
                    outline: 'none',
                    minHeight: '1em',
                    backgroundColor: editingField === field.key ? 'rgba(43, 138, 138, 0.1)' : 'transparent',
                    padding: '2px 6px',
                    borderRadius: '2px',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {personalInformation?.[field.key] || ''}
                </span>
              );
              
              // Add separator if not the last visible item
              const remainingVisibleFields = array.slice(index + 1).filter(f => sectionSettings?.[f.setting]);
              if (remainingVisibleFields.length > 0) {
                acc.push(<span key={`sep-${field.key}`} style={{ color: '#2B8A8A', fontWeight: 'bold', fontSize: '16px' }}>|</span>);
              }
            }
            return acc;
          }, [])}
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

PersonalInformation.displayName = 'Temp7PersonalInformation';

export default PersonalInformation;