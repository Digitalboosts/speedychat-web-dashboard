import React, { useState, useRef, useImperativeHandle, forwardRef, useEffect } from 'react';
import { useResumeData } from '../../context/ResumeContext';
import SectionHeading from 'src/components/SectionHeading';
import LanguageItem from '../components/LanguageItem';
import { getTemplateConfig, mergeStyles } from '../configs/templateConfigs.js';
import { logger } from 'src/utils/logger';

const Languages = forwardRef(
  (
    {
      languages: languagesList,
      sectionStyle,
      sectionNames = {},
      heading,
      originalData,
      onChange,
      onHeadingChange,
      templateId = 'temp1', // Add templateId prop
    },
    ref
  ) => {
    const {
      updateLanguages,
      updateField,
      resumeData,
      setSelectedSection,
      setResumeData,
      selectedSection,
    } = useResumeData();
    const [activeIndex, setActiveIndex] = useState(-1);
    const [editingField, setEditingField] = useState(null); // Track which field is being edited
    const [removed, setRemoved] = useState(false);
    const [languages, setLanguages] = useState(languagesList || []);
    const [isLocalUpdate, setIsLocalUpdate] = useState(false);
    const headingRef = useRef(null);
    const entryRefs = useRef([]);

    const config = getTemplateConfig(templateId, 'languages');
    logger.log("languages:", languages)

    // Fallback configuration if template configs fail to load
    const fallbackConfig = {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#333',
          fontSize: '18px',
          fontWeight: 600,
          marginBottom: '12px',
          textTransform: 'uppercase',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          marginTop: '8px',
          lineHeight: '1.6',
        },
      },
      item: {
        style: {
          padding: '2px 0',
          cursor: 'pointer',
          display: 'inline-block',
          fontSize: '13px',
          fontWeight: 400,
          minWidth: '80px',
          minHeight: '24px',
          verticalAlign: 'bottom',
          transition: 'all 0.2s ease',
        },
        activeStyle: {
          borderBottom: '2px solid #009669',
          background: 'rgba(0,150,105,0.1)',
        },
      },
    };

    // Use fallback if config is not available
    const safeConfig = config || fallbackConfig;

    // Sync state when languagesList prop changes (avoid aggressive re-syncing)
    useEffect(() => {
      if (!isLocalUpdate) {
        setLanguages(languagesList || []);
        setRemoved(false);
        setActiveIndex(-1);
      } else {
        setIsLocalUpdate(false);
      }
    }, [languagesList, isLocalUpdate]);

    // Clear activeIndex when section is deselected
    useEffect(() => {
      if (selectedSection !== 'languages') {
        setActiveIndex(-1);
        setEditingField(null); // Also clear editing state when section is deselected
      }
    }, [selectedSection]);

    // Add global click handler to clear editing state when clicking outside
    useEffect(() => {
      const handleGlobalClick = (e) => {
        // Check if the click is outside the Languages section
        if (editingField && !e.target.closest('[data-section="languages"]')) {
          setEditingField(null);
        }
      };

      document.addEventListener('click', handleGlobalClick);
      return () => document.removeEventListener('click', handleGlobalClick);
    }, [editingField]);

    // Use dynamic heading from sectionNames, fallback to provided heading or default
    const sectionHeading = sectionNames.languages || heading || 'LANGUAGES';

    // Use SectionHeading for heading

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

    const handleFieldBlur = (index, e) => {
      const newValue = e.target.textContent || e.target.innerText || '';
      const updatedLanguages = [...languages];
      updatedLanguages[index] = newValue;
      setLanguages(updatedLanguages);
      persist(updatedLanguages);
      setEditingField(null); // Clear editing state when field loses focus
    };

    const handleFieldFocus = (index, e) => {
      setEditingField(index); // Set editing state when field gains focus
    };

    const handleFieldInput = (index, e) => {
      const newValue = e.target.textContent?.trim() || '';

      // Clear the element if it's empty to show placeholder immediately
      if (!newValue) {
        e.target.innerHTML = '';
      }
    };

    // Toolbar functions for SectionWrapper compatibility
    const addEntry = () => {
      if (removed) {
        setRemoved(false);
        const newLanguages = [''];
        setLanguages(newLanguages);
        persist(newLanguages);
        setActiveIndex(0);
        return;
      }

      const newLanguage = '';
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
        setSelectedSection(null); // Clear selection when section is deleted
        return;
      }

      if (languages.length === 1) {
        setResumeData((resumeData) => {
          const { languages, ...restData } = resumeData;
          return restData;
        });
        setRemoved(true);
        setSelectedSection(null); // Clear selection when section is deleted
        return;
      }

      const updatedLanguages = languages.filter((_, i) => i !== activeIndex);
      const newIndex = Math.max(0, activeIndex - (activeIndex === languages.length - 1 ? 1 : 0));
      setLanguages(updatedLanguages);
      persist(updatedLanguages);
      setActiveIndex(newIndex);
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

    // Handler functions for LanguageItem component
    const handleLanguageUpdate = (index, field, value) => {
      if (field === 'name') {
        const updatedLanguages = [...languages];
        updatedLanguages[index] = value;
        setLanguages(updatedLanguages);
        persist(updatedLanguages);
      }
    };

    const removeLanguage = (index) => {
      if (languages.length === 1) {
        setResumeData((resumeData) => {
          const { languages, ...restData } = resumeData;
          return restData;
        });
        setRemoved(true);
        return;
      }

      const updatedLanguages = languages.filter((_, i) => i !== index);
      const newIndex = Math.max(0, index - (index === languages.length - 1 ? 1 : 0));
      setLanguages(updatedLanguages);
      persist(updatedLanguages);
      setActiveIndex(newIndex);
    };

    // Imperative API for SectionWrapper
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
          if (activeIndex === -1) {
            return headingRef.current;
          } else if (activeIndex >= 0 && entryRefs.current[activeIndex]) {
            return entryRefs.current[activeIndex];
          }
          return null;
        },
        entryRefs: entryRefs.current,
        // Return the plain text of the language for AI operations
        getEntryText: (idx) => {
          if (typeof idx !== 'number' || idx < 0) return '';
          return languages[idx] || '';
        },
        // Allow AI to update language entries
        improveWritingEntry: async (idx, data) => {
          if (typeof idx !== 'number' || idx < 0) return;
          if (!data || typeof data.text !== 'string') return;

          const updatedLanguages = [...languages];
          updatedLanguages[idx] = data.text;
          setLanguages(updatedLanguages);
          persist(updatedLanguages);
        },
      }),
      [activeIndex, languages, removed]
    );

    if (removed) {
      return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
    }

    return (
      <section
        style={{
          position: 'relative',
          width: '100%',
          background: sectionStyle?.backgroundColor || '#fff',
          ...sectionStyle,
        }}
        data-section="languages"
      >
        {/* Heading */}
        {templateId === 'europass' ? (
          <div style={{ marginBottom: 8 }}>
            <div
              ref={headingRef}
              contentEditable
              suppressContentEditableWarning
              onClick={handleSectionHeadingClick}
              onBlur={handleSectionHeadingBlur}
              style={{
                color: '#2957a4',
                fontSize: 16,
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: 0.5,
                marginBottom: 2,
                border: 'none',
                outline: 'none',
                background: 'none',
                padding: 0,
                textAlign: 'left',
                width: '100%',
              }}
              data-placeholder="LANGUAGES"
            >
              {sectionHeading}
            </div>
            <div
              style={{
                width: '100%',
                height: 2,
                background: '#2957a4',
                marginTop: 2,
                borderRadius: 1,
              }}
            />
          </div>
        ) : templateId === 'temp2' ? (
          <div
            ref={headingRef}
            contentEditable
            suppressContentEditableWarning
            onClick={handleSectionHeadingClick}
            onBlur={handleSectionHeadingBlur}
            style={{
              background: sectionStyle?.primaryColor || '#70bfff',
              color: sectionStyle?.secondaryColor || '#222',
              borderRadius: 20,
              padding: '6px 24px',
              fontWeight: 500,
              fontSize: sectionStyle?.headingFontSize || 16,
              width: '100%',
              display: 'block',
              textAlign: 'left',
              marginBottom: 12,
              letterSpacing: 0.5,
              border: 'none',
              boxSizing: 'border-box',
              textTransform: 'uppercase',
            }}
            data-placeholder="LANGUAGES"
          >
            {sectionHeading}
          </div>
        ) : templateId === 'temp1' ? (
          <SectionHeading
            ref={headingRef}
            value={sectionHeading}
            placeholder="LANGUAGES"
            style={mergeStyles(
              config.header.style,
              {
                color: sectionStyle?.primaryColor || '#222',
                fontSize: sectionStyle?.headingFontSize || 16,
                borderBottom: `2px solid ${sectionStyle?.secondaryColor || '#5e7588'}`,
                width: '100%',
                display: 'block',
                background: 'none',
                borderRadius: 0,
                textTransform: 'uppercase',
              }
            )}
            onClick={handleSectionHeadingClick}
            onBlur={handleSectionHeadingBlur}
          />
        ) : null}

        {/* Content */}
        {templateId === 'europass' ? (
          <div style={{ width: '100%' }}>
            {/* Table Header */}
            <div
              style={{
                display: 'flex',
                background: '#f7f7f7',
                borderRadius: 2,
                padding: '8px 0',
                fontWeight: 500,
                fontSize: 16,
                color: '#222',
                marginBottom: 4,
                justifyContent: 'center',
              }}
            >
              <div style={{ flex: 1, textAlign: 'center' }}>Language</div>
              <div style={{ flex: 1, textAlign: 'center' }}>Level</div>
            </div>
            {/* Table Rows */}
            <div>
              {(!languages || languages.length === 0) ? (
                <div style={{ color: '#888', fontStyle: 'italic', padding: '12px 0', textAlign: 'center' }}>
                  No languages added yet.
                </div>
              ) : (
                languages.map((lang, index) => (
                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      borderBottom: '1px solid #eee',
                      minHeight: 32,
                      padding: '4px 0',
                    }}
                  >
                    {/* Language Name */}
                    <div style={{ flex: 1, textAlign: 'center' }}>
                      <span
                        contentEditable
                        suppressContentEditableWarning
                        data-placeholder="Language"
                        onBlur={e => handleFieldBlur(index, e)}
                        onFocus={e => handleFieldFocus(index, e)}
                        onInput={e => handleFieldInput(index, e)}
                        style={{
                          cursor: 'text',
                          outline: 'none',
                          minWidth: '60px',
                          display: 'inline-block',
                          color: '#222',
                          background: 'transparent',
                          border: 'none',
                          textAlign: 'center',
                        }}
                        tabIndex={0}
                        ref={el => (entryRefs.current[index] = el)}
                        dangerouslySetInnerHTML={
                          document.activeElement !== entryRefs.current[index]
                            ? { __html: lang?.name || lang?.language || lang || '' }
                            : undefined
                        }
                      />
                    </div>
                    {/* Language Level */}
                    <div style={{ flex: 1, textAlign: 'center' }}>
                      <span
                        contentEditable
                        suppressContentEditableWarning
                        data-placeholder="Level"
                        onBlur={e => {
                          const newValue = e.target.textContent || e.target.innerText || '';
                          const updatedLanguages = [...languages];
                          if (typeof updatedLanguages[index] === 'string') {
                            updatedLanguages[index] = { name: updatedLanguages[index], level: newValue };
                          } else {
                            updatedLanguages[index] = { ...updatedLanguages[index], level: newValue };
                          }
                          setLanguages(updatedLanguages);
                          persist(updatedLanguages);
                          setEditingField(null);
                        }}
                        onFocus={e => setEditingField(index + '-level')}
                        onInput={e => {
                          const newValue = e.target.textContent?.trim() || '';
                          if (!newValue) e.target.innerHTML = '';
                        }}
                        style={{
                          cursor: 'text',
                          outline: 'none',
                          minWidth: '60px',
                          display: 'inline-block',
                          color: '#222',
                          background: 'transparent',
                          border: 'none',
                          textAlign: 'center',
                          fontSize: 12,
                        }}
                        tabIndex={0}
                        ref={el => (entryRefs.current[index + '-level'] = el)}
                        dangerouslySetInnerHTML={
                          document.activeElement !== entryRefs.current[index + '-level']
                            ? { __html: (lang?.level || '') }
                            : undefined
                        }
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
            <style>{`
          [data-placeholder]:empty:before {
            content: attr(data-placeholder);
            color: #888;
            pointer-events: none;
          }
        `}</style>
          </div>
        ) : (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
              marginTop: '8px',
              width: '100%',
              lineHeight: '1.6',
              minHeight: '20px',
            }}
          >
            {(!languages || languages.length === 0) ? (
              <span style={{ color: '#888', fontStyle: 'italic' }}>No languages added yet.</span>
            ) : (
              languages.map((lang, index) => (
                <div
                  key={index}
                  ref={el => (entryRefs.current[index] = el)}
                  style={{
                    background: activeIndex === index ? 'rgba(112,191,255,0.15)' : 'transparent',
                    borderRadius: 4,
                    padding: '2px 8px',
                    minWidth: 60,
                    cursor: 'pointer',
                    outline: activeIndex === index ? '2px solid #70bfff' : 'none',
                    transition: 'background 0.2s, outline 0.2s',
                    display: 'inline-block',
                  }}
                  onClick={e => {
                    e.stopPropagation();
                    setActiveIndex(index);
                    setSelectedSection('languages');
                  }}
                >
                  <span
                    contentEditable={true}
                    suppressContentEditableWarning
                    data-placeholder="Click to edit language..."
                    onBlur={e => handleFieldBlur(index, e)}
                    onFocus={e => handleFieldFocus(index, e)}
                    onInput={e => handleFieldInput(index, e)}
                    style={{
                      cursor: 'text',
                      outline: 'none',
                      minWidth: '60px',
                      display: 'inline-block',
                      color: sectionStyle?.color || '#222',
                    }}
                    tabIndex={0}
                    ref={el => {
                      entryRefs.current[index] = el;
                      if (el && document.activeElement === el && el.textContent !== lang) {
                        if (!el.isContentEditable || document.activeElement !== el) {
                          el.textContent = lang || '';
                        }
                      }
                    }}
                    dangerouslySetInnerHTML={
                      document.activeElement !== entryRefs.current[index]
                        ? { __html: (typeof lang === 'object' ? lang.language : lang) || '' }
                        : undefined
                    }
                  />
                </div>
              ))
            )}
            <style>{`
          [data-placeholder]:empty:before {
            content: attr(data-placeholder);
            color: #888;
            pointer-events: none;
          }
          [data-section="languages"] > div > div:hover {
            transform: translateY(-1px);
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          }
          [data-section="languages"] span[contenteditable]:focus {
            background: rgba(255,255,255,0.1) !important;
            border-radius: 4px;
          }
        `}</style>
          </div>
        )}
      </section>
    );
  }
);

export default Languages;
