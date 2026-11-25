import React, { useState, useRef, useImperativeHandle, forwardRef, useEffect } from 'react';
import { useResumeData } from '../../context/ResumeContext';
import SectionHeading from 'src/components/SectionHeading';
import { getTemplateConfig, mergeStyles } from '../configs/templateConfigs';

const SocialWorks = forwardRef(
  (
    {
      socialWorks: socialWorksList,
      sectionStyle,
      sectionNames = {},
      heading,
      originalData,
      onChange,
      onHeadingChange,
      templateId
    },
    ref
  ) => {
    const {
      updateSocialWorks,
      updateField,
      resumeData,
      setSelectedSection,
      setResumeData,
      selectedSection,
    } = useResumeData();
    const [activeIndex, setActiveIndex] = useState(-1);
    const [removed, setRemoved] = useState(false);
    const [socialWorks, setSocialWorks] = useState(socialWorksList || []);
    const [isLocalUpdate, setIsLocalUpdate] = useState(false);
    const headingRef = useRef(null);
    const entryRefs = useRef([]);
    const config = getTemplateConfig(templateId, 'references');

    // Sync state when socialWorksList prop changes - but only when necessary
    useEffect(() => {
      // Don't sync if we're in the middle of a local update
      if (isLocalUpdate) {
        setIsLocalUpdate(false);
        return;
      }

      // Only sync if the socialWorksList prop exists and is meaningfully different
      if (socialWorksList) {
        // If local state is empty but prop has data, sync
        if (socialWorks.length === 0 && socialWorksList.length > 0) {
          setSocialWorks(socialWorksList);
          setRemoved(false);
          setActiveIndex(-1);
        }
        // If prop becomes empty, handle removal
        else if (socialWorksList.length === 0 && socialWorks.length > 0) {
          setSocialWorks([]);
          setRemoved(true);
          setActiveIndex(-1);
        }
      }
    }, [socialWorksList, isLocalUpdate]);

    // Clear activeIndex when section is deselected
    useEffect(() => {
      if (selectedSection !== 'socialWorks') {
        setActiveIndex(-1);
      }
    }, [selectedSection]);

    // Use dynamic heading from sectionNames, fallback to provided heading or default
    const sectionHeading = sectionNames.socialWorks || heading || 'SOCIAL WORKS';

    // Use SectionHeading for heading

    const persist = (nextSocialWorks) => {
      setIsLocalUpdate(true);
      updateSocialWorks(nextSocialWorks);
    };

    const handleSectionHeadingBlur = (e) => {
      const newHeading = e.target.textContent || e.target.innerHTML;
      const currentSectionNames = resumeData?.sectionName || {};
      const updatedSectionNames = {
        ...currentSectionNames,
        socialWorks: newHeading,
      };
      updateField('sectionName', updatedSectionNames);
    };

    const handleSectionHeadingClick = (e) => {
      e.stopPropagation();
      setActiveIndex(-1);
      setSelectedSection('socialWorks');
    };

    const handleEntryClick = (index, e) => {
      e.stopPropagation();
      setActiveIndex(index);
      setSelectedSection('socialWorks');
    };

    const handleFieldBlur = (index, e) => {
      const newValue = e.target.textContent?.trim() || '';
      const updatedSocialWorks = [...socialWorks];
      updatedSocialWorks[index] = newValue;
      setSocialWorks(updatedSocialWorks);
      persist(updatedSocialWorks);

      // Clear the element if it's empty to show placeholder
      if (!newValue) {
        e.target.innerHTML = '';
      }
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
        const newSocialWorks = [''];
        setSocialWorks(newSocialWorks);
        persist(newSocialWorks);
        setActiveIndex(0);
        return;
      }

      const newWork = '';
      const updatedSocialWorks = [...socialWorks, newWork];
      setSocialWorks(updatedSocialWorks);
      persist(updatedSocialWorks);
      setActiveIndex(updatedSocialWorks.length - 1);
    };

    const deleteEntry = () => {
      if (activeIndex === -1) {
        setResumeData((resumeData) => {
          const { socialWorks, ...restData } = resumeData;
          return restData;
        });
        setRemoved(true);
        return;
      }

      if (socialWorks.length === 1) {
        setResumeData((resumeData) => {
          const { socialWorks, ...restData } = resumeData;
          return restData;
        });
        setRemoved(true);
        return;
      }

      const updatedSocialWorks = socialWorks.filter((_, i) => i !== activeIndex);
      const newIndex = Math.max(0, activeIndex - (activeIndex === socialWorks.length - 1 ? 1 : 0));
      setSocialWorks(updatedSocialWorks);
      persist(updatedSocialWorks);
      setActiveIndex(newIndex);
    };

    const moveUp = () => {
      if (activeIndex <= 0) return;
      const newIndex = activeIndex - 1;
      const updatedSocialWorks = [...socialWorks];
      [updatedSocialWorks[activeIndex - 1], updatedSocialWorks[activeIndex]] = [
        updatedSocialWorks[activeIndex],
        updatedSocialWorks[activeIndex - 1],
      ];
      setSocialWorks(updatedSocialWorks);
      persist(updatedSocialWorks);
      setActiveIndex(newIndex);
    };

    const moveDown = () => {
      if (activeIndex >= socialWorks.length - 1) return;
      const newIndex = activeIndex + 1;
      const updatedSocialWorks = [...socialWorks];
      [updatedSocialWorks[activeIndex + 1], updatedSocialWorks[activeIndex]] = [
        updatedSocialWorks[activeIndex],
        updatedSocialWorks[activeIndex + 1],
      ];
      setSocialWorks(updatedSocialWorks);
      persist(updatedSocialWorks);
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
        entriesCount: socialWorks.length,
        hasEntries: socialWorks.length > 0 && !removed,
        canMoveUp: activeIndex > 0 && activeIndex !== -1,
        canMoveDown: activeIndex < socialWorks.length - 1 && activeIndex !== -1,
        getToolbarAnchor: () => {
          if (activeIndex === -1) {
            return headingRef.current;
          } else if (activeIndex >= 0 && entryRefs.current[activeIndex]) {
            return entryRefs.current[activeIndex];
          }
          return null;
        },
      }),
      [activeIndex, socialWorks, removed]
    );

    if (removed) {
      return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
    }

    return (
      <section style={{ position: 'relative', ...sectionStyle }}>
        { templateId === 'europass' ? (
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
              data-placeholder="SOCIAL WORKS"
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
            data-placeholder="SOCIAL WORKS"
          >
            {sectionHeading}
          </div>
        ) : (
          <SectionHeading
            ref={headingRef}
            value={sectionHeading}
            placeholder="SOCIAL WORKS"
            style={mergeStyles(
              config.header.style,
              {
                color: sectionStyle?.primaryColor || config.header.style.color || '#222',
                fontSize: sectionStyle?.headingFontSize || config.header.style.fontSize || 18,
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
        <div>
          {socialWorks && socialWorks.length > 0 ? socialWorks.map((work, index) => (
            <div
              key={index}
              ref={el => entryRefs.current[index] = el}
              onClick={(e) => handleEntryClick(index, e)}
            >
              <p
                contentEditable={true}
                suppressContentEditableWarning
                onBlur={(e) => handleFieldBlur(index, e)}
                onInput={(e) => handleFieldInput(index, e)}
                data-placeholder="Click to edit social work..."
                style={{ outline: 'none' }}
              >
                {work?.description || ''}
              </p>
            </div>
          )) : (
            <div style={{ padding: '10px', color: '#888', fontStyle: 'italic' }}>
              No social works yet. Click "Add" to create your first entry.
            </div>
          )}
          <style>{`[data-placeholder]:empty:before { content: attr(data-placeholder); color: #888; pointer-events: none; }`}</style>
        </div>
      </section>
    );
  }
);

export default SocialWorks;
