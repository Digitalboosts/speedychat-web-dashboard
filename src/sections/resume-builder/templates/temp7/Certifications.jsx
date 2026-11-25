import React, { useState, useEffect, useCallback, forwardRef, useImperativeHandle, useRef } from 'react';
import { Box } from '@mui/material';
import { useResumeData } from '../../context/ResumeContext';
import SectionWrapper from '../../components/SectionWrapper';

const Certifications = forwardRef(({ certificationsList: certificationsData, sectionNames, sectionStyle, templateId = 'temp7', originalData }, ref) => {
  const {
    updateCertifications,
    updateField,
    resumeData,
    setSelectedSection,
    setResumeData,
    selectedSection,
  } = useResumeData();

  // Get section settings from context
  const sectionSettings = resumeData?.certificationsSectionSettings || {
    showName: true,
    showIssuer: true,
    showDate: true,
    showDescription: true,
  };

  const [certifications, setCertifications] = useState(certificationsData || []);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [removed, setRemoved] = useState(false);
  const [isLocalUpdate, setIsLocalUpdate] = useState(false);
  const headingRef = useRef(null);
  const entryRefs = useRef([]);

  // Sync state when certificationsData prop changes - but only when necessary
  useEffect(() => {
    // Don't sync if we're in the middle of a local update
    if (isLocalUpdate) {
      setIsLocalUpdate(false);
      return;
    }

    // Only sync if the certificationsData prop exists and is meaningfully different
    if (certificationsData) {
      // If local state is empty but prop has data, sync
      if (certifications.length === 0 && certificationsData.length > 0) {
        setCertifications(certificationsData);
        setRemoved(false);
        setActiveIndex(-1);
      }
      // Or if the arrays are meaningfully different
      else if (certificationsData.length !== certifications.length ||
               !certificationsData.every((cert, idx) => cert === certifications[idx])) {
        setCertifications(certificationsData);
      }
    }
  }, [certificationsData, isLocalUpdate]);

  // Clear activeIndex when section is deselected
  useEffect(() => {
    if (selectedSection !== 'certifications') {
      setActiveIndex(-1);
    }
  }, [selectedSection]);

  const persist = (nextCertifications) => {
    setIsLocalUpdate(true);
    updateCertifications(nextCertifications);
  };

  const handleSectionHeadingBlur = (e) => {
    const newHeading = e.target.textContent || e.target.innerHTML;
    const currentSectionNames = resumeData?.sectionName || {};
    const updatedSectionNames = {
      ...currentSectionNames,
      certifications: newHeading,
    };
    updateField('sectionName', updatedSectionNames);
  };

  const handleSectionHeadingClick = (e) => {
    e.stopPropagation();
    setActiveIndex(-1);
    setSelectedSection('certifications');
  };

  const handleEntryClick = (index, e) => {
    e.stopPropagation();
    setActiveIndex(index);
    setSelectedSection('certifications');
  };

  const handleFieldBlur = (index, field, e) => {
    const newValue = e.target.textContent || e.target.innerText || '';
    const updatedCertifications = [...certifications];
    updatedCertifications[index] = {
      ...updatedCertifications[index],
      [field]: newValue,
    };
    setCertifications(updatedCertifications);
    persist(updatedCertifications);
  };

  // Toolbar functions for SectionWrapper compatibility
  const addEntry = () => {
    if (removed) {
      setRemoved(false);
      const newCertifications = [
        {
          name: '',
          issuer: '',
          date: '',
          description: '',
        },
      ];
      setCertifications(newCertifications);
      persist(newCertifications);
      setActiveIndex(0);
      return;
    }

    const newCertification = {
      name: '',
      issuer: '',
      date: '',
      description: '',
    };
    const updatedCertifications = [...certifications, newCertification];
    setCertifications(updatedCertifications);
    persist(updatedCertifications);
    setActiveIndex(updatedCertifications.length - 1);
  };

  const deleteEntry = () => {
    if (activeIndex === -1) {
      setResumeData((resumeData) => {
        const { certifications, ...restData } = resumeData;
        return restData;
      });
      setRemoved(true);
      setSelectedSection(null);
      return;
    }

    if (!certifications.length) return;
    const updatedCertifications = certifications.filter((_, i) => i !== activeIndex);
    setCertifications(updatedCertifications);
    persist(updatedCertifications);
    setActiveIndex(Math.max(0, activeIndex - (activeIndex === certifications.length - 1 ? 1 : 0)));
  };

  const moveUp = () => {
    if (activeIndex <= 0) return;
    const newIndex = activeIndex - 1;
    const updatedCertifications = [...certifications];
    [updatedCertifications[activeIndex - 1], updatedCertifications[activeIndex]] = [
      updatedCertifications[activeIndex],
      updatedCertifications[activeIndex - 1],
    ];
    setCertifications(updatedCertifications);
    persist(updatedCertifications);
    setActiveIndex(newIndex);
  };

  const moveDown = () => {
    if (activeIndex >= certifications.length - 1) return;
    const newIndex = activeIndex + 1;
    const updatedCertifications = [...certifications];
    [updatedCertifications[activeIndex + 1], updatedCertifications[activeIndex]] = [
      updatedCertifications[activeIndex],
      updatedCertifications[activeIndex + 1],
    ];
    setCertifications(updatedCertifications);
    persist(updatedCertifications);
    setActiveIndex(newIndex);
  };

  useImperativeHandle(
    ref,
    () => ({
      addEntry,
      deleteEntry,
      moveUp,
      moveDown,
      activeIndex,
      entriesCount: certifications.length,
      hasEntries: certifications.length > 0 && !removed,
      canMoveUp: activeIndex > 0 && activeIndex !== -1,
      canMoveDown: activeIndex < certifications.length - 1 && activeIndex !== -1,
      getToolbarAnchor: () => {
        if (activeIndex === -1) return headingRef.current;
        return entryRefs.current[activeIndex] || null;
      },
      entryRefs: entryRefs.current,
      getEntryText: (idx) => {
        if (typeof idx !== 'number' || idx < 0 || idx >= certifications.length) return '';
        const node = entryRefs.current[idx];
        if (!node) return '';
        return node.textContent || '';
      },
      improveWritingEntry: async (idx, data) => {
        if (typeof idx !== 'number' || idx < 0 || idx >= certifications.length) return;
        if (!data || typeof data.text !== 'string') return;
        const updated = [...certifications];
        updated[idx] = { ...updated[idx], description: data.text };
        setCertifications(updated);
        persist(updated);
      },
    }),
    [activeIndex, certifications, removed]
  );

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  if ((!certifications || certifications.length === 0) && selectedSection !== 'certifications') {
    return null;
  }

  // Calculate effective settings - show all fields if any entry is completely empty
  const allFieldsEmpty = certifications.some(cert =>
    !cert.name?.trim() &&
    !cert.issuer?.trim() &&
    !cert.date?.trim() &&
    !cert.description?.trim()
  );
  
  const effectiveSectionSettings = allFieldsEmpty
    ? {
        showName: true,
        showIssuer: true,
        showDate: true,
        showDescription: true,
      }
    : sectionSettings;

  return (
    <SectionWrapper
      key={`certifications-${JSON.stringify(sectionSettings)}`}
      sectionKey="certifications"
      toolbar={{
        add: addEntry,
        delete: deleteEntry,
        moveUp: moveUp,
        moveDown: moveDown,
        settingsOptions: [
          { key: 'showName', label: 'Name' },
          { key: 'showIssuer', label: 'Issuer' },
          { key: 'showDate', label: 'Date' },
          { key: 'showDescription', label: 'Description' },
        ],
        onSettingsChange: (nextSettings) => {
          updateField('certificationsSectionSettings', nextSettings);
        },
        initialSettingsValues: {
          showName: sectionSettings.showName !== false,
          showIssuer: sectionSettings.showIssuer !== false,
          showDate: sectionSettings.showDate !== false,
          showDescription: sectionSettings.showDescription !== false,
        },
      }}
      childRef={ref}
    >
      <section
        data-section="certifications"
        style={{
          position: 'relative',
          width: '100%',
          backgroundColor: 'transparent',
          marginBottom: 30
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            marginBottom: 12,
            marginTop: 0,
            width: '100%'
          }}
        >
          <h3
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: '#2B8A8A',
              textTransform: 'none',
              margin: 0,
              padding: 0,
            }}
          >
            <span
              ref={headingRef}
              contentEditable
              suppressContentEditableWarning
              onClick={handleSectionHeadingClick}
              onBlur={handleSectionHeadingBlur}
              data-placeholder="CERTIFICATIONS"
              style={{ outline: 'none', display: 'inline-block' }}
            >
              {sectionNames?.certifications || 'CERTIFICATIONS'}
            </span>
          </h3>
          <div style={{ flex: 1, height: 2, backgroundColor: '#2B8A8A', opacity: 0.95 }} />
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 5 }}>
          {certifications.map((certification, index) => (
            <div
              key={index}
              ref={el => entryRefs.current[index] = el}
              onClick={(e) => handleEntryClick(index, e)}
              style={{
                cursor: 'pointer',
                outline: 'none',
                border: activeIndex === index ? '2px solid #2B8A8A' : '2px solid transparent',
                background: activeIndex === index ? 'rgba(43, 138, 138, 0.05)' : 'transparent',
                margin: 0,
                transition: 'all 0.12s ease',
                borderRadius: 4,
                width: '100%',
                boxSizing: 'border-box',
                padding: 8,
              }}
            >
              {/* Certification Name and Issuer Row */}
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 4, gap: 8 }}>
                {effectiveSectionSettings.showName !== false && (
                  <div
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleFieldBlur(index, 'name', e)}
                    style={{
                      fontFamily: 'Arial, sans-serif',
                      fontSize: 14,
                      color: '#333',
                      fontWeight: 'bold',
                      minHeight: 20,
                      outline: 'none',
                      cursor: 'text',
                      padding: '2px 4px',
                      border: 'none',
                      background: 'transparent',
                    }}
                    data-placeholder="Certification Name"
                  >
                    {certification.name}
                  </div>
                )}
                
                {effectiveSectionSettings.showName !== false && effectiveSectionSettings.showIssuer !== false && (
                  <span style={{ color: '#333', fontSize: 14 }}>•</span>
                )}
                
                {effectiveSectionSettings.showIssuer !== false && (
                  <div
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleFieldBlur(index, 'issuer', e)}
                    style={{
                      fontFamily: 'Arial, sans-serif',
                      fontSize: 14,
                      color: '#333',
                      minHeight: 20,
                      outline: 'none',
                      cursor: 'text',
                      flex: 1,
                      padding: '2px 4px',
                      border: 'none',
                      background: 'transparent',
                    }}
                    data-placeholder="Issuing Organization"
                  >
                    {certification.issuer}
                  </div>
                )}
                
                {effectiveSectionSettings.showDate !== false && (
                  <div
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleFieldBlur(index, 'date', e)}
                    style={{
                      fontFamily: 'Arial, sans-serif',
                      fontSize: 13,
                      color: '#666',
                      minHeight: 18,
                      outline: 'none',
                      cursor: 'text',
                      minWidth: 80,
                      textAlign: 'right',
                      padding: '2px 4px',
                      border: 'none',
                      background: 'transparent',
                    }}
                    data-placeholder="Date"
                  >
                    {certification.date}
                  </div>
                )}
              </div>

              {/* Description */}
              {effectiveSectionSettings.showDescription !== false && (
                <div
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => handleFieldBlur(index, 'description', e)}
                  style={{
                    fontFamily: 'Arial, sans-serif',
                    fontSize: 13,
                    color: '#333',
                    lineHeight: 1.6,
                    minHeight: 20,
                    outline: 'none',
                    cursor: 'text',
                    padding: '4px',
                    border: 'none',
                    background: 'transparent',
                    textAlign: 'justify',
                  }}
                  data-placeholder="Certification description or key skills gained..."
                >
                  {certification.description}
                </div>
              )}
            </div>
          ))}
        </div>
        <style>{`
          [data-placeholder]:empty:before { 
            content: attr(data-placeholder); 
            color: #888; 
            pointer-events: none; 
            font-style: italic;
          }
        `}</style>
      </section>
    </SectionWrapper>
  );
});

Certifications.displayName = 'Temp7Certifications';

export default Certifications;