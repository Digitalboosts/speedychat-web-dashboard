import React, { useState, useRef, useImperativeHandle, forwardRef, useEffect } from 'react';
// Removed ExperienceEntry import
import { useResumeData } from '../../context/ResumeContext';
import useContentEditablePlaceholder from 'src/hooks/useContentEditablePlaceholder';
import SectionHeading from 'src/components/SectionHeading';
import SectionWrapper from '../../components/SectionWrapper';
import DateRangeDisplay from 'src/components/DatePicker/DateRangeDisplay';
import ExperienceItem from '../components/ExperienceItem';
import { getTemplateConfig, mergeStyles } from '../configs/templateConfigs';
import { logger } from 'src/utils/logger';

const Experience = forwardRef(
  (
    {
      // experienceList,
      sectionStyle,
      sectionNames = {},
      heading,
      originalData,
      templateId, // New prop for template identification
    },
    ref
  ) => {

    const { updateExperience, updateField, resumeData, setSelectedSection, setResumeData, selectedSection } = useResumeData();
    const experienceList = resumeData?.experience || [];
    logger.log("experienceList:", experienceList)
    // Get template configuration
    const config = getTemplateConfig(templateId, 'experience');

    const entryRefs = useRef([]);
    const headingRef = useRef(null);
    
    // For Europass template: Always use all fields enabled, for others use saved settings
    const defaultSettings = templateId === 'europass' ? {
      showPosition: true,
      showCompany: true,
      showLocation: true,
      showDates: true,
      showResponsibilities: true,
      showAchievements: true,
    } : {};
    
    const sectionSettings = templateId === 'europass' 
      ? defaultSettings 
      : (resumeData?.experienceSectionSettings || {});
    
    const [activeIndex, setActiveIndex] = useState(-1); // -1 means heading selected
    // Accepts the whole settings object from SectionToolbar
    const handleToggleSetting = (nextSettings) => {
      // For Europass, don't allow disabling fields
      if (templateId === 'europass') {
        return; // Do nothing for Europass - all fields stay enabled
      }
      updateField('experienceSectionSettings', nextSettings);
    };
    const [removed, setRemoved] = useState(false);
    const [experiences, setExperiences] = useState(experienceList || []);

    // Auto-update settings based on content - disable toggles for empty fields
    const autoUpdateSettings = () => {
      // Skip auto-updating for Europass - all fields stay enabled
      if (templateId === 'europass' || !experiences.length) return;

      // Check which fields have actual content
      const hasValues = {
        showPosition: experiences.some(exp => exp.position?.trim()),
        showCompany: experiences.some(exp => exp.company?.trim()),
        showLocation: experiences.some(exp => exp.location?.trim()),
        showDates: experiences.some(exp => exp.startDate?.trim() || exp.endDate?.trim()),
        showResponsibilities: experiences.some(exp => exp.responsibilities?.trim()),
        showAchievements: experiences.some(exp => exp.achievements?.trim()),
      };

      const updatedSettings = { ...sectionSettings };
      let hasChanges = false;

      Object.keys(hasValues).forEach(key => {
        // Auto-disable toggle if field is empty
        if (!hasValues[key] && sectionSettings[key] !== false) {
          updatedSettings[key] = false;
          hasChanges = true;
        }
      });

      if (hasChanges) {
        updateField('experienceSectionSettings', updatedSettings);
      }
    };

    // Sync state when experienceList prop changes
    // useEffect(() => {
    //   setExperiences(experienceList || []);
    //   setRemoved(false);
    //   setActiveIndex(-1);
    // }, [experienceList]);
    useEffect(() => {
      // Only update if the arrays are different (by reference or length)
      if (
        experienceList !== experiences &&
        (experienceList.length !== experiences.length ||
          !experienceList.every((exp, idx) => exp === experiences[idx]))
      ) {
        setExperiences(experienceList || []);
        setRemoved(false);
        setActiveIndex(-1);
      }
      // eslint-disable-next-line
    }, [experienceList]);

    // Auto-update settings when experiences change
    useEffect(() => {
      if (experiences.length > 0) {
        autoUpdateSettings();
      }
    }, [experiences]);

    // Clear activeIndex when section is deselected
    useEffect(() => {
      if (selectedSection !== 'experience') {
        setActiveIndex(-1);
      }
    }, [selectedSection]);

    // Use dynamic heading from sectionNames, fallback to provided heading or default
    const sectionHeading = sectionNames.experience || heading || 'EXPERIENCE';

    // Create placeholder hook for heading
    const headingEditable = useContentEditablePlaceholder({
      placeholder: 'EXPERIENCE',
      initialValue: sectionHeading,
      singleLine: true,
    });

    const persist = (nextExperiences) => {
      updateExperience(nextExperiences);
    };

    const handleSectionHeadingBlur = (e) => {
      const newHeading = e.target.textContent || e.target.innerHTML;
      // Get the complete sectionName object from current resumeData to preserve all keys
      const currentSectionNames = resumeData?.sectionName || {};
      const updatedSectionNames = {
        ...currentSectionNames,
        experience: newHeading,
      };
      updateField('sectionName', updatedSectionNames);
    };

    const handleSectionHeadingClick = (e) => {
      e.stopPropagation();
      setActiveIndex(-1); // Clear experience selection when clicking heading
      setSelectedSection('experience');
    };

    const handleFieldBlur = (index, field, e) => {
      const newValue = e.target.textContent || e.target.innerText || '';
      const updatedExperiences = [...experiences];
      updatedExperiences[index] = {
        ...updatedExperiences[index],
        [field]: newValue,
      };
      setExperiences(updatedExperiences);
      persist(updatedExperiences);
    };

    const handleDateChange = (index, field, value) => {
      const updatedExperiences = [...experiences];
      updatedExperiences[index] = {
        ...updatedExperiences[index],
        [field]: value,
      };
      setExperiences(updatedExperiences);
      persist(updatedExperiences);
    };

    const handlePresentChange = (index, isPresent) => {
      const updatedExperiences = [...experiences];
      updatedExperiences[index] = {
        ...updatedExperiences[index],
        endDate: isPresent ? 'Present' : '',
        isPresent: isPresent,
      };
      setExperiences(updatedExperiences);
      persist(updatedExperiences);
    };

    // Toolbar functions for SectionWrapper compatibility
    const addEntry = () => {
      if (removed) {
        setRemoved(false);
        const newExperiences = [
          {
            position: '',
            company: '',
            location: '',
            startDate: '',
            endDate: '',
            isPresent: false,
            responsibilities: '',
            achievements: '',
          },
        ];
        setExperiences(newExperiences);
        persist(newExperiences);
        setActiveIndex(0);
        return;
      }

      const newExperience = {
        position: '',
        company: '',
        location: '',
        startDate: '',
        endDate: '',
        isPresent: false,
        responsibilities: '',
        achievements: '',
      };
      const updatedExperiences = [...experiences, newExperience];
      setExperiences(updatedExperiences);
      persist(updatedExperiences);
      setActiveIndex(updatedExperiences.length - 1);
    };

    const deleteEntry = () => {
      // If activeIndex is -1 (heading selected) or only one entry exists, delete entire section
      if (activeIndex === -1 || experiences.length === 1) {
        setResumeData((resumeData) => {
          const { experience, ...restData } = resumeData;
          return restData;
        });
        setRemoved(true);
        setSelectedSection(null); // Clear selection when section is deleted
        return;
      }

      if (!experiences.length) return;
      const updatedExperiences = experiences.filter((_, i) => i !== activeIndex);
      setExperiences(updatedExperiences);
      persist(updatedExperiences);
      setActiveIndex(Math.max(0, activeIndex - (activeIndex === experiences.length - 1 ? 1 : 0)));
    };

    const moveUp = () => {
      if (activeIndex <= 0) return;
      const newIndex = activeIndex - 1;
      const updatedExperiences = [...experiences];
      [updatedExperiences[activeIndex - 1], updatedExperiences[activeIndex]] = [
        updatedExperiences[activeIndex],
        updatedExperiences[activeIndex - 1],
      ];
      setExperiences(updatedExperiences);
      persist(updatedExperiences);
      setActiveIndex(newIndex);
    };

    const moveDown = () => {
      if (activeIndex >= experiences.length - 1) return;
      const newIndex = activeIndex + 1;
      const updatedExperiences = [...experiences];
      [updatedExperiences[activeIndex + 1], updatedExperiences[activeIndex]] = [
        updatedExperiences[activeIndex],
        updatedExperiences[activeIndex + 1],
      ];
      setExperiences(updatedExperiences);
      persist(updatedExperiences);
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
        entriesCount: experiences.length,
        hasEntries: experiences.length > 0 && !removed,
        canMoveUp: activeIndex > 0 && activeIndex !== -1,
        canMoveDown: activeIndex < experiences.length - 1 && activeIndex !== -1,
        getToolbarAnchor: () => {
          if (activeIndex === -1) return headingRef.current;
          return entryRefs.current[activeIndex] || null;
        },
        entryRefs: entryRefs.current,
        // Return the plain text of an entry for AI operations
        getEntryText: (idx) => {
          if (typeof idx !== 'number' || idx < 0 || idx >= experiences.length) return '';
          const node = entryRefs.current[idx];
          if (!node) return '';
          return node.textContent || '';
        },
        // Allow AI to replace the content of an entry (data: { text })
        improveWritingEntry: async (idx, data) => {
          if (typeof idx !== 'number' || idx < 0 || idx >= experiences.length) return;
          if (!data || typeof data.text !== 'string') return;
          const updated = [...experiences];
          // Put the AI text into the responsibilities field (non-destructive)
          updated[idx] = { ...updated[idx], responsibilities: data.text };
          setExperiences(updated);
          persist(updated);
        },
      }),
      [activeIndex, experiences, removed]
    );

    if (removed) {
      return null;
    }

    if (!experiences || experiences.length === 0) {
      return null;
    }

    // Render header based on template configuration
    const renderHeader = () => {
      const { header } = config;
      const headerStyle = mergeStyles(header.style, sectionStyle?.headerOverrides || {});
      const sectionHeading = sectionNames.experience || heading || 'EXPERIENCE';

      // Temp1: Underline, dynamic colors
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
            placeholder="EXPERIENCE"
            style={headerStyle}
            onClick={handleSectionHeadingClick}
            onBlur={handleSectionHeadingBlur}
          />
        );
      }

      // Temp2: pill style, dynamic colors
      if (templateId === 'temp2') {
        Object.assign(headerStyle, {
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
        });
        delete headerStyle.borderBottom;
        delete headerStyle.paddingBottom;
        delete headerStyle.marginBottom;
        return (
          <div
            ref={headingRef}
            contentEditable
            suppressContentEditableWarning
            onBlur={handleSectionHeadingBlur}
            onClick={handleSectionHeadingClick}
            style={headerStyle}
            data-placeholder="EXPERIENCE"
          >
            {sectionHeading}
          </div>
        );
      }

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
              data-placeholder="WORK EXPERIENCE"
            >
              {sectionNames.experience || heading || 'WORK EXPERIENCE'}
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

      // If you want to handle unexpected templateId, you can return null or a default:
      return null;
    };

    // Render experiences container based on template configuration
    const renderExperiencesContainer = () => {
      const { container } = config;
      const containerStyle = mergeStyles(container, sectionStyle?.containerOverrides || {});

      // Remove any shadow for temp2 to match design
      if (templateId === 'temp2') {
        containerStyle.boxShadow = 'none';
      }

      return (
        <div style={containerStyle}>
          {experiences.map((experience, index) => (
            <ExperienceItem
              key={index}
              experience={experience}
              config={config.item}
              templateId={templateId}
              isActive={activeIndex === index}
              sectionStyle={sectionStyle}
              sectionSettings={sectionSettings}
              onFieldBlur={handleFieldBlur}
              onDateChange={handleDateChange}
              onPresentChange={handlePresentChange}
              onClick={e => {
                e.stopPropagation();
                setActiveIndex(index);
                setSelectedSection('experience');
              }}
              entryRef={el => entryRefs.current[index] = el}
              index={index}
            />
          ))}
        </div>
      );
    };

    return (
      <SectionWrapper
        key={`experience-${JSON.stringify(sectionSettings)}`}
        sectionKey="experience"
        toolbar={{
          add: addEntry,
          delete: deleteEntry,
          moveUp: moveUp,
          moveDown: moveDown,
          settingsOptions: [
            { key: 'showPosition', label: 'Position' },
            { key: 'showCompany', label: 'Company' },
            { key: 'showLocation', label: 'Location' },
            { key: 'showDates', label: 'Dates' },
            { key: 'showResponsibilities', label: 'Responsibilities' },
            { key: 'showAchievements', label: 'Achievements' },
          ],
          onSettingsChange: handleToggleSetting,
          initialSettingsValues: templateId === 'europass' ? {
            // For Europass: All fields are always enabled and locked
            showPosition: true,
            showCompany: true,
            showLocation: true,
            showDates: true,
            showResponsibilities: true,
            showAchievements: true,
          } : {
            // For other templates: Use saved settings with defaults
            showPosition: sectionSettings.showPosition !== false,
            showCompany: sectionSettings.showCompany !== false,
            showLocation: sectionSettings.showLocation !== false,
            showDates: sectionSettings.showDates !== false,
            showResponsibilities: sectionSettings.showResponsibilities !== false,
            showAchievements: sectionSettings.showAchievements !== false,
          },
        }}
        childRef={ref}
      >
        <section
          data-section="experience"
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 'none',
            ...sectionStyle,
            // Ensure no shadow for temp2
            ...(templateId === 'temp2' ? { boxShadow: 'none' } : {}),
            backgroundColor: sectionStyle?.backgroundColor || 'transparent',
          }}
        >
          {/* Experience header */}
          {renderHeader()}

          {/* Experience content */}
          {renderExperiencesContainer()}

          {/* Template-specific styles */}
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
export default Experience;
