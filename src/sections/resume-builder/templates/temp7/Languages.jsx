import React, { useState, useEffect, useCallback, forwardRef, useImperativeHandle, useRef } from 'react';
import { Box } from '@mui/material';
import { useResumeData } from '../../context/ResumeContext';
import SectionWrapper from '../../components/SectionWrapper';

const Languages = forwardRef(({ languages: languagesList, sectionNames, sectionStyle, templateId = 'temp7', originalData }, ref) => {
  const {
    updateLanguages,
    updateField,
    resumeData,
    setSelectedSection,
    setResumeData,
    selectedSection,
  } = useResumeData();

  // Get section settings from context
  const sectionSettings = resumeData?.languagesSectionSettings || {
    showLanguage: true,
    showProficiency: true,
  };

  const [languages, setLanguages] = useState(languagesList || []);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [removed, setRemoved] = useState(false);
  const [isLocalUpdate, setIsLocalUpdate] = useState(false);
  const headingRef = useRef(null);
  const entryRefs = useRef([]);

  // Sync state when languagesList prop changes - but only when necessary
  useEffect(() => {
    // Don't sync if we're in the middle of a local update
    if (isLocalUpdate) {
      setIsLocalUpdate(false);
      return;
    }

    // Only sync if the languagesList prop exists and is meaningfully different
    if (languagesList) {
      // If local state is empty but prop has data, sync
      if (languages.length === 0 && languagesList.length > 0) {
        setLanguages(languagesList);
        setRemoved(false);
        setActiveIndex(-1);
      }
      // Or if the arrays are meaningfully different
      else if (languagesList.length !== languages.length ||
               !languagesList.every((lang, idx) => lang === languages[idx])) {
        setLanguages(languagesList);
      }
    }
  }, [languagesList, isLocalUpdate]);

  // Clear activeIndex when section is deselected
  useEffect(() => {
    if (selectedSection !== 'languages') {
      setActiveIndex(-1);
    }
  }, [selectedSection]);

  const persist = (nextLanguages) => {
    setIsLocalUpdate(true);
    updateLanguages(nextLanguages);
  };

  const handleSectionHeadingBlur = (e) => {
    const newHeading = e.target.textContent || e.target.innerHTML;
    const currentSectionNames = resumeData?.sectionName || {};
    const updatedSectionNames = {
      ...currentSectionNames,
      languages: newHeading,
    };
    updateField('sectionName', updatedSectionNames);
  };

  const handleSectionHeadingClick = (e) => {
    e.stopPropagation();
    setActiveIndex(-1);
    setSelectedSection('languages');
  };

  const handleEntryClick = (index, e) => {
    e.stopPropagation();
    setActiveIndex(index);
    setSelectedSection('languages');
  };

  const handleFieldBlur = (index, field, e) => {
    const newValue = e.target.textContent || e.target.innerText || '';
    const updatedLanguages = [...languages];
    updatedLanguages[index] = {
      ...updatedLanguages[index],
      [field]: newValue,
    };
    setLanguages(updatedLanguages);
    persist(updatedLanguages);
  };

  // Toolbar functions for SectionWrapper compatibility
  const addEntry = () => {
    if (removed) {
      setRemoved(false);
      const newLanguages = [
        {
          language: '',
          proficiency: '',
        },
      ];
      setLanguages(newLanguages);
      persist(newLanguages);
      setActiveIndex(0);
      return;
    }

    const newLanguage = {
      language: '',
      proficiency: '',
    };
    const updatedLanguages = [...languages, newLanguage];
    setLanguages(updatedLanguages);
    persist(updatedLanguages);
    setActiveIndex(updatedLanguages.length - 1);
  };

  const deleteEntry = () => {
    if (activeIndex === -1) {
      setResumeData((resumeData) => {
        const { languages, ...restData } = resumeData;
        return restData;
      });
      setRemoved(true);
      setSelectedSection(null);
      return;
    }

    if (!languages.length) return;
    const updatedLanguages = languages.filter((_, i) => i !== activeIndex);
    setLanguages(updatedLanguages);
    persist(updatedLanguages);
    setActiveIndex(Math.max(0, activeIndex - (activeIndex === languages.length - 1 ? 1 : 0)));
  };

  const moveUp = () => {
    if (activeIndex <= 0) return;
    const newIndex = activeIndex - 1;
    const updatedLanguages = [...languages];
    [updatedLanguages[activeIndex - 1], updatedLanguages[activeIndex]] = [
      updatedLanguages[activeIndex],
      updatedLanguages[activeIndex - 1],
    ];
    setLanguages(updatedLanguages);
    persist(updatedLanguages);
    setActiveIndex(newIndex);
  };

  const moveDown = () => {
    if (activeIndex >= languages.length - 1) return;
    const newIndex = activeIndex + 1;
    const updatedLanguages = [...languages];
    [updatedLanguages[activeIndex + 1], updatedLanguages[activeIndex]] = [
      updatedLanguages[activeIndex],
      updatedLanguages[activeIndex + 1],
    ];
    setLanguages(updatedLanguages);
    persist(updatedLanguages);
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
      entriesCount: languages.length,
      hasEntries: languages.length > 0 && !removed,
      canMoveUp: activeIndex > 0 && activeIndex !== -1,
      canMoveDown: activeIndex < languages.length - 1 && activeIndex !== -1,
      getToolbarAnchor: () => {
        if (activeIndex === -1) return headingRef.current;
        return entryRefs.current[activeIndex] || null;
      },
      entryRefs: entryRefs.current,
      getEntryText: (idx) => {
        if (typeof idx !== 'number' || idx < 0 || idx >= languages.length) return '';
        const node = entryRefs.current[idx];
        if (!node) return '';
        return node.textContent || '';
      },
      improveWritingEntry: async (idx, data) => {
        if (typeof idx !== 'number' || idx < 0 || idx >= languages.length) return;
        if (!data || typeof data.text !== 'string') return;
        const updated = [...languages];
        updated[idx] = { ...updated[idx], proficiency: data.text };
        setLanguages(updated);
        persist(updated);
      },
    }),
    [activeIndex, languages, removed]
  );

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  if ((!languages || languages.length === 0) && selectedSection !== 'languages') {
    return null;
  }

  // Calculate effective settings - show all fields if any entry is completely empty
  const allFieldsEmpty = languages.some(lang =>
    !lang.language?.trim() &&
    !lang.proficiency?.trim()
  );
  
  const effectiveSectionSettings = allFieldsEmpty
    ? {
        showLanguage: true,
        showProficiency: true,
      }
    : sectionSettings;

  return (
    <SectionWrapper
      key={`languages-${JSON.stringify(sectionSettings)}`}
      sectionKey="languages"
      toolbar={{
        add: addEntry,
        delete: deleteEntry,
        moveUp: moveUp,
        moveDown: moveDown,
        settingsOptions: [
          { key: 'showLanguage', label: 'Language' },
          { key: 'showProficiency', label: 'Proficiency' },
        ],
        onSettingsChange: (nextSettings) => {
          updateField('languagesSectionSettings', nextSettings);
        },
        initialSettingsValues: {
          showLanguage: sectionSettings.showLanguage !== false,
          showProficiency: sectionSettings.showProficiency !== false,
        },
      }}
      childRef={ref}
    >
      <section
        data-section="languages"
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
              data-placeholder="LANGUAGES"
              style={{ outline: 'none', display: 'inline-block' }}
            >
              {sectionNames?.languages || 'LANGUAGES'}
            </span>
          </h3>
          <div style={{ flex: 1, height: 2, backgroundColor: '#2B8A8A', opacity: 0.95 }} />
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 5 }}>
          {languages.map((language, index) => (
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
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {effectiveSectionSettings.showLanguage !== false && (
                  <div
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleFieldBlur(index, 'language', e)}
                    style={{
                      fontFamily: 'Arial, sans-serif',
                      fontSize: 14,
                      color: '#333',
                      fontWeight: 'bold',
                      minHeight: 20,
                      outline: 'none',
                      cursor: 'text',
                      flex: 1,
                      padding: '2px 4px',
                      border: 'none',
                      background: 'transparent',
                    }}
                    data-placeholder="Language"
                  >
                    {language.language}
                  </div>
                )}
                
                {effectiveSectionSettings.showLanguage !== false && effectiveSectionSettings.showProficiency !== false && (
                  <span style={{ color: '#333', fontSize: 14 }}>•</span>
                )}
                
                {effectiveSectionSettings.showProficiency !== false && (
                  <div
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleFieldBlur(index, 'proficiency', e)}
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
                    data-placeholder="Proficiency Level"
                  >
                    {language.proficiency}
                  </div>
                )}
              </div>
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

Languages.displayName = 'Temp7Languages';

export default Languages;