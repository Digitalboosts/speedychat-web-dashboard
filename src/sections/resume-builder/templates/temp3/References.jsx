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

const References = forwardRef(({ sectionNames, referencesList, references, sectionStyle, templateId = 'temp3', originalData, heading }, ref) => {
  const { updateReferences, setSelectedSection, setResumeData, selectedSection, resumeData, updateField } = useResumeData();
  const entryRefs = useRef([]);
  const headingRef = useRef(null);
  
  // Get section settings from context - exact same as temp3/Projects.jsx
  const sectionSettings = resumeData?.referencesSectionSettings || {
    showName: true,
    showPosition: true,
    showCompany: true,
    showContact: true,
  };
  
  // Handle both references and referencesList props for compatibility - exact same as sections/references.jsx
  const referencesData = referencesList || references || [];
  
  const [activeIndex, setActiveIndex] = useState(-1);
  const [removed, setRemoved] = useState(false);
  const [isLocalUpdate, setIsLocalUpdate] = useState(false);

  // Sync removed if external data appears - exact same as sections/references.jsx
  useEffect(() => {
    if (referencesData.length && removed) setRemoved(false);
  }, [referencesData, removed]);

  useEffect(() => {
    if (referencesData && referencesData.length > 0) {
      setRemoved(false);
      if (activeIndex >= referencesData.length) {
        setActiveIndex(0);
      }
    }
  }, [referencesData]);

  useEffect(() => {
    if (selectedSection !== 'references') {
      setActiveIndex(-1);
    }
  }, [selectedSection]);

  // Auto-update settings based on content - exact same as temp3/Projects.jsx
  const autoUpdateSettings = () => {
    if (!referencesData.length) return;

    // Check which fields have actual content
    const hasValues = {
      showName: referencesData.some(ref => ref.name?.trim()),
      showPosition: referencesData.some(ref => ref.position?.trim()),
      showCompany: referencesData.some(ref => ref.company?.trim()),
      showContact: referencesData.some(ref => ref.contact?.trim()),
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
      updateField('referencesSectionSettings', updatedSettings);
    }
  };

  // Auto-update on data change
  useEffect(() => {
    autoUpdateSettings();
  }, [referencesData]);

  const handleFieldBlur = (index, field, e) => {
    const newValue = e.target.textContent || e.target.innerText || '';
    const updated = [...referencesData];
    updated[index] = { ...updated[index], [field]: newValue };
    updateReferences(updated);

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

  const handleEntryClick = (idx, e) => {
    e.stopPropagation();
    setActiveIndex(idx);
    setSelectedSection('references');
  };

  const sectionHeading = sectionNames.references || heading || 'REFERENCES';

  const handleSectionHeadingBlur = (e) => {
    const newHeading = e.target.textContent || e.target.innerHTML;
    const currentSectionNames = resumeData?.sectionName || {};
    updateField('sectionName', { ...currentSectionNames, references: newHeading });
  };

  const handleSectionHeadingClick = (e) => {
    e.stopPropagation();
    setActiveIndex(-1);
    setSelectedSection('references');
  };

  const blankReference = () => ({ name: '', position: '', company: '', contact: '' });

  const addEntry = () => {
    if (removed || !referencesData.length) {
      setRemoved(false);
      updateReferences([blankReference()]);
      setActiveIndex(0);
      return;
    }
    const prevLen = referencesData.length;
    updateReferences([...(referencesData || []), blankReference()]);
    setActiveIndex(prevLen);
  };

  const deleteEntry = () => {
    if (activeIndex === -1 || referencesData.length === 1) {
      setResumeData((resumeData) => {
        const { references, ...restData } = resumeData;
        return restData;
      });
      setRemoved(true);
      return;
    }
    if (!referencesData.length) return;
    const updated = referencesData.filter((_, i) => i !== activeIndex);
    updateReferences(updated);
    setActiveIndex(Math.max(0, activeIndex - (activeIndex === referencesData.length - 1 ? 1 : 0)));
  };

  const moveUp = () => {
    if (activeIndex <= 0) return;
    const updated = [...referencesData];
    [updated[activeIndex - 1], updated[activeIndex]] = [
      updated[activeIndex],
      updated[activeIndex - 1],
    ];
    updateReferences(updated);
    setActiveIndex(activeIndex - 1);
  };

  const moveDown = () => {
    if (activeIndex >= referencesData.length - 1) return;
    const updated = [...referencesData];
    [updated[activeIndex + 1], updated[activeIndex]] = [
      updated[activeIndex],
      updated[activeIndex + 1],
    ];
    updateReferences(updated);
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
      entriesCount: referencesData.length,
      hasEntries: referencesData.length > 0 && !removed,
      canMoveUp: activeIndex > 0 && activeIndex !== -1,
      canMoveDown: activeIndex < referencesData.length - 1 && activeIndex !== -1,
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
        if (typeof idx !== 'number' || idx < 0 || idx >= referencesData.length) return '';
        const node = entryRefs.current[idx];
        if (!node) return '';
        return node.textContent || '';
      },
      improveWritingEntry: async (idx, data) => {
        if (typeof idx !== 'number' || idx < 0 || idx >= referencesData.length) return;
        if (!data || typeof data.text !== 'string') return;
        const updated = [...referencesData];
        updated[idx] = { ...updated[idx], contact: data.text };
        updateReferences(updated);
      },
    }),
    [referencesData, activeIndex, removed]
  );

  // Focus management - exact same as sections/references.jsx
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
  }, [activeIndex, referencesData.length, removed]);

  if (removed) return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;

  // Calculate effective settings - show all fields if any entry is completely empty
  const allFieldsEmpty = referencesData.some(ref =>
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

  const accentGreen = sectionStyle?.primaryColor || '#2ca58d';
  const dividerColor = sectionStyle?.secondaryColor || '#2ca58d';
  const baseFontSize = sectionStyle?.fontSize || 14;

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
        onSettingsChange: (nextSettings) => updateField('referencesSectionSettings', nextSettings),
        initialSettingsValues: {
          showName: effectiveSectionSettings.showName !== false,
          showPosition: effectiveSectionSettings.showPosition !== false,
          showCompany: effectiveSectionSettings.showCompany !== false,
          showContact: effectiveSectionSettings.showContact !== false,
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
            data-placeholder="REFERENCES"
          >
            {sectionNames?.references || 'REFERENCES'}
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
            {referencesData.map((reference, idx) => (
              <div
                key={idx}
                ref={el => entryRefs.current[idx] = el}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex(idx);
                  setSelectedSection('references');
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
                {/* Name */}
                {effectiveSectionSettings.showName !== false && (
                  <h3
                    data-field="name"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleFieldBlur(idx, 'name', e)}
                    onInput={(e) => handleFieldInput(idx, 'name', e)}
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
                      marginBottom: '4px',
                    }}
                    data-placeholder="Reference Name"
                  >
                    {reference.name || ''}
                  </h3>
                )}
                
                {/* Position */}
                {effectiveSectionSettings.showPosition !== false && (
                  <h4
                    data-field="position"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleFieldBlur(idx, 'position', e)}
                    onInput={(e) => handleFieldInput(idx, 'position', e)}
                    style={{
                      fontSize: baseFontSize,
                      color: '#555',
                      fontFamily: sectionStyle?.fontFamily || 'Inter, Arial, sans-serif',
                      cursor: 'text',
                      outline: 'none',
                      border: 'none',
                      background: 'transparent',
                      margin: 0,
                      marginBottom: '4px',
                      fontWeight: 500,
                    }}
                    data-placeholder="Position"
                  >
                    {reference.position || ''}
                  </h4>
                )}
                
                {/* Company */}
                {effectiveSectionSettings.showCompany !== false && (
                  <p
                    data-field="company"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleFieldBlur(idx, 'company', e)}
                    onInput={(e) => handleFieldInput(idx, 'company', e)}
                    style={{
                      fontSize: baseFontSize,
                      color: '#555',
                      fontFamily: sectionStyle?.fontFamily || 'Inter, Arial, sans-serif',
                      cursor: 'text',
                      outline: 'none',
                      border: 'none',
                      background: 'transparent',
                      margin: 0,
                      marginBottom: '4px',
                    }}
                    data-placeholder="Company"
                  >
                    {reference.company || ''}
                  </p>
                )}
                
                {/* Contact */}
                {effectiveSectionSettings.showContact !== false && (
                  <p
                    data-field="contact"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleFieldBlur(idx, 'contact', e)}
                    onInput={(e) => handleFieldInput(idx, 'contact', e)}
                    style={{
                      fontSize: baseFontSize - 1,
                      color: '#666',
                      lineHeight: 1.6,
                      fontFamily: sectionStyle?.fontFamily || 'Inter, Arial, sans-serif',
                      cursor: 'text',
                      outline: 'none',
                      border: 'none',
                      background: 'transparent',
                      margin: 0,
                      marginTop: '4px',
                      minHeight: '20px',
                    }}
                    data-placeholder="Contact information"
                  >
                    {reference.contact || ''}
                  </p>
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

References.displayName = 'Temp3References';

export default References;