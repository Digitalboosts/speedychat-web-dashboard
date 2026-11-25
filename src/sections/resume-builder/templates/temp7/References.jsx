import React, { useState, useEffect, useCallback, forwardRef, useImperativeHandle, useRef } from 'react';
import { Box } from '@mui/material';
import { useResumeData } from '../../context/ResumeContext';
import SectionWrapper from '../../components/SectionWrapper';

const References = forwardRef(({ references: referencesList, sectionNames, sectionStyle, templateId = 'temp7', originalData }, ref) => {
  const {
    updateReferences,
    updateField,
    resumeData,
    setSelectedSection,
    setResumeData,
    selectedSection,
  } = useResumeData();

  // Get section settings from context
  const sectionSettings = resumeData?.referencesSectionSettings || {
    showName: true,
    showPosition: true,
    showCompany: true,
    showContact: true,
  };

  const [references, setReferences] = useState(referencesList || []);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [removed, setRemoved] = useState(false);
  const [isLocalUpdate, setIsLocalUpdate] = useState(false);
  const headingRef = useRef(null);
  const entryRefs = useRef([]);

  // Sync state when referencesList prop changes - but only when necessary
  useEffect(() => {
    // Don't sync if we're in the middle of a local update
    if (isLocalUpdate) {
      setIsLocalUpdate(false);
      return;
    }

    // Only sync if the referencesList prop exists and is meaningfully different
    if (referencesList) {
      // If local state is empty but prop has data, sync
      if (references.length === 0 && referencesList.length > 0) {
        setReferences(referencesList);
        setRemoved(false);
        setActiveIndex(-1);
      }
      // Or if the arrays are meaningfully different
      else if (referencesList.length !== references.length ||
               !referencesList.every((ref, idx) => ref === references[idx])) {
        setReferences(referencesList);
      }
    }
  }, [referencesList, isLocalUpdate]);

  // Clear activeIndex when section is deselected
  useEffect(() => {
    if (selectedSection !== 'references') {
      setActiveIndex(-1);
    }
  }, [selectedSection]);

  const persist = (nextReferences) => {
    setIsLocalUpdate(true);
    updateReferences(nextReferences);
  };

  const handleSectionHeadingBlur = (e) => {
    const newHeading = e.target.textContent || e.target.innerHTML;
    const currentSectionNames = resumeData?.sectionName || {};
    const updatedSectionNames = {
      ...currentSectionNames,
      references: newHeading,
    };
    updateField('sectionName', updatedSectionNames);
  };

  const handleSectionHeadingClick = (e) => {
    e.stopPropagation();
    setActiveIndex(-1);
    setSelectedSection('references');
  };

  const handleEntryClick = (index, e) => {
    e.stopPropagation();
    setActiveIndex(index);
    setSelectedSection('references');
  };

  const handleFieldBlur = (index, field, e) => {
    const newValue = e.target.textContent || e.target.innerText || '';
    const updatedReferences = [...references];
    updatedReferences[index] = {
      ...updatedReferences[index],
      [field]: newValue,
    };
    setReferences(updatedReferences);
    persist(updatedReferences);
  };

  // Toolbar functions for SectionWrapper compatibility
  const addEntry = () => {
    if (removed) {
      setRemoved(false);
      const newReferences = [
        {
          name: '',
          position: '',
          company: '',
          contact: '',
        },
      ];
      setReferences(newReferences);
      persist(newReferences);
      setActiveIndex(0);
      return;
    }

    const newReference = {
      name: '',
      position: '',
      company: '',
      contact: '',
    };
    const updatedReferences = [...references, newReference];
    setReferences(updatedReferences);
    persist(updatedReferences);
    setActiveIndex(updatedReferences.length - 1);
  };

  const deleteEntry = () => {
    if (activeIndex === -1) {
      setResumeData((resumeData) => {
        const { references, ...restData } = resumeData;
        return restData;
      });
      setRemoved(true);
      setSelectedSection(null);
      return;
    }

    if (!references.length) return;
    const updatedReferences = references.filter((_, i) => i !== activeIndex);
    setReferences(updatedReferences);
    persist(updatedReferences);
    setActiveIndex(Math.max(0, activeIndex - (activeIndex === references.length - 1 ? 1 : 0)));
  };

  const moveUp = () => {
    if (activeIndex <= 0) return;
    const newIndex = activeIndex - 1;
    const updatedReferences = [...references];
    [updatedReferences[activeIndex - 1], updatedReferences[activeIndex]] = [
      updatedReferences[activeIndex],
      updatedReferences[activeIndex - 1],
    ];
    setReferences(updatedReferences);
    persist(updatedReferences);
    setActiveIndex(newIndex);
  };

  const moveDown = () => {
    if (activeIndex >= references.length - 1) return;
    const newIndex = activeIndex + 1;
    const updatedReferences = [...references];
    [updatedReferences[activeIndex + 1], updatedReferences[activeIndex]] = [
      updatedReferences[activeIndex],
      updatedReferences[activeIndex + 1],
    ];
    setReferences(updatedReferences);
    persist(updatedReferences);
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
      entriesCount: references.length,
      hasEntries: references.length > 0 && !removed,
      canMoveUp: activeIndex > 0 && activeIndex !== -1,
      canMoveDown: activeIndex < references.length - 1 && activeIndex !== -1,
      getToolbarAnchor: () => {
        if (activeIndex === -1) return headingRef.current;
        return entryRefs.current[activeIndex] || null;
      },
      entryRefs: entryRefs.current,
      getEntryText: (idx) => {
        if (typeof idx !== 'number' || idx < 0 || idx >= references.length) return '';
        const node = entryRefs.current[idx];
        if (!node) return '';
        return node.textContent || '';
      },
      improveWritingEntry: async (idx, data) => {
        if (typeof idx !== 'number' || idx < 0 || idx >= references.length) return;
        if (!data || typeof data.text !== 'string') return;
        const updated = [...references];
        updated[idx] = { ...updated[idx], contact: data.text };
        setReferences(updated);
        persist(updated);
      },
    }),
    [activeIndex, references, removed]
  );

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  if ((!references || references.length === 0) && selectedSection !== 'references') {
    return null;
  }

  // Calculate effective settings - show all fields if any entry is completely empty
  const allFieldsEmpty = references.some(ref =>
    !ref.name?.trim() &&
    !ref.position?.trim() &&
    !ref.company?.trim() &&
    !ref.contact?.trim()
  );
  
  const effectiveSectionSettings = allFieldsEmpty
    ? {
        showName: true,
        showPosition: true,
        showCompany: true,
        showContact: true,
      }
    : sectionSettings;

  return (
    <SectionWrapper
      key={`references-${JSON.stringify(sectionSettings)}`}
      sectionKey="references"
      toolbar={{
        add: addEntry,
        delete: deleteEntry,
        moveUp: moveUp,
        moveDown: moveDown,
        settingsOptions: [
          { key: 'showName', label: 'Name' },
          { key: 'showPosition', label: 'Position' },
          { key: 'showCompany', label: 'Company' },
          { key: 'showContact', label: 'Contact' },
        ],
        onSettingsChange: (nextSettings) => {
          updateField('referencesSectionSettings', nextSettings);
        },
        initialSettingsValues: {
          showName: sectionSettings.showName !== false,
          showPosition: sectionSettings.showPosition !== false,
          showCompany: sectionSettings.showCompany !== false,
          showContact: sectionSettings.showContact !== false,
        },
      }}
      childRef={ref}
    >
      <section
        data-section="references"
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
              data-placeholder="REFERENCES"
              style={{ outline: 'none', display: 'inline-block' }}
            >
              {sectionNames?.references || 'REFERENCES'}
            </span>
          </h3>
          <div style={{ flex: 1, height: 2, backgroundColor: '#2B8A8A', opacity: 0.95 }} />
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 5 }}>
          {references.map((reference, index) => (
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
              {/* Name */}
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
                    marginBottom: 4,
                    padding: '2px 4px',
                    border: 'none',
                    background: 'transparent',
                  }}
                  data-placeholder="Reference Name"
                >
                  {reference.name}
                </div>
              )}

              {/* Position and Company Row */}
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 4, gap: 8 }}>
                {effectiveSectionSettings.showPosition !== false && (
                  <div
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleFieldBlur(index, 'position', e)}
                    style={{
                      fontFamily: 'Arial, sans-serif',
                      fontSize: 13,
                      color: '#666',
                      minHeight: 18,
                      outline: 'none',
                      cursor: 'text',
                      padding: '2px 4px',
                      border: 'none',
                      background: 'transparent',
                    }}
                    data-placeholder="Position"
                  >
                    {reference.position}
                  </div>
                )}
                
                {effectiveSectionSettings.showPosition !== false && effectiveSectionSettings.showCompany !== false && (
                  <span style={{ color: '#666', fontSize: 13 }}>•</span>
                )}
                
                {effectiveSectionSettings.showCompany !== false && (
                  <div
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleFieldBlur(index, 'company', e)}
                    style={{
                      fontFamily: 'Arial, sans-serif',
                      fontSize: 13,
                      color: '#666',
                      minHeight: 18,
                      outline: 'none',
                      cursor: 'text',
                      flex: 1,
                      padding: '2px 4px',
                      border: 'none',
                      background: 'transparent',
                    }}
                    data-placeholder="Company"
                  >
                    {reference.company}
                  </div>
                )}
              </div>

              {/* Contact Information */}
              {effectiveSectionSettings.showContact !== false && (
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleFieldBlur(index, 'contact', e)}
                    style={{
                      fontFamily: 'Arial, sans-serif',
                      fontSize: 13,
                      color: '#333',
                      minHeight: 18,
                      outline: 'none',
                      cursor: 'text',
                      padding: '2px 4px',
                      border: 'none',
                      background: 'transparent',
                    }}
                    data-placeholder="Email or Phone"
                  >
                    {reference.contact}
                  </div>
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

References.displayName = 'Temp7References';

export default References;