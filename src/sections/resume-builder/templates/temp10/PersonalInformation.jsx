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
      const fields = ['firstName', 'lastName', 'position', 'email', 'phone', 'address', 'linkedin', 'github', 'portfolio'];
      const field = fields[idx];
      return personalInformation?.[field] || '';
    },
    // Allow AI to update personal information fields
    improveWritingEntry: async (idx, data) => {
      if (typeof idx !== 'number' || idx < 0) return;
      if (!data || typeof data.text !== 'string') return;
      const fields = ['firstName', 'lastName', 'position', 'email', 'phone', 'address', 'linkedin', 'github', 'portfolio'];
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
        textAlign: 'left',
        marginBottom: '24px',
        ...sectionStyle,
      }}
    >
      {/* Section Heading - hidden but needed for SectionWrapper */}
      <div
        ref={headingRef}
        onClick={handleSectionHeadingClick}
        style={{
          display: 'none', // Hidden since temp10 doesn't show section headings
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
          cursor: 'pointer',
        }}
      >
        {/* Name */}
        {(sectionSettings?.showFirstName || sectionSettings?.showLastName) && (
        <div
          contentEditable
          suppressContentEditableWarning
          spellCheck={false}
          onBlur={(e) => {
            const names = e.target.textContent.trim().split(' ');
            const firstName = names[0] || '';
            const lastName = names.slice(1).join(' ') || '';
            const updatedPersonalInfo = { ...personalInformation, firstName, lastName };
            persist(updatedPersonalInfo);
          }}
          onFocus={(e) => handleFieldFocus('name', e)}
          onInput={(e) => handleFieldInput('name', e)}
          data-placeholder="ESTELLE DARCY"
          style={{
            fontSize: '36px',
            fontWeight: 'bold',
            color: '#000',
            marginBottom: '8px',
            outline: 'none',
            cursor: 'text',
            minHeight: '42px',
            position: 'relative',
          }}
        >
          {`${personalInformation?.firstName || ''} ${personalInformation?.lastName || ''}`.trim()}
        </div>
        )}

        {/* Job Title */}
        {sectionSettings?.showPosition && (
        <div
          contentEditable
          suppressContentEditableWarning
          spellCheck={false}
          onBlur={(e) => handleFieldBlur('position', e)}
          onFocus={(e) => handleFieldFocus('position', e)}
          onInput={(e) => handleFieldInput('position', e)}
          data-placeholder="PROCESS ENGINEER"
          style={{
            fontSize: '16px',
            fontWeight: 'normal',
            color: '#000',
            marginBottom: '16px',
            outline: 'none',
            cursor: 'text',
            minHeight: '20px',
            position: 'relative',
          }}
        >
          {personalInformation?.position || ''}
        </div>
        )}

        {/* Contact Information - adapted from temp6 structure but keeping temp10 design */}
        {(sectionSettings?.showPhone || sectionSettings?.showEmail || sectionSettings?.showAddress || sectionSettings?.showLinkedin || sectionSettings?.showGitHub || sectionSettings?.showPortfolio) && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '8px',
            fontSize: '14px',
            color: '#000',
            marginBottom: '16px',
          }}
        >
          {/* Phone */}
          {sectionSettings?.showPhone && (
          <>
            <span
              contentEditable
              suppressContentEditableWarning
              spellCheck={false}
              onBlur={(e) => handleFieldBlur('phone', e)}
              onFocus={(e) => handleFieldFocus('phone', e)}
              onInput={(e) => handleFieldInput('phone', e)}
              data-placeholder="+1 (555) 000-0000"
              style={{
                outline: 'none',
                cursor: 'text',
                minWidth: '120px',
                position: 'relative',
              }}
            >
              {personalInformation?.phone || ''}
            </span>
            {(sectionSettings?.showEmail || sectionSettings?.showAddress || sectionSettings?.showLinkedin || sectionSettings?.showGitHub || sectionSettings?.showPortfolio) && (
              <span style={{ margin: '0 4px' }}>|</span>
            )}
          </>
          )}

          {/* Email */}
          {sectionSettings?.showEmail && (
          <>
            <span
              contentEditable
              suppressContentEditableWarning
              spellCheck={false}
              onBlur={(e) => handleFieldBlur('email', e)}
              onFocus={(e) => handleFieldFocus('email', e)}
              onInput={(e) => handleFieldInput('email', e)}
              data-placeholder="hello@reallygreatsite.com"
              style={{
                outline: 'none',
                cursor: 'text',
                minWidth: '180px',
                position: 'relative',
              }}
            >
              {personalInformation?.email || ''}
            </span>
            {(sectionSettings?.showAddress || sectionSettings?.showLinkedin || sectionSettings?.showGitHub || sectionSettings?.showPortfolio) && (
              <span style={{ margin: '0 4px' }}>|</span>
            )}
          </>
          )}

          {/* Address */}
          {sectionSettings?.showAddress && (
          <>
            <span
              contentEditable
              suppressContentEditableWarning
              spellCheck={false}
              onBlur={(e) => handleFieldBlur('address', e)}
              onFocus={(e) => handleFieldFocus('address', e)}
              onInput={(e) => handleFieldInput('address', e)}
              data-placeholder="123 Anywhere St., Any City"
              style={{
                outline: 'none',
                cursor: 'text',
                minWidth: '150px',
                position: 'relative',
              }}
            >
              {personalInformation?.address || ''}
            </span>
            {(sectionSettings?.showLinkedin || sectionSettings?.showGitHub || sectionSettings?.showPortfolio) && (
              <span style={{ margin: '0 4px' }}>|</span>
            )}
          </>
          )}

          {/* LinkedIn */}
          {sectionSettings?.showLinkedin && (
          <>
            <span
              contentEditable
              suppressContentEditableWarning
              spellCheck={false}
              onBlur={(e) => handleFieldBlur('linkedin', e)}
              onFocus={(e) => handleFieldFocus('linkedin', e)}
              onInput={(e) => handleFieldInput('linkedin', e)}
              data-placeholder="linkedin.com/in/username"
              style={{
                outline: 'none',
                cursor: 'text',
                minWidth: '150px',
                position: 'relative',
              }}
            >
              {personalInformation?.linkedin || ''}
            </span>
            {(sectionSettings?.showGitHub || sectionSettings?.showPortfolio) && (
              <span style={{ margin: '0 4px' }}>|</span>
            )}
          </>
          )}

          {/* GitHub */}
          {sectionSettings?.showGitHub && (
          <>
            <span
              contentEditable
              suppressContentEditableWarning
              spellCheck={false}
              onBlur={(e) => handleFieldBlur('github', e)}
              onFocus={(e) => handleFieldFocus('github', e)}
              onInput={(e) => handleFieldInput('github', e)}
              data-placeholder="github.com/username"
              style={{
                outline: 'none',
                cursor: 'text',
                minWidth: '130px',
                position: 'relative',
              }}
            >
              {personalInformation?.github || ''}
            </span>
            {sectionSettings?.showPortfolio && (
              <span style={{ margin: '0 4px' }}>|</span>
            )}
          </>
          )}

          {/* Portfolio */}
          {sectionSettings?.showPortfolio && (
          <span
            contentEditable
            suppressContentEditableWarning
            spellCheck={false}
            onBlur={(e) => handleFieldBlur('portfolio', e)}
            onFocus={(e) => handleFieldFocus('portfolio', e)}
            onInput={(e) => handleFieldInput('portfolio', e)}
            data-placeholder="www.portfolio.com"
            style={{
              outline: 'none',
              cursor: 'text',
              minWidth: '130px',
              position: 'relative',
            }}
          >
            {personalInformation?.portfolio || ''}
          </span>
          )}
        </div>
        )}

        {/* Horizontal Line Separator */}
        <div
          style={{
            width: '100%',
            height: '2px',
            backgroundColor: '#000',
            marginTop: '16px',
          }}
        />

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

PersonalInformation.displayName = 'Temp10PersonalInformation';

export default PersonalInformation;