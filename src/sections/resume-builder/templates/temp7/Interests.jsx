import React, { useState, useEffect, useCallback, forwardRef, useImperativeHandle, useRef } from 'react';
import { Box } from '@mui/material';
import { useResumeData } from '../../context/ResumeContext';
import SectionWrapper from '../../components/SectionWrapper';

const Interests = forwardRef(({ interestsList: interestsData, sectionNames, sectionStyle, templateId = 'temp7', originalData }, ref) => {
  const {
    updateInterests,
    updateField,
    resumeData,
    setSelectedSection,
    setResumeData,
    selectedSection,
  } = useResumeData();

  // Get section settings from context
  const sectionSettings = resumeData?.interestsSectionSettings || {
    showInterests: true,
  };

  const [interests, setInterests] = useState(interestsData || ['']);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [removed, setRemoved] = useState(false);
  const [isLocalUpdate, setIsLocalUpdate] = useState(false);
  const headingRef = useRef(null);
  const entryRefs = useRef([]);

  // Sync state when interestsData prop changes - but only when necessary
  useEffect(() => {
    // Don't sync if we're in the middle of a local update
    if (isLocalUpdate) {
      setIsLocalUpdate(false);
      return;
    }

    // Only sync if the interestsData prop exists and is meaningfully different
    if (interestsData) {
      // If local state is empty but prop has data, sync
      if (interests.length === 0 && interestsData.length > 0) {
        setInterests(interestsData);
        setRemoved(false);
        setActiveIndex(-1);
      }
      // Or if the arrays are meaningfully different
      else if (interestsData.length !== interests.length ||
               !interestsData.every((interest, idx) => interest === interests[idx])) {
        setInterests(interestsData);
      }
    }
  }, [interestsData, isLocalUpdate]);

  // Clear activeIndex when section is deselected
  useEffect(() => {
    if (selectedSection !== 'interests') {
      setActiveIndex(-1);
    }
  }, [selectedSection]);

  const persist = (nextInterests) => {
    setIsLocalUpdate(true);
    updateInterests(nextInterests);
  };

  const handleSectionHeadingBlur = (e) => {
    const newHeading = e.target.textContent || e.target.innerHTML;
    const currentSectionNames = resumeData?.sectionName || {};
    const updatedSectionNames = {
      ...currentSectionNames,
      interests: newHeading,
    };
    updateField('sectionName', updatedSectionNames);
  };

  const handleSectionHeadingClick = (e) => {
    e.stopPropagation();
    setActiveIndex(-1);
    setSelectedSection('interests');
  };

  const handleEntryClick = (index, e) => {
    e.stopPropagation();
    setActiveIndex(index);
    setSelectedSection('interests');
  };

  const handleFieldBlur = (index, e) => {
    const newValue = e.target.textContent || e.target.innerText || '';
    const updatedInterests = [...interests];
    updatedInterests[index] = newValue;
    setInterests(updatedInterests);
    persist(updatedInterests);
  };

  // Toolbar functions for SectionWrapper compatibility
  const addEntry = () => {
    if (removed) {
      setRemoved(false);
      const newInterests = [''];
      setInterests(newInterests);
      persist(newInterests);
      setActiveIndex(0);
      return;
    }

    const updatedInterests = [...interests, ''];
    setInterests(updatedInterests);
    persist(updatedInterests);
    setActiveIndex(updatedInterests.length - 1);
  };

  const deleteEntry = () => {
    if (activeIndex === -1) {
      setResumeData((resumeData) => {
        const { interests, ...restData } = resumeData;
        return restData;
      });
      setRemoved(true);
      setSelectedSection(null);
      return;
    }

    if (!interests.length) return;
    const updatedInterests = interests.filter((_, i) => i !== activeIndex);
    setInterests(updatedInterests);
    persist(updatedInterests);
    setActiveIndex(Math.max(0, activeIndex - (activeIndex === interests.length - 1 ? 1 : 0)));
  };

  const moveUp = () => {
    if (activeIndex <= 0) return;
    const newIndex = activeIndex - 1;
    const updatedInterests = [...interests];
    [updatedInterests[activeIndex - 1], updatedInterests[activeIndex]] = [
      updatedInterests[activeIndex],
      updatedInterests[activeIndex - 1],
    ];
    setInterests(updatedInterests);
    persist(updatedInterests);
    setActiveIndex(newIndex);
  };

  const moveDown = () => {
    if (activeIndex >= interests.length - 1) return;
    const newIndex = activeIndex + 1;
    const updatedInterests = [...interests];
    [updatedInterests[activeIndex + 1], updatedInterests[activeIndex]] = [
      updatedInterests[activeIndex],
      updatedInterests[activeIndex + 1],
    ];
    setInterests(updatedInterests);
    persist(updatedInterests);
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
      entriesCount: interests.length,
      hasEntries: interests.length > 0 && !removed,
      canMoveUp: activeIndex > 0 && activeIndex !== -1,
      canMoveDown: activeIndex < interests.length - 1 && activeIndex !== -1,
      getToolbarAnchor: () => {
        if (activeIndex === -1) return headingRef.current;
        return entryRefs.current[activeIndex] || null;
      },
      entryRefs: entryRefs.current,
      getEntryText: (idx) => {
        if (typeof idx !== 'number' || idx < 0 || idx >= interests.length) return '';
        return interests[idx] || '';
      },
      improveWritingEntry: async (idx, data) => {
        if (typeof idx !== 'number' || idx < 0 || idx >= interests.length) return;
        if (!data || typeof data.text !== 'string') return;
        const updated = [...interests];
        updated[idx] = data.text;
        setInterests(updated);
        persist(updated);
      },
    }),
    [activeIndex, interests, removed]
  );

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  if ((!interests || interests.length === 0) && selectedSection !== 'interests') {
    return null;
  }

  // Calculate effective settings - show all fields if any entry is completely empty
  const allFieldsEmpty = interests.some(interest => !interest?.trim());
  
  const effectiveSectionSettings = allFieldsEmpty
    ? {
        showInterests: true,
      }
    : sectionSettings;

  return (
    <SectionWrapper
      key={`interests-${JSON.stringify(sectionSettings)}`}
      sectionKey="interests"
      toolbar={{
        add: addEntry,
        delete: deleteEntry,
        moveUp: moveUp,
        moveDown: moveDown,
        settingsOptions: [
          { key: 'showInterests', label: 'Interests' },
        ],
        onSettingsChange: (nextSettings) => {
          updateField('interestsSectionSettings', nextSettings);
        },
        initialSettingsValues: {
          showInterests: sectionSettings.showInterests !== false,
        },
      }}
      childRef={ref}
    >
      <section
        data-section="interests"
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
              data-placeholder="INTERESTS"
              style={{ outline: 'none', display: 'inline-block' }}
            >
              {sectionNames?.interests || 'INTERESTS'}
            </span>
          </h3>
          <div style={{ flex: 1, height: 2, backgroundColor: '#2B8A8A', opacity: 0.95 }} />
        </div>
        
        {effectiveSectionSettings.showInterests !== false && (
          <div style={{ 
            marginTop: 5,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12
          }}>
            {interests.map((interest, index) => (
              <div
                key={index}
                ref={el => entryRefs.current[index] = el}
                onClick={(e) => handleEntryClick(index, e)}
                style={{
                  cursor: 'pointer',
                  outline: 'none',
                  border: activeIndex === index ? '2px solid #2B8A8A' : '2px solid transparent',
                  background: activeIndex === index ? 'rgba(43, 138, 138, 0.05)' : 'transparent',
                  transition: 'all 0.12s ease',
                  borderRadius: 4,
                  padding: '6px 8px',
                  minWidth: 60,
                }}
              >
                <div
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => handleFieldBlur(index, e)}
                  style={{
                    fontFamily: 'Arial, sans-serif',
                    fontSize: 14,
                    color: '#333',
                    minHeight: 20,
                    outline: 'none',
                    cursor: 'text',
                    display: 'inline-block',
                    border: 'none',
                    background: 'transparent',
                  }}
                  data-placeholder="Interest"
                >
                  {interest}
                </div>
              </div>
            ))}
          </div>
        )}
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

Interests.displayName = 'Temp7Interests';

export default Interests;