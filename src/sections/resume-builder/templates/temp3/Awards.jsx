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
import { toast } from 'sonner';

const Awards = forwardRef(({ sectionNames, awards, awardsList, sectionStyle, templateId = 'temp3', originalData, heading }, ref) => {
  const { updateAwards, setSelectedSection, setResumeData, selectedSection, resumeData, updateField } = useResumeData();
  const entryRefs = useRef([]);
  const headingRef = useRef(null);
  
  // Get section settings from context - exact same as temp3/Projects.jsx
  const sectionSettings = resumeData?.awardsSectionSettings || {
    showTitle: true,
    showAwarder: true,
    showDate: true,
    showSummary: true,
  };
  
  // Handle both awards and awardsList props for compatibility - exact same as sections/awards.jsx
  const awardsData = awardsList || awards || [];
  
  const [activeIndex, setActiveIndex] = useState(-1);
  const [removed, setRemoved] = useState(false);
  const [isLocalUpdate, setIsLocalUpdate] = useState(false);

  // Sync removed if external data appears - exact same as sections/awards.jsx
  useEffect(() => {
    if (awardsData.length && removed) setRemoved(false);
  }, [awardsData, removed]);

  useEffect(() => {
    if (awardsData && awardsData.length > 0) {
      setRemoved(false);
      if (activeIndex >= awardsData.length) {
        setActiveIndex(0);
      }
    }
  }, [awardsData]);

  useEffect(() => {
    if (selectedSection !== 'awards') {
      setActiveIndex(-1);
    }
  }, [selectedSection]);

  // Auto-update settings based on content - exact same as temp3/Projects.jsx
  const autoUpdateSettings = () => {
    if (!awardsData.length) return;

    // Check which fields have actual content
    const hasValues = {
      showTitle: awardsData.some(award => award.title?.trim()),
      showAwarder: awardsData.some(award => award.awarder?.trim()),
      showDate: awardsData.some(award => award.date?.trim()),
      showSummary: awardsData.some(award => award.summary?.trim()),
    };

    const updatedSettings = { ...sectionSettings };
    let hasChanges = false;

    Object.keys(hasValues).forEach(key => {
      // Auto-disable toggle if field is empty
      if (!hasValues[key] && sectionSettings[key] !== false) {
        updatedSettings[key] = false;
        hasChanges = true;
      }
      // Auto-enable toggle if field has content and was disabled
      if (hasValues[key] && sectionSettings[key] === false) {
        updatedSettings[key] = true;
        hasChanges = true;
      }
    });

    if (hasChanges) {
      updateField('awardsSectionSettings', updatedSettings);
    }
  };

  // Auto-update on data change
  useEffect(() => {
    autoUpdateSettings();
  }, [awardsData]);

  const handleFieldBlur = (index, field, e) => {
    const newValue = e.target.textContent || e.target.innerText || '';
    const updated = [...awardsData];
    updated[index] = { ...updated[index], [field]: newValue };
    updateAwards(updated);

    if (!newValue.trim()) {
      e.target.innerHTML = '';
    }
  };

  const handleFieldInput = (index, field, e) => {
    const newValue = e.target.textContent?.trim() || '';
    if (!newValue) {
      e.target.innerHTML = '';
    }
  };

  const handleDateChange = (index, value) => {
    const updated = [...awardsData];
    updated[index] = {
      ...updated[index],
      date: value,
    };
    updateAwards(updated);
  };

  const handleEntryClick = (idx, e) => {
    e.stopPropagation();
    setActiveIndex(idx);
    setSelectedSection('awards');
  };

  const sectionHeading = sectionNames.awards || heading || 'AWARDS';

  const handleSectionHeadingBlur = (e) => {
    const newHeading = e.target.textContent || e.target.innerHTML;
    const currentSectionNames = resumeData?.sectionName || {};
    updateField('sectionName', { ...currentSectionNames, awards: newHeading });
  };

  const handleSectionHeadingClick = (e) => {
    e.stopPropagation();
    setActiveIndex(-1);
    setSelectedSection('awards');
  };

  const blankAward = () => ({ title: '', awarder: '', date: '', summary: '' });

  const addEntry = () => {
    if (removed || !awardsData.length) {
      setRemoved(false);
      updateAwards([blankAward()]);
      setActiveIndex(0);
      return;
    }
    const prevLen = awardsData.length;
    updateAwards([...(awardsData || []), blankAward()]);
    setActiveIndex(prevLen);
  };

  const deleteEntry = () => {
    if (activeIndex === -1 || awardsData.length === 1) {
      setResumeData((resumeData) => {
        const { awards, ...restData } = resumeData;
        return restData;
      });
      setRemoved(true);
      return;
    }
    if (!awardsData.length) return;
    const updated = awardsData.filter((_, i) => i !== activeIndex);
    updateAwards(updated);
    setActiveIndex(Math.max(0, activeIndex - (activeIndex === awardsData.length - 1 ? 1 : 0)));
  };

  const moveUp = () => {
    if (activeIndex <= 0) return;
    const updated = [...awardsData];
    [updated[activeIndex - 1], updated[activeIndex]] = [
      updated[activeIndex],
      updated[activeIndex - 1],
    ];
    updateAwards(updated);
    setActiveIndex(activeIndex - 1);
  };

  const moveDown = () => {
    if (activeIndex >= awardsData.length - 1) return;
    const updated = [...awardsData];
    [updated[activeIndex + 1], updated[activeIndex]] = [
      updated[activeIndex],
      updated[activeIndex + 1],
    ];
    updateAwards(updated);
    setActiveIndex(activeIndex + 1);
  };

  useImperativeHandle(
    ref,
    () => ({
      addEntry,
      deleteEntry,
      moveUp,
      moveDown,
      activeIndex,
      entriesCount: awardsData.length,
      hasEntries: awardsData.length > 0 && !removed,
      canMoveUp: activeIndex > 0 && activeIndex !== -1,
      canMoveDown: activeIndex < awardsData.length - 1 && activeIndex !== -1,
      getToolbarAnchor: () => {
        if (activeIndex === -1) {
          return headingRef.current;
        } else if (activeIndex >= 0 && entryRefs.current[activeIndex]) {
          return entryRefs.current[activeIndex];
        }
        return null;
      },
      entryRefs: entryRefs.current,
      getEntryText: (idx) => {
        if (typeof idx !== 'number' || idx < 0 || idx >= awardsData.length) return '';
        const node = entryRefs.current[idx];
        if (!node) return '';
        return node.textContent || '';
      },
      improveWritingEntry: async (idx, data) => {
        if (typeof idx !== 'number' || idx < 0 || idx >= awardsData.length) return;
        if (!data || typeof data.text !== 'string') return;
        const updated = [...awardsData];
        updated[idx] = { ...updated[idx], summary: data.text };
        updateAwards(updated);
      },
    }),
    [awardsData, activeIndex, removed]
  );

  // Focus management - exact same as sections/awards.jsx
  useEffect(() => {
    if (removed) return;
    const container = entryRefs.current[activeIndex];
    if (container) {
      const focusable = container.querySelector(
        'h3[contenteditable="true"], [contenteditable="true"]'
      );
      if (focusable && focusable.focus) {
        focusable.focus();
        try {
          const range = document.createRange();
          range.selectNodeContents(focusable);
          range.collapse(true);
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
        } catch { }
      }
    }
  }, [activeIndex, awardsData.length, removed]);

  if (removed) return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;

  // Calculate effective settings - show all fields if any entry is completely empty
  const allFieldsEmpty = awardsData.some(award =>
    !award.title?.trim() &&
    !award.awarder?.trim() &&
    !award.date?.trim() &&
    !award.summary?.trim()
  );

  const effectiveSectionSettings = allFieldsEmpty
    ? {
      showTitle: true,
      showAwarder: true,
      showDate: true,
      showSummary: true,
    }
    : sectionSettings;

  const accentGreen = sectionStyle?.primaryColor || '#2ca58d';
  const dividerColor = sectionStyle?.secondaryColor || '#2ca58d';
  const baseFontSize = sectionStyle?.fontSize || 14;

  return (
    <SectionWrapper
      key={`awards-${JSON.stringify(sectionSettings)}`}
      sectionKey="awards"
      toolbar={{
        add: addEntry,
        delete: deleteEntry,
        moveUp: moveUp,
        moveDown: moveDown,
        settingsOptions: [
          { key: 'showTitle', label: 'Title' },
          { key: 'showAwarder', label: 'Awarded By' },
          { key: 'showDate', label: 'Date' },
          { key: 'showSummary', label: 'Summary' },
        ],
        onSettingsChange: (nextSettings) => updateField('awardsSectionSettings', nextSettings),
        initialSettingsValues: {
          showTitle: effectiveSectionSettings.showTitle !== false,
          showAwarder: effectiveSectionSettings.showAwarder !== false,
          showDate: effectiveSectionSettings.showDate !== false,
          showSummary: effectiveSectionSettings.showSummary !== false,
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
              marginTop: 16,
              marginBottom: 6,
              lineHeight: 1.2,
              width: '100%',
              textAlign: 'left',
              fontFamily: 'Arial, sans-serif',
            }}
            data-placeholder="AWARDS"
          >
            {sectionNames?.awards || 'AWARDS'}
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
            {awardsData.map((award, idx) => (
              <div
                key={idx}
                ref={el => entryRefs.current[idx] = el}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex(idx);
                  setSelectedSection('awards');
                }}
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
                {/* Award Title with Date - same line like sections folder */}
                {effectiveSectionSettings.showTitle !== false && (
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    marginBottom: '4px',
                  }}>
                    <h3
                      data-field="title"
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) => handleFieldBlur(idx, 'title', e)}
                      onInput={(e) => handleFieldInput(idx, 'title', e)}
                      style={{
                        fontSize: baseFontSize + 1,
                        fontWeight: 600,
                        color: '#333',
                        fontFamily: sectionStyle?.fontFamily || 'Inter, Arial, sans-serif',
                        cursor: 'text',
                        outline: 'none',
                        border: 'none',
                        background: 'transparent',
                        margin: 0,
                        flex: 1,
                      }}
                      data-placeholder="Award Title"
                    >
                      {award.title || ''}
                    </h3>
                    {effectiveSectionSettings.showDate !== false && (
                      <span style={{ 
                        marginLeft: 16, 
                        flexShrink: 0, 
                        fontSize: baseFontSize - 1,
                        color: '#777',
                      }}>
                        <span
                          data-field="date"
                          contentEditable
                          suppressContentEditableWarning
                          onBlur={(e) => handleFieldBlur(idx, 'date', e)}
                          onInput={(e) => handleFieldInput(idx, 'date', e)}
                          style={{
                            cursor: 'text',
                            outline: 'none',
                            border: 'none',
                            background: 'transparent',
                            fontFamily: 'inherit',
                            fontSize: 'inherit',
                            color: 'inherit',
                          }}
                          data-placeholder="Date"
                        >
                          {award.date || ''}
                        </span>
                      </span>
                    )}
                  </div>
                )}
                
                {/* Awarder */}
                {effectiveSectionSettings.showAwarder !== false && (
                  <div style={{ marginBottom: '4px' }}>
                    <h4
                      data-field="awarder"
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) => handleFieldBlur(idx, 'awarder', e)}
                      onInput={(e) => handleFieldInput(idx, 'awarder', e)}
                      style={{
                        fontSize: baseFontSize,
                        color: '#555',
                        fontFamily: sectionStyle?.fontFamily || 'Inter, Arial, sans-serif',
                        cursor: 'text',
                        outline: 'none',
                        border: 'none',
                        background: 'transparent',
                        margin: 0,
                        fontWeight: 500,
                      }}
                      data-placeholder="Awarded By"
                    >
                      {award.awarder || ''}
                    </h4>
                  </div>
                )}
                
                {/* Summary */}
                {effectiveSectionSettings.showSummary !== false && (
                  <div
                    data-field="summary"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleFieldBlur(idx, 'summary', e)}
                    onInput={(e) => handleFieldInput(idx, 'summary', e)}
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
                    data-placeholder="Award summary or significance..."
                  >
                    {award.summary || ''}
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

Awards.displayName = 'Temp3Awards';

export default Awards;