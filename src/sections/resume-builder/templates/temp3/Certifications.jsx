import React, {
  forwardRef,
  useRef,
  useState,
  useEffect,
  useCallback,
  useImperativeHandle
} from 'react';
import { useResumeData } from '../../context/ResumeContext';
import SectionWrapper from '../../components/SectionWrapper';
import DateRangeDisplay from 'src/components/DatePicker/DateRangeDisplay';
import { toast } from 'sonner';

const Certifications = forwardRef(({ sectionNames, certificationsList, projectsList, sectionStyle, templateId = 'temp3', originalData, heading }, ref) => {
  const { updateCertifications, setSelectedSection, setResumeData, selectedSection, resumeData, updateField } = useResumeData();
  const entryRefs = useRef([]);
  const headingRef = useRef(null);
  
  // Handle both projectsList and certificationsList props for compatibility
  const certificationsData = certificationsList || projectsList;
  
  // Get section settings from context - exact same as sections/certifications.jsx
  const sectionSettings = resumeData?.certificationsSectionSettings || {
    showName: true,
    showAuthority: true,
    showDate: true,
    showDescription: true,
  };
  
  const [certifications, setCertifications] = useState(certificationsData || []);
  const [removed, setRemoved] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isLocalUpdate, setIsLocalUpdate] = useState(false);

  // Auto-update settings based on content - exact same as sections/certifications.jsx
  const autoUpdateSettings = () => {
    if (!certifications.length) return;

    // Check which fields have actual content
    const hasValues = {
      showName: certifications.some(cert => cert.name?.trim()),
      showAuthority: certifications.some(cert => cert.authority?.trim()),
      showDate: certifications.some(cert => cert.startDate?.trim() || cert.endDate?.trim()),
      showDescription: certifications.some(cert => cert.description?.trim()),
    };

    const updatedSettings = { ...sectionSettings };
    let hasChanges = false;

    Object.keys(hasValues).forEach(key => {
      // Auto-disable toggle if field is empty
      if (!hasValues[key] && sectionSettings[key] !== false) {
        updatedSettings[key] = false;
        hasChanges = true;
      }
    });

    if (hasChanges) {
      updateField('certificationsSectionSettings', updatedSettings);
    }
  };

  // Sync state when certificationsData prop changes - exact same as sections/certifications.jsx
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
      // If prop becomes empty, handle removal
      else if (certificationsData.length === 0 && certifications.length > 0) {
        setCertifications([]);
        setRemoved(true);
        setActiveIndex(-1);
      }
    }
  }, [certificationsData, isLocalUpdate]);

  // Auto-update settings when certifications change
  useEffect(() => {
    if (certifications.length > 0) {
      autoUpdateSettings();
    }
  }, [certifications]);

  useEffect(() => {
    if (selectedSection !== 'certifications') {
      setActiveIndex(-1);
    }
  }, [selectedSection]);

  const persist = (nextCertifications) => {
    setIsLocalUpdate(true);
    updateCertifications(nextCertifications);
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

  const handleDateChange = (index, field, value) => {
    const updatedCertifications = [...certifications];
    updatedCertifications[index] = {
      ...updatedCertifications[index],
      [field]: value,
    };
    setCertifications(updatedCertifications);
    persist(updatedCertifications);
  };

  const handlePresentChange = (index, isPresent) => {
    const updatedCertifications = [...certifications];
    updatedCertifications[index] = {
      ...updatedCertifications[index],
      endDate: isPresent ? 'Present' : '',
      isPresent: isPresent,
    };
    setCertifications(updatedCertifications);
    persist(updatedCertifications);
  };

  const handleEntryClick = (idx, e) => {
    e.stopPropagation();
    setActiveIndex(idx);
    setSelectedSection('certifications');
  };

  const handleSectionHeadingClick = (e) => {
    e.stopPropagation();
    setActiveIndex(-1);
    setSelectedSection('certifications');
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

  // Toolbar functions for SectionWrapper compatibility - exact same as sections/certifications.jsx
  const addEntry = () => {
    if (removed) {
      setRemoved(false);
      const newCertifications = [{
        name: '',
        authority: '',
        startDate: '',
        endDate: '',
        isPresent: false,
        description: ''
      }];
      setCertifications(newCertifications);
      persist(newCertifications);
      setActiveIndex(0);
      return;
    }

    const newCertification = {
      name: '',
      authority: '',
      startDate: '',
      endDate: '',
      isPresent: false,
      description: ''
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
      setSelectedSection(null); // Clear selection when section is deleted
      return;
    }

    if (certifications.length === 1) {
      setResumeData((resumeData) => {
        const { certifications, ...restData } = resumeData;
        return restData;
      });
      setRemoved(true);
      setSelectedSection(null); // Clear selection when section is deleted
      return;
    }

    const updatedCertifications = certifications.filter((_, i) => i !== activeIndex);
    const newIndex = Math.max(0, activeIndex - (activeIndex === certifications.length - 1 ? 1 : 0));
    setCertifications(updatedCertifications);
    persist(updatedCertifications);
    setActiveIndex(newIndex);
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

  // Imperative API for SectionWrapper - exact same as sections/certifications.jsx
  useImperativeHandle(ref, () => ({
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
      if (activeIndex === -1) {
        return headingRef.current;
      } else if (activeIndex >= 0 && entryRefs.current[activeIndex]) {
        return entryRefs.current[activeIndex];
      }
      return null;
    },
    entryRefs: entryRefs.current,
    // Return plain text of a certification entry for AI operations
    getEntryText: (idx) => {
      if (typeof idx !== 'number' || idx < 0 || idx >= certifications.length) return '';
      const node = entryRefs.current[idx];
      if (!node) return '';
      return node.textContent || '';
    },
    // Allow AI to update a certification entry; prefills description
    improveWritingEntry: async (idx, data) => {
      if (typeof idx !== 'number' || idx < 0 || idx >= certifications.length) return;
      if (!data || typeof data.text !== 'string') return;
      const updated = [...certifications];
      updated[idx] = { ...updated[idx], description: data.text };
      setCertifications(updated);
      persist(updated);
    },
  }), [activeIndex, certifications, removed]);

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  // Check if any certification entry is completely empty - same as sections/certifications.jsx
  const allFieldsEmpty = certifications.some(cert =>
    !cert.name?.trim() &&
    !cert.authority?.trim() &&
    !cert.startDate?.trim() &&
    !cert.endDate?.trim() &&
    !cert.description?.trim()
  );
  
  // If any entry is completely empty, force all toggles ON for rendering
  const effectiveSectionSettings = allFieldsEmpty
    ? {
        showName: true,
        showAuthority: true,
        showDate: true,
        showDescription: true,
      }
    : sectionSettings;

  const accentGreen = sectionStyle?.primaryColor || '#2ca58d';
  const dividerColor = sectionStyle?.secondaryColor || '#2ca58d';
  const baseFontSize = sectionStyle?.fontSize || 14;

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
          { key: 'showAuthority', label: 'Authority' },
          { key: 'showDate', label: 'Date' },
          { key: 'showDescription', label: 'Description' },
        ],
        onSettingsChange: (nextSettings) => {
          updateField('certificationsSectionSettings', nextSettings);
        },
        initialSettingsValues: {
          showName: sectionSettings.showName !== false,
          showAuthority: sectionSettings.showAuthority !== false,
          showDate: sectionSettings.showDate !== false,
          showDescription: sectionSettings.showDescription !== false,
        },
      }}
      childRef={ref}
      styleOverrides={sectionStyle}
    >
      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '24px',
        width: '100%',
      }}>
        <div style={{ 
          width: '18%', 
          flexShrink: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start'
        }}>
          <span
            ref={headingRef}
            contentEditable
            suppressContentEditableWarning
            onBlur={handleSectionHeadingBlur}
            onClick={handleSectionHeadingClick}
            style={{
              color: accentGreen,
              fontWeight: 900,
              fontSize: 18,
              letterSpacing: 0.8,
              textTransform: 'uppercase',
              cursor: 'text',
              outline: 'none',
              border: 'none',
              background: 'transparent',
              padding: 0,
              marginTop: 10,
              marginBottom: 6,
              lineHeight: 1.2,
              width: '100%',
              textAlign: 'left',
              fontFamily: 'Arial, sans-serif',
            }}
            data-placeholder="CERTIFICATIONS"
          >
            {sectionNames?.certifications || 'CERTIFICATIONS'}
          </span>
        </div>

        <div style={{ 
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}>
          <div style={{
            width: '100%',
            height: 3,
            background: sectionStyle?.secondaryColor || dividerColor,
            borderRadius: 1,
            opacity: 0.9,
          }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {certifications.map((cert, idx) => (
              <div
                key={idx}
                ref={el => entryRefs.current[idx] = el}
                onClick={(e) => handleEntryClick(idx, e)}
                style={{
                  cursor: 'pointer',
                  outline: 'none',
                  border: activeIndex === idx ? `2px solid ${accentGreen}` : '2px solid transparent',
                  background: 'transparent',
                  margin: 0,
                  padding: activeIndex === idx ? '12px' : '0',
                  transition: 'all 0.12s ease',
                  borderRadius: 6,
                  backgroundColor: activeIndex === idx ? 'rgba(44, 165, 141, 0.08)' : 'transparent',
                  width: '100%',
                  boxSizing: 'border-box',
                }}
              >
                {/* Certification Name with Date - same line like sections folder */}
                {effectiveSectionSettings.showName !== false && (
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    marginBottom: '4px',
                  }}>
                    <span
                      data-field="name"
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) => handleFieldBlur(idx, 'name', e)}
                      style={{
                        fontSize: baseFontSize + 1,
                        fontWeight: 600,
                        color: '#333',
                        fontFamily: sectionStyle?.fontFamily || 'Inter, Arial, sans-serif',
                        cursor: 'text',
                        outline: 'none',
                        border: 'none',
                        background: 'transparent',
                        flex: 1,
                      }}
                      data-placeholder="Certification Name"
                    >
                      {cert.name || ''}
                    </span>
                    {effectiveSectionSettings.showDate !== false && (
                      <span style={{ 
                        marginLeft: 16, 
                        flexShrink: 0, 
                        fontSize: baseFontSize - 1,
                        color: '#777',
                      }}>
                        <DateRangeDisplay
                          startDate={cert.startDate}
                          endDate={cert.endDate}
                          onStartDateChange={(value) => handleDateChange(idx, 'startDate', value)}
                          onEndDateChange={(value) => handleDateChange(idx, 'endDate', value)}
                          onPresentChange={(isPresent) => handlePresentChange(idx, isPresent)}
                          isPresent={cert.isPresent}
                          fontSize="inherit"
                        />
                      </span>
                    )}
                  </div>
                )}
                
                {/* Authority */}
                {effectiveSectionSettings.showAuthority !== false && (
                  <div style={{ marginBottom: '4px' }}>
                    <span
                      data-field="authority"
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) => handleFieldBlur(idx, 'authority', e)}
                      style={{
                        fontSize: baseFontSize,
                        color: '#555',
                        fontFamily: sectionStyle?.fontFamily || 'Inter, Arial, sans-serif',
                        cursor: 'text',
                        outline: 'none',
                        border: 'none',
                        background: 'transparent',
                      }}
                      data-placeholder="Issuing Authority"
                    >
                      {cert.authority || ''}
                    </span>
                  </div>
                )}
                
                {/* Description */}
                {effectiveSectionSettings.showDescription !== false && (
                  <div
                    data-field="description"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleFieldBlur(idx, 'description', e)}
                    style={{
                      fontSize: baseFontSize - 1,
                      color: '#666',
                      lineHeight: 1.6,
                      fontFamily: sectionStyle?.fontFamily || 'Inter, Arial, sans-serif',
                      cursor: 'text',
                      outline: 'none',
                      border: 'none',
                      background: 'transparent',
                      marginTop: '4px',
                      minHeight: '20px',
                      textAlign: 'justify',
                    }}
                    data-placeholder="Certification description or details..."
                  >
                    {cert.description || ''}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        [data-placeholder]:empty:before { 
          content: attr(data-placeholder); 
          color: #888; 
          pointer-events: none;
        }
      `}</style>
    </SectionWrapper>
  );
});

Certifications.displayName = 'Temp3Certifications';

export default Certifications;