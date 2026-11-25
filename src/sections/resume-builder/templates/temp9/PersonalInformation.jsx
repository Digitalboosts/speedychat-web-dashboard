import React, { useState, useRef, useImperativeHandle, forwardRef, useEffect } from 'react';
import { useResumeData } from '../../context/ResumeContext';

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

  const [activeIndex, setActiveIndex] = useState(-1);
  const [editingField, setEditingField] = useState(null);
  const [removed, setRemoved] = useState(false);
  const headingRef = useRef(null);
  const entryRefs = useRef([]);

  // Ensure we always have a personal info object
  const safePersonalInfo = personalInformation || {};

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
    const updated = { ...safePersonalInfo, [field]: newValue };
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
      const fields = ['firstName', 'lastName', 'jobTitle', 'email', 'phone', 'address'];
      const field = fields[idx];
      if (field) {
        const updatedPersonalInfo = {
          ...safePersonalInfo,
          [field]: data.text,
        };
        persist(updatedPersonalInfo);
      }
    },
  }), [activeIndex, removed, safePersonalInfo]);

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  return (
    <section
      data-section="personalInformation"
      style={{
        position: 'relative',
        ...sectionStyle,
        paddingTop: 0,
        paddingBottom: 30,
        margin: '0',
        border: 'none'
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

      {/* Main Content - ANAISHA PARVATI Design */}
      <div style={{ width: '100%', textAlign: 'center', paddingTop: 40 }}>
        
        {/* Full Name - Large, Bold, Centered */}
        <div style={{
          textAlign: 'center',
          marginBottom: 10
        }}>
          <h1
            ref={el => entryRefs.current[0] = el}
            contentEditable={true}
            suppressContentEditableWarning
            spellCheck={false}
            onBlur={(e) => {
              const fullName = e.target.textContent?.trim() || '';
              const names = fullName.split(' ');
              const firstName = names[0] || '';
              const lastName = names.slice(1).join(' ') || '';
              const updated = { ...safePersonalInfo, firstName, lastName };
              persist(updated);
            }}
            onClick={() => handleFieldClick('fullName')}
            data-placeholder="ANAISHA PARVATI"
            style={{
              outline: 'none',
              fontSize: 48,
              fontWeight: 900,
              color: '#000',
              textTransform: 'uppercase',
              letterSpacing: 8,
              margin: 0,
              padding: '4px 8px',
              backgroundColor: editingField === 'fullName' ? 'rgba(0, 0, 0, 0.05)' : 'transparent',
              borderRadius: '4px',
              lineHeight: 1.1,
              fontFamily: 'Arial, sans-serif',
              minHeight: '1em',
              cursor: 'text'
            }}
          >
            {safePersonalInfo?.firstName && safePersonalInfo?.lastName 
              ? `${safePersonalInfo.firstName} ${safePersonalInfo.lastName}`
              : safePersonalInfo?.firstName || ''}
          </h1>
        </div>

        {/* Job Title - Centered, Smaller */}
        <div style={{
          textAlign: 'center',
          marginBottom: 35
        }}>
          <h2
            ref={el => entryRefs.current[1] = el}
            contentEditable={true}
            suppressContentEditableWarning
            spellCheck={false}
            onBlur={(e) => handleFieldBlur('jobTitle', e)}
            onClick={() => handleFieldClick('jobTitle')}
            data-placeholder="HEAD MANAGER"
            style={{
              outline: 'none',
              fontSize: 16,
              fontWeight: 400,
              color: '#666',
              textTransform: 'uppercase',
              letterSpacing: 4,
              margin: 0,
              padding: '4px 8px',
              backgroundColor: editingField === 'jobTitle' ? 'rgba(0, 0, 0, 0.05)' : 'transparent',
              borderRadius: '4px',
              lineHeight: 1.3,
              fontFamily: 'Arial, sans-serif',
              minHeight: '1em',
              cursor: 'text'
            }}
          >
            {safePersonalInfo?.jobTitle || ''}
          </h2>
        </div>

        {/* Top Horizontal Line */}
        <div style={{
          height: '2px',
          background: '#000',
          margin: '0 0 25px 0',
          width: '100%'
        }} />

        {/* Contact Information Row */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '60px',
          fontSize: 12,
          color: '#333',
          width: '100%',
          flexWrap: 'wrap',
          marginBottom: 25,
          fontFamily: 'Arial, sans-serif',
          fontWeight: 400
        }}>
          
          {/* Phone */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 16, color: '#000' }}>📞</span>
            <span
              ref={el => entryRefs.current[2] = el}
              contentEditable={true}
              suppressContentEditableWarning
              spellCheck={false}
              onBlur={(e) => handleFieldBlur('phone', e)}
              onClick={() => handleFieldClick('phone')}
              data-placeholder="+123-456-7890"
              style={{
                outline: 'none',
                minHeight: '1em',
                backgroundColor: editingField === 'phone' ? 'rgba(0, 0, 0, 0.05)' : 'transparent',
                padding: '4px 6px',
                borderRadius: '4px',
                cursor: 'text'
              }}
            >
              {safePersonalInfo?.phone || ''}
            </span>
          </div>

          {/* Address */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 16, color: '#000' }}>📍</span>
            <span
              ref={el => entryRefs.current[3] = el}
              contentEditable={true}
              suppressContentEditableWarning
              spellCheck={false}
              onBlur={(e) => handleFieldBlur('address', e)}
              onClick={() => handleFieldClick('address')}
              data-placeholder="123 Anywhere Street., Any City"
              style={{
                outline: 'none',
                minHeight: '1em',
                backgroundColor: editingField === 'address' ? 'rgba(0, 0, 0, 0.05)' : 'transparent',
                padding: '4px 6px',
                borderRadius: '4px',
                cursor: 'text'
              }}
            >
              {safePersonalInfo?.address || ''}
            </span>
          </div>

          {/* Email */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 16, color: '#000' }}>✉️</span>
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
                minHeight: '1em',
                backgroundColor: editingField === 'email' ? 'rgba(0, 0, 0, 0.05)' : 'transparent',
                padding: '4px 6px',
                borderRadius: '4px',
                cursor: 'text'
              }}
            >
              {safePersonalInfo?.email || ''}
            </span>
          </div>
        </div>

        {/* Bottom Horizontal Line */}
        <div style={{
          height: '2px',
          background: '#000',
          margin: '0',
          width: '100%'
        }} />
      </div>

      {/* Placeholder styling */}
      <style>{`
        [data-placeholder]:empty:before { 
          content: attr(data-placeholder); 
          color: #999; 
          pointer-events: none; 
          font-style: italic;
          opacity: 0.7;
        }
      `}</style>
    </section>
  );
});

PersonalInformation.displayName = 'Temp9PersonalInformation';

export default PersonalInformation;