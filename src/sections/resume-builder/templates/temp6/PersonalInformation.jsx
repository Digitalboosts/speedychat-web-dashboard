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
    showPosition: Boolean(personalInformation?.position?.toString()?.trim()),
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
  const sectionHeading = sectionNames.personalInformation || heading;

  const persist = (updatedPersonalInfo) => {
    setIsLocalUpdate(true);
    if (templateId && typeof updateTemplatePersonalInformation === 'function') {
      updateTemplatePersonalInformation(templateId, updatedPersonalInfo);
    } else {
      updatePersonalInformation(updatedPersonalInfo);
    }
  };

  const handleSectionHeadingBlur = (e) => {
    const newHeading = e.target.textContent || e.target.innerHTML;
    const currentSectionNames = resumeData?.sectionName || {};
    const updatedSectionNames = {
      ...currentSectionNames,
      personalInformation: newHeading,
    };
    updateField('sectionName', updatedSectionNames);
  };

  const handleSectionHeadingClick = (e) => {
    e.stopPropagation();
    setActiveIndex(-1);
    setSelectedSection('personalInformation');
  };

  const handleFieldBlur = (field, e) => {
    const newValue = e.target.textContent || e.target.innerText || '';
    const updatedPersonalInfo = {
      ...personalInformation,
      [field]: newValue,
    };
    persist(updatedPersonalInfo);
    setEditingField(null); // Clear editing state when field loses focus
  };

  const handleFieldInput = (field, e) => {
    const newValue = e.target.textContent?.trim() || '';

    // Clear the element if it's empty to show placeholder immediately
    if (!newValue) {
      e.target.innerHTML = '';
    }
  };

  const handleFieldFocus = (field, e) => {
    setEditingField(field); // Set editing state when field gains focus
  };

  const handleFieldClick = (fieldIndex, e) => {
    e.stopPropagation();
    setActiveIndex(fieldIndex);
    setSelectedSection('personalInformation');
  };

  // Toolbar functions for SectionWrapper compatibility
  const addEntry = () => {
    // PersonalInformation doesn't support adding entries, but we need this for toolbar compatibility
    return;
  };

  const deleteEntry = () => {
    // If activeIndex is -1 (heading selected), delete entire section
    if (activeIndex === -1) {
      // Completely remove the personalInformation section from resumeData
      setResumeData((resumeData) => {
        const { personalInformation, ...restData } = resumeData;
        return restData;
      });
      setRemoved(true);
      return;
    }
    // PersonalInformation fields can't be individually deleted, only cleared
    return;
  };

  // Imperative API for SectionWrapper
  useImperativeHandle(ref, () => ({
    addEntry,
    deleteEntry,
    activeIndex,
    entriesCount: 1, // PersonalInfo is treated as one "entry"
    hasEntries: !removed,
    canMoveUp: false, // No move functionality for PersonalInfo
    canMoveDown: false, // No move functionality for PersonalInfo
    getToolbarAnchor: () => {
      if (activeIndex === -1) {
        return headingRef.current;
      } else if (activeIndex >= 0 && entryRefs.current[activeIndex]) {
        return entryRefs.current[activeIndex];
      }
      return null;
    },
    entryRefs: entryRefs.current,
    // Return the plain text of the personal information for AI operations
    getEntryText: (idx) => {
      if (typeof idx !== 'number' || idx < 0) return '';
      const fields = ['firstName', 'lastName', 'email', 'phone', 'address', 'linkedin', 'github', 'portfolio'];
      const field = fields[idx];
      return personalInformation?.[field] || '';
    },
    // Allow AI to update personal information fields
    improveWritingEntry: async (idx, data) => {
      if (typeof idx !== 'number' || idx < 0) return;
      if (!data || typeof data.text !== 'string') return;
      const fields = ['firstName', 'lastName', 'email', 'phone', 'address', 'linkedin', 'github', 'portfolio'];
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

  // Build the ordered list of contact fields and compute those that are visible
  const contactFieldsOrder = [
    { key: 'phone', label: 'Phone', setting: 'showPhone' },
    { key: 'email', label: 'Email', setting: 'showEmail' },
    { key: 'linkedin', label: 'LinkedIn', setting: 'showLinkedin' },
    { key: 'address', label: 'Address', setting: 'showAddress' },
    { key: 'github', label: 'GitHub', setting: 'showGitHub' },
    { key: 'portfolio', label: 'Portfolio', setting: 'showPortfolio' },
  ];

  // Include fields that are enabled in settings. If toggled on but empty,
  // they will render as editable placeholders so the user can add content.
  const visibleContactFields = contactFieldsOrder.filter(f => Boolean(sectionSettings?.[f.setting]));

  const leftColumnCount = Math.ceil(visibleContactFields.length / 2);
  const leftContactFields = visibleContactFields.slice(0, leftColumnCount);
  const rightContactFields = visibleContactFields.slice(leftColumnCount);

  return (
    <section
      data-section="personalInformation"
      style={{
        position: 'relative',
        ...sectionStyle,
      }}
    >
      {/* Section Heading - hidden but needed for SectionWrapper */}
      <div
        ref={headingRef}
        onClick={handleSectionHeadingClick}
        style={{
          display: 'none', // Hidden since temp6 doesn't show section headings
        }}
      >
        <span
          contentEditable={true}
          suppressContentEditableWarning
          onBlur={handleSectionHeadingBlur}
          style={{ outline: 'none' }}
        >
          {sectionHeading}
        </span>
      </div>
      
      <div 
        ref={(el) => (entryRefs.current[0] = el)}
        onClick={(e) => handleFieldClick(0, e)}
        style={{
          fontFamily: 'Arial, sans-serif',
          color: '#333',
          marginBottom: 30,
          cursor: 'pointer',
        }}
      >
            {/* Name - large and prominent */}
            <div style={{
              marginBottom: 8,
              lineHeight: 1.05
            }}>
              {sectionSettings?.showFirstName && (
              <span
                contentEditable={true}
                suppressContentEditableWarning
                spellCheck={false}
                onBlur={(e) => handleFieldBlur('firstName', e)}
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
                  lineHeight: 1.05
                }}
              >
                {personalInformation?.firstName || ''}
              </span>
              )}
              {sectionSettings?.showLastName && (
              <span
                contentEditable={true}
                suppressContentEditableWarning
                spellCheck={false}
                onBlur={(e) => handleFieldBlur('lastName', e)}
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
                  lineHeight: 1.05
                }}
              >
                hello
                {/* {personalInformation?.lastName || ''} */}
              </span>
              )}
            </div>

            {/* Job Title */}
            {sectionSettings?.showPosition && (
            <div style={{ marginBottom: 30, lineHeight: 1.1 }}>
              <span
                contentEditable={true}
                suppressContentEditableWarning
                spellCheck={false}
                onBlur={(e) => handleFieldBlur('position', e)}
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
                  lineHeight: 1.1
                }}
              >
                {personalInformation?.position || ''}
              </span>
            </div>
            )}

            {/* Contact Section - only render fields that are visible and have data */}
            {visibleContactFields.length > 0 && (
            <div style={{ marginBottom: 20 }}>
              <h3 style={{
                fontSize: 14,
                fontWeight: 700,
                color: '#000',
                textTransform: 'uppercase',
                letterSpacing: 1,
                marginBottom: 10,
                marginTop: 0
              }}>CONTACT</h3>
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 0,
                fontSize: baseFontSize,
                color: '#333',
                lineHeight: 1.5,
                fontWeight: 400,
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {leftContactFields.map(f => {
                    const value = personalInformation?.[f.key]?.toString();
                    return (
                      <div key={f.key} style={{ marginBottom: 2 }}>
                        <span style={{ fontWeight: 400, color: '#333' }}>{f.label}: </span>
                        <span
                          contentEditable={true}
                          suppressContentEditableWarning
                          spellCheck={false}
                          onBlur={(e) => handleFieldBlur(f.key, e)}
                          data-placeholder={f.label}
                          style={{
                            outline: 'none',
                            color: '#333',
                            minHeight: '1em',
                            cursor: 'text',
                            display: 'inline'
                          }}
                        >
                                        {value || ''}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {rightContactFields.map(f => {
                    const value = personalInformation?.[f.key]?.toString();
                    return (
                      <div key={f.key} style={{ marginBottom: 2 }}>
                        <span style={{ fontWeight: 400, color: '#333' }}>{f.label}: </span>
                        <span
                          contentEditable={true}
                          suppressContentEditableWarning
                          spellCheck={false}
                          onBlur={(e) => handleFieldBlur(f.key, e)}
                          data-placeholder={f.label}
                          style={{
                            outline: 'none',
                            color: '#333',
                            minHeight: '1em',
                            cursor: 'text',
                            display: 'inline'
                          }}
                        >
                                        {value || ''}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            )}

            {/* Placeholder styling */}
            <style>{`
                [data-placeholder]:empty:before { 
                    content: attr(data-placeholder); 
                    color: #888; 
                    pointer-events: none; 
                    font-style: italic;
                }
            `}</style>
      </div>
    </section>
  );
});

PersonalInformation.displayName = 'Temp6PersonalInformation';

export default PersonalInformation;