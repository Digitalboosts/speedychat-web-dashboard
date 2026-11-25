import React, { forwardRef, useImperativeHandle, useRef, useState, useEffect } from 'react';
import SectionHeading from 'src/components/SectionHeading';
import { useResumeData } from '../../context/ResumeContext';
import { getTemplateConfig, mergeStyles } from '../configs/templateConfigs';
import { logger } from 'src/utils/logger';

const References = forwardRef(
  (
    {
      referencesList,
      sectionStyle,
      sectionNames = {},
      heading = 'REFERENCES',
      originalData,
      onChange,
      onHeadingChange,
      templateId
    },
    ref
  ) => {
    const { updateReferences, updateField, resumeData, setSelectedSection, setResumeData, selectedSection } = useResumeData();

    // Always get sectionSettings from context
    const sectionSettings = resumeData?.referencesSectionSettings || {
      showName: true,
      showPosition: true,
      showCompany: true,
      showContact: true,
    };

    const [activeIndex, setActiveIndex] = useState(-1); // -1 means heading selected
    const [removed, setRemoved] = useState(false);
    const [references, setReferences] = useState(referencesList || []);
    const [isLocalUpdate, setIsLocalUpdate] = useState(false);
    const headingRef = useRef(null);
    const entryRefs = useRef([]);

    const config = getTemplateConfig(templateId, 'references');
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
        // If prop becomes empty, handle removal
        else if (referencesList.length === 0 && references.length > 0) {
          setReferences([]);
          setRemoved(true);
          setActiveIndex(-1);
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

    // Toolbar functions for SectionWrapper compatibility
    const addEntry = () => {
      logger.log('References addEntry called', { removed, references });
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
        return;
      }

      if (references.length === 1) {
        setResumeData((resumeData) => {
          const { references, ...restData } = resumeData;
          return restData;
        });
        setRemoved(true);
        return;
      }

      const updatedReferences = references.filter((_, i) => i !== activeIndex);
      const newIndex = Math.max(0, activeIndex - (activeIndex === references.length - 1 ? 1 : 0));
      setReferences(updatedReferences);
      persist(updatedReferences);
      setActiveIndex(newIndex);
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

    // Toolbar API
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
          if (activeIndex === -1) {
            return headingRef.current;
          } else if (activeIndex >= 0 && entryRefs.current[activeIndex]) {
            return entryRefs.current[activeIndex];
          }
          return null;
        },
        entryRefs: entryRefs.current,
        // Return the plain text of an entry for AI operations
        getEntryText: (idx) => {
          if (typeof idx !== 'number' || idx < 0 || idx >= references.length) return '';
          const node = entryRefs.current[idx];
          if (!node) return '';
          return node.textContent || '';
        },
        // Allow AI to replace the content of an entry (data: { text })
        improveWritingEntry: async (idx, data) => {
          if (typeof idx !== 'number' || idx < 0 || idx >= references.length) return;
          if (!data || typeof data.text !== 'string') return;
          const updated = [...references];
          // Put the AI text into the contact field (or could be a new field like description)
          updated[idx] = { ...updated[idx], contact: data.text };
          setReferences(updated);
          persist(updated);
        },
      }),
      [references, activeIndex, removed]
    );

    // Use SectionHeading for heading
    const sectionHeading = sectionNames.references || heading;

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
      setSelectedSection && setSelectedSection('references');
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

    const handleFieldInput = (index, field, e) => {
      const newValue = e.target.textContent?.trim() || '';

      // Clear the element if it's empty to show placeholder immediately
      if (!newValue) {
        e.target.innerHTML = '';
      }
    };

    const handleFieldInputWithCleanup = (index, field, e) => {
      const el = e.currentTarget;
      let text = el.textContent
        .replace(/\u200B/g, '')
        .replace(/\u00A0/g, ' ')
        .trim();
      if (el.innerHTML === '<br>' || /^<br\s*\/>$/.test(el.innerHTML.trim())) {
        el.innerHTML = '';
        text = '';
      }
      if (text === '') {
        el.innerHTML = '';
      }
    };

    if (removed) {
      return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
    }

    const handleEntryClick = (index, e) => {
      e.stopPropagation();
      setActiveIndex(index);
      setSelectedSection('references');
    };

    return (
      <section style={{ position: 'relative', ...sectionStyle }}>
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
              data-placeholder="REFERENCES"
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
            data-placeholder="REFERENCES"
          >
            {sectionHeading}
          </div>
        ) : (
          <SectionHeading
            ref={headingRef}
            value={sectionHeading}
            placeholder="REFERENCES"
            style={mergeStyles(
              config.header.style,
              {
                color: sectionStyle?.headingColor || sectionStyle?.primaryColor || config.header.style.color || '#222',
                fontSize: sectionStyle?.headingFontSize || config.header.style.fontSize || 16,
                ...(sectionStyle?.underline
                  ? {
                    borderBottom: `2px solid ${sectionStyle?.underlineColor || sectionStyle?.secondaryColor || '#23395d'}`,
                    width: '100%',
                    display: 'block',
                    paddingBottom: '6px',
                    marginBottom: '18px',
                  }
                  : {}),
              }
            )}
            onClick={handleSectionHeadingClick}
            onBlur={handleSectionHeadingBlur}
          />
        )}
        <div>
          {references && references.length > 0 ? references.map((reference, index) => (
            <div
              key={index}
              ref={(el) => (entryRefs.current[index] = el)}
              onClick={(e) => handleEntryClick(index, e)}
              style={{
                cursor: 'pointer',
                backgroundColor: activeIndex === index ? '#f0f0f0' : 'transparent',
                padding: '5px',
                borderRadius: '4px',
                margin: '2px 0',
              }}
            >
              {sectionSettings.showName !== false && (
                <h3
                  contentEditable={true}
                  suppressContentEditableWarning
                  onBlur={(e) => handleFieldBlur(index, 'name', e)}
                  onInput={(e) => handleFieldInputWithCleanup(index, 'name', e)}
                  data-placeholder="Click to edit name..."
                  style={{ cursor: 'text', outline: 'none', minHeight: '1em' }}
                >
                  {reference?.name}
                </h3>
              )}
              {sectionSettings.showPosition !== false && (
                <h4
                  contentEditable={true}
                  suppressContentEditableWarning
                  onBlur={(e) => handleFieldBlur(index, 'position', e)}
                  onInput={(e) => handleFieldInputWithCleanup(index, 'position', e)}
                  data-placeholder="Click to edit position..."
                  style={{ cursor: 'text', outline: 'none', minHeight: '1em' }}
                >
                  {reference?.position}
                </h4>
              )}
              {sectionSettings.showCompany !== false && (
                <p
                  contentEditable={true}
                  suppressContentEditableWarning
                  onBlur={(e) => handleFieldBlur(index, 'company', e)}
                  onInput={(e) => handleFieldInputWithCleanup(index, 'company', e)}
                  data-placeholder="Click to edit company..."
                  style={{ cursor: 'text', outline: 'none', minHeight: '1em' }}
                >
                  {reference?.company}
                </p>
              )}
              {sectionSettings.showContact !== false && (
                <p
                  contentEditable={true}
                  suppressContentEditableWarning
                  onBlur={(e) => handleFieldBlur(index, 'contact', e)}
                  onInput={(e) => handleFieldInputWithCleanup(index, 'contact', e)}
                  data-placeholder="Click to edit contact..."
                  style={{ cursor: 'text', outline: 'none', minHeight: '1em' }}
                >
                  {reference?.contact}
                </p>
              )}
            </div>
          )) : (
            <div style={{ padding: '10px', color: '#888', fontStyle: 'italic' }}>
              No reference entries yet. Click "Add" to create your first entry.
            </div>
          )}
          <style>{`[data-placeholder]:empty:before { content: attr(data-placeholder); color: #888; pointer-events: none; }`}</style>
        </div>
      </section>
    );
  }
);

export default References;
