

import React, { useState, useRef, useEffect, forwardRef, useImperativeHandle } from 'react';
import SectionHeading from 'src/components/SectionHeading';
import { useResumeData } from '../../context/ResumeContext';
import { getTemplateConfig, mergeStyles } from '../configs/templateConfigs';
import { logger } from 'src/utils/logger';

const Interests = forwardRef(
  (
    {
      interestsList,
      sectionStyle,
      sectionNames = {},
      heading = 'INTERESTS',
      originalData,
      onChange,
      onHeadingChange,
      templateId
    },
    ref
  ) => {
    const { updateInterests, updateField, resumeData, setSelectedSection, selectedSection } = useResumeData();
    const [activeIndex, setActiveIndex] = useState(-1); // -1 means heading selected
    const [editingField, setEditingField] = useState(null);
    const [removed, setRemoved] = useState(false);
    const [interests, setInterests] = useState(interestsList || []);
    const [isLocalUpdate, setIsLocalUpdate] = useState(false);
    const headingRef = useRef(null);
    const entryRefs = useRef([]);

    const config = getTemplateConfig(templateId, 'interests');
    const sectionHeading = sectionNames.interests || heading;
    logger.log("check config", config)
    // Sync state when interestsList prop changes
    useEffect(() => {
      if (!isLocalUpdate) {
        if (interestsList && Array.isArray(interestsList)) {
          setInterests(interestsList);
        } else {
          setInterests([]);
        }
        setRemoved(false);
        setActiveIndex(-1);
      } else {
        setIsLocalUpdate(false);
      }
    }, [interestsList, isLocalUpdate]);

    // Clear activeIndex when section is deselected
    useEffect(() => {
      if (selectedSection !== 'interests') {
        setActiveIndex(-1);
        setEditingField(null);
      }
    }, [selectedSection]);

    // Add global click handler to clear editing state when clicking outside
    useEffect(() => {
      const handleGlobalClick = (e) => {
        if (editingField && !e.target.closest('[data-section="interests"]')) {
          setEditingField(null);
          setActiveIndex(-1);
        }
      };
      document.addEventListener('click', handleGlobalClick);
      return () => document.removeEventListener('click', handleGlobalClick);
    }, [editingField]);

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

    const handleInterestBlur = (index, e) => {
      const newValue = e.target.textContent;
      const updatedInterests = [...interests];
      updatedInterests[index] = newValue;
      setInterests(updatedInterests);
      persist(updatedInterests);
      setEditingField(null);
    };

    const handleInterestFocus = (index, e) => {
      setEditingField(index);
      setActiveIndex(index);
    };


    // Remove setInterests from onInput to prevent cursor jump
    const handleInterestInput = (index, e) => {
      // Only update placeholder visually, do not update state here
      const newValue = e.target.textContent;
      if (!newValue.trim()) {
        e.target.innerHTML = '';
      }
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
      const updatedInterests = [...interests];
      updatedInterests.push('');
      setInterests(updatedInterests);
      persist(updatedInterests);
      setSelectedSection('interests');
      setTimeout(() => {
        if (entryRefs.current[updatedInterests.length - 1]) {
          entryRefs.current[updatedInterests.length - 1].focus();
        }
      }, 100);
    };

    const deleteEntry = () => {
      if (activeIndex === -1) {
        setRemoved(true);
        setInterests([]);
        persist([]);
        setActiveIndex(-1);
        return;
      }
      const updatedInterests = [...interests];
      updatedInterests.splice(activeIndex, 1);
      setInterests(updatedInterests);
      persist(updatedInterests);
      setActiveIndex(Math.max(0, Math.min(activeIndex, updatedInterests.length - 1)));
      if (updatedInterests.length === 0) {
        setRemoved(true);
        setActiveIndex(-1);
      }
    };

    const moveUp = () => {
      if (activeIndex <= 0) return;
      const updatedInterests = [...interests];
      const temp = updatedInterests[activeIndex - 1];
      updatedInterests[activeIndex - 1] = updatedInterests[activeIndex];
      updatedInterests[activeIndex] = temp;
      setInterests(updatedInterests);
      persist(updatedInterests);
      setActiveIndex(activeIndex - 1);
    };

    const moveDown = () => {
      if (activeIndex < 0 || activeIndex >= interests.length - 1) return;
      const updatedInterests = [...interests];
      const temp = updatedInterests[activeIndex + 1];
      updatedInterests[activeIndex + 1] = updatedInterests[activeIndex];
      updatedInterests[activeIndex] = temp;
      setInterests(updatedInterests);
      persist(updatedInterests);
      setActiveIndex(activeIndex + 1);
    };

    // Imperative API for SectionWrapper
    useImperativeHandle(ref, () => {
      return {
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
          if (activeIndex >= 0 && entryRefs.current[activeIndex]) {
            return entryRefs.current[activeIndex];
          }
          return headingRef.current;
        },
        entryRefs: entryRefs.current,
        getEntryText: (idx) => interests[idx] || '',
        improveWritingEntry: async (idx, data) => { },
      };
    }, [activeIndex, interests, removed]);

    if (removed) {
      return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
    }

    if ((!interests || interests.length === 0) && selectedSection !== 'interests') {
      return null;
    }

    return (
      <section
        data-section="interests"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 'none',
          ...sectionStyle,
        }}
      >
        {/* Header */}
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
              data-placeholder="INTERESTS"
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
            data-placeholder="INTERESTS"
          >
            {sectionHeading}
          </div>
        ) : (
          <SectionHeading
            ref={headingRef}
            value={sectionHeading}
            placeholder="INTERESTS"
            style={mergeStyles(
              config.header.style,
              {
                color: sectionStyle?.headingColor || sectionStyle?.primaryColor || config.header.style.color || '#222',
                fontSize: sectionStyle?.headingFontSize || config.header.style.fontSize || 22,
                ...(sectionStyle?.underline
                  ? {
                    borderBottom: `2px solid ${sectionStyle?.underlineColor || sectionStyle?.secondaryColor || '#23395d'}`,
                    width: '100%',
                    display: 'block',
                  }
                  : {}),
              }
            )}
            onClick={handleSectionHeadingClick}
            onBlur={handleSectionHeadingBlur}
          />
        )}

        {/* Content */}
        {templateId === 'europass' ? (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: 0,
              marginTop: 8,
              width: '100%',
              lineHeight: '1.8',
              minHeight: 20,
            }}
          >
            {(!interests || interests.length === 0) ? (
              <span style={{ color: 'black', fontStyle: 'italic' }}>No interests added yet.</span>
            ) : (
              interests.map((interest, index) => (
                <React.Fragment key={index}>
                  <span
                    ref={el => (entryRefs.current[index] = el)}
                    contentEditable
                    suppressContentEditableWarning
                    data-placeholder="Click to edit interest..."
                    onBlur={e => handleInterestBlur(index, e)}
                    onFocus={e => handleInterestFocus(index, e)}
                    onInput={e => handleInterestInput(index, e)}
                    style={{
                      cursor: 'text',
                      outline: 'none',
                      minWidth: '60px',
                      display: 'inline-block',
                      color: '#222',
                      background: activeIndex === index ? 'rgba(41,87,164,0.07)' : 'transparent',
                      borderRadius: 4,
                      padding: '2px 8px',
                      marginRight: 4,
                      transition: 'background 0.2s',
                      fontSize: 14,
                    }}
                    tabIndex={0}
                    onClick={e => {
                      e.stopPropagation();
                      setActiveIndex(index);
                      setSelectedSection('interests');
                    }}
                  >
                    {interest}
                  </span>
                  {index < interests.length - 1 && (
                    <span style={{ margin: '0 8px', color: '#222', fontSize: 18, userSelect: 'none' }}>•</span>
                  )}
                </React.Fragment>
              ))
            )}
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
            {(!interests || interests.length === 0) ? (
              <span style={{ color: '#888', fontStyle: 'italic' }}>No interests added yet.</span>
            ) : (
              interests.map((interest, index) => (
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
                    setSelectedSection('interests');
                  }}
                >
                  <span
                    contentEditable={true}
                    suppressContentEditableWarning
                    data-placeholder="Click to edit interest..."
                    onBlur={e => handleInterestBlur(index, e)}
                    onFocus={e => handleInterestFocus(index, e)}
                    onInput={e => handleInterestInput(index, e)}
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
                      if (el && document.activeElement === el && el.textContent !== interest) {
                        if (!el.isContentEditable || document.activeElement !== el) {
                          el.textContent = interest || '';
                        }
                      }
                    }}
                    dangerouslySetInnerHTML={document.activeElement !== entryRefs.current[index] ? { __html: interest || '' } : undefined}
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
          [data-section="interests"] > div > div:hover {
            transform: translateY(-1px);
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          }
          [data-section="interests"] span[contenteditable]:focus {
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

export default Interests;
