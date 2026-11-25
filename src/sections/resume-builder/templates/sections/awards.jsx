import React, { useRef, useState, useImperativeHandle, forwardRef, useEffect } from 'react';
import { useResumeData } from '../../context/ResumeContext';
import SectionHeading from 'src/components/SectionHeading';
import SectionWrapper from '../../components/SectionWrapper';
import AwardItem from '../components/AwardItem';
import { getTemplateConfig, mergeStyles } from '../configs/templateConfigs';

const Awards = forwardRef(
  (
    {
      awardsList = [],
      sectionStyle,
      sectionNames = {},
      heading,
      sectionSettings = {},
      templateId = 'temp1',
    },
    ref
  ) => {
    const { updateAwards, updateField, resumeData, setSelectedSection, setResumeData, selectedSection } = useResumeData();
    const [activeIndex, setActiveIndex] = useState(-1);
    const [removed, setRemoved] = useState(false);
    const entryRefs = useRef([]);
    const headingRef = useRef(null);

    // Get template configuration
    const config = getTemplateConfig(templateId, 'awards');
    // Sync removed if external data appears
    useEffect(() => {
      if (awardsList.length && removed) setRemoved(false);
    }, [awardsList, removed]);

    useEffect(() => {
      if (awardsList && awardsList.length > 0) {
        setRemoved(false);
        if (activeIndex >= awardsList.length) {
          setActiveIndex(0);
        }
      }
    }, [awardsList]);

    useEffect(() => {
      if (selectedSection !== 'awards') {
        setActiveIndex(-1);
      }
    }, [selectedSection]);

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

    const handleFieldBlur = (index, field, e) => {
      const newValue = e.target.textContent || e.target.innerText || '';
      const updated = [...awardsList];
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
      const updated = [...awardsList];
      updated[index] = {
        ...updated[index],
        date: value,
      };
      updateAwards(updated);
    };

    const blankAward = () => ({ title: '', awarder: '', date: '', summary: '' });

    const addEntry = () => {
      if (removed || !awardsList.length) {
        setRemoved(false);
        updateAwards([blankAward()]);
        setActiveIndex(0);
        return;
      }
      const prevLen = awardsList.length;
      updateAwards([...(awardsList || []), blankAward()]);
      setActiveIndex(prevLen);
    };

    const deleteEntry = () => {
      if (activeIndex === -1 || awardsList.length === 1) {
        setResumeData((resumeData) => {
          const { awards, ...restData } = resumeData;
          return restData;
        });
        setRemoved(true);
        return;
      }
      if (!awardsList.length) return;
      const updated = awardsList.filter((_, i) => i !== activeIndex);
      updateAwards(updated);
      setActiveIndex(Math.max(0, activeIndex - (activeIndex === awardsList.length - 1 ? 1 : 0)));
    };

    const moveUp = () => {
      if (activeIndex <= 0) return;
      const updated = [...awardsList];
      [updated[activeIndex - 1], updated[activeIndex]] = [
        updated[activeIndex],
        updated[activeIndex - 1],
      ];
      updateAwards(updated);
      setActiveIndex(activeIndex - 1);
    };

    const moveDown = () => {
      if (activeIndex >= awardsList.length - 1) return;
      const updated = [...awardsList];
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
        entriesCount: awardsList.length,
        hasEntries: awardsList.length > 0 && !removed,
        canMoveUp: activeIndex > 0 && activeIndex !== -1,
        canMoveDown: activeIndex < awardsList.length - 1 && activeIndex !== -1,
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
          if (typeof idx !== 'number' || idx < 0 || idx >= awardsList.length) return '';
          const node = entryRefs.current[idx];
          if (!node) return '';
          return node.textContent || '';
        },
        improveWritingEntry: async (idx, data) => {
          if (typeof idx !== 'number' || idx < 0 || idx >= awardsList.length) return;
          if (!data || typeof data.text !== 'string') return;
          const updated = [...awardsList];
          updated[idx] = { ...updated[idx], summary: data.text };
          updateAwards(updated);
        },
      }),
      [awardsList, activeIndex, removed]
    );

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
    }, [activeIndex, awardsList.length, removed]);

    if (removed) return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;

    // Render header based on template configuration
    const renderHeader = () => {
      const { header } = config;
      const headerStyle = mergeStyles(header.style, sectionStyle?.headerOverrides || {});
      const sectionHeading = sectionNames.awards || heading || 'AWARDS';
      if (templateId === 'europass') {
        return (
          <div style={{ marginBottom: 8 }}>
            <div
              ref={headingRef}
              contentEditable
              suppressContentEditableWarning
              onBlur={handleSectionHeadingBlur}
              onClick={handleSectionHeadingClick}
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
              data-placeholder="AWARDS"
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
        );
      }
      if (templateId === 'temp2') {
        return (
          <div
            ref={headingRef}
            contentEditable
            suppressContentEditableWarning
            onBlur={handleSectionHeadingBlur}
            onClick={handleSectionHeadingClick}
            style={{
              background: sectionStyle?.primaryColor || '#70bfff',
              color: sectionStyle?.secondaryColor || '#222',
              borderRadius: 20,
              padding: '6px 24px',
              fontWeight: 500,
              fontSize: sectionStyle?.headingFontSize || 18,
              width: '100%',
              display: 'block',
              textAlign: 'left',
              marginBottom: 12,
              letterSpacing: 0.5,
              border: 'none',
              boxSizing: 'border-box',
              textTransform: 'uppercase',
            }}
            data-placeholder="AWARDS"
          >
            {sectionHeading}
          </div>
        );
      }

      // Temp1: Underline, dynamic colors, all caps
      if (templateId === 'temp1') {
        Object.assign(headerStyle, {
          color: sectionStyle?.primaryColor || '#222',
          fontSize: sectionStyle?.headingFontSize || 16,
          borderBottom: `2px solid ${sectionStyle?.secondaryColor || '#5e7588'}`,
          width: '100%',
          display: 'block',
          // paddingBottom: '6px',
          // marginBottom: '18px',
          background: 'none',
          borderRadius: 0,
          textTransform: 'uppercase',
        });
        return (
          <SectionHeading
            ref={headingRef}
            value={sectionHeading}
            placeholder="AWARDS"
            style={headerStyle}
            onClick={handleSectionHeadingClick}
            onBlur={handleSectionHeadingBlur}
          />
        );
      }

      return null;
    };

    // Render awards container based on template configuration
    const renderAwardsContainer = () => {
      const { container } = config;
      const containerStyle = mergeStyles(container.style, sectionStyle?.containerOverrides || {});

      return (
        <div style={containerStyle}>
          {awardsList.map((award, index) => (
            <AwardItem
              key={index}
              award={award}
              config={config.item}
              index={index}
              templateId={templateId}
              isActive={activeIndex === index}
              sectionStyle={sectionStyle}
              onClick={e => {
                e.stopPropagation();
                setActiveIndex(index);
                setSelectedSection('awards');
              }}
              onFieldBlur={handleFieldBlur}
              onFieldInput={handleFieldInput}
              onDateChange={handleDateChange}
              sectionSettings={sectionSettings}
              ref={el => entryRefs.current[index] = el}
            />
          ))}
        </div>
      );
    };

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
          onSettingsChange: (nextSettings) => updateField('sectionSettings', nextSettings),
          initialSettingsValues: {
            showTitle: sectionSettings.showTitle !== false,
            showAwarder: sectionSettings.showAwarder !== false,
            showDate: sectionSettings.showDate !== false,
            showSummary: sectionSettings.showSummary !== false,
          },
        }}
        childRef={ref}
      >
        <section
          data-section="awards"
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 'none',
            ...sectionStyle,
            backgroundColor: sectionStyle?.backgroundColor || 'transparent',
          }}
        >
          {renderHeader()}

          {renderAwardsContainer()}
          <style>{`
            [data-placeholder]:empty:before { 
              content: attr(data-placeholder); 
              color: #888; 
              pointer-events: none; 
            }
          `}</style>
        </section>
      </SectionWrapper>
    );
  }
);

export default Awards;