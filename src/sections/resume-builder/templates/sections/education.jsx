import React, { useState, useRef, useImperativeHandle, forwardRef, useEffect } from 'react';
import { useResumeData } from '../../context/ResumeContext';
import useContentEditablePlaceholder from 'src/hooks/useContentEditablePlaceholder';
import SectionHeading from 'src/components/SectionHeading';
import SectionWrapper from '../../components/SectionWrapper';
import DateRangeDisplay from 'src/components/DatePicker/DateRangeDisplay';
import EducationItem from './EducationItem';
import { getTemplateConfig, mergeStyles } from '../configs/templateConfigs';
import { logger } from 'src/utils/logger';

const Education = forwardRef(
  (
    {
      educationList,
      sectionStyle,
      sectionNames = {},
      heading,
      onChange,
      onHeadingChange,
      originalData,
      templateId, // Add templateId prop with default
    },
    ref
  ) => {
    const headingRef = useRef(null);
    const entryRefs = useRef([]);

    // Get template configuration
    const config = getTemplateConfig(templateId, 'education');
    logger.log("education config:", config)
    const {
      updateEducation,
      updateField,
      resumeData,
      setSelectedSection,
      setResumeData,
      selectedSection,
    } = useResumeData();
    // Always get sectionSettings from context
    const sectionSettings = resumeData?.educationSectionSettings || {
      showDegree: true,
      showInstitution: true,
      showLocation: true,
      showGraduationDate: true,
      showAdditionalDetails: true,
    };
    const [activeIndex, setActiveIndex] = useState(-1);
    const [removed, setRemoved] = useState(false);
    const [educations, setEducations] = useState(() => {
      // For europass template, initialize with empty entry if no education data
      if (templateId === 'europass' && (!educationList || educationList.length === 0)) {
        return [{
          degree: '',
          major: '',
          institution: '',
          location: '',
          startDate: '',
          endDate: '',
          isPresent: false,
          graduationDate: '',
          additionalDetails: '',
        }];
      }
      return educationList || [];
    });
    const [isLocalUpdate, setIsLocalUpdate] = useState(false);

    // Auto-update settings based on content - disable toggles for empty fields
    const autoUpdateSettings = () => {
      if (!educations.length) return;

      // Check which fields have actual content
      const hasValues = {
        showDegree: educations.some(edu => edu.degree?.trim() || edu.major?.trim()),
        showInstitution: educations.some(edu => edu.institution?.trim()),
        showLocation: educations.some(edu => edu.location?.trim()),
        showGraduationDate: educations.some(edu => edu.startDate?.trim() || edu.endDate?.trim()),
        showAdditionalDetails: educations.some(edu => edu.additionalDetails?.trim()),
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
        updateField('educationSectionSettings', updatedSettings);
      }
    };
    // Only declare headingRef and entryRefs once at the top

    // Sync state when educationList prop changes - but only when necessary
    useEffect(() => {
      // Don't sync if we're in the middle of a local update
      if (isLocalUpdate) {
        setIsLocalUpdate(false);
        return;
      }

      // For europass template, use original data to preserve all fields
      let sourceEducation = educationList;
      if (templateId === 'europass' && originalData?.education) {
        sourceEducation = originalData.education;
        logger.log('📚 Using originalData.education for europass:', sourceEducation);
      }

      // Only sync if the sourceEducation exists and is meaningfully different
      if (sourceEducation) {
        // If local state is empty but prop has data, sync
        if (educations.length === 0 && sourceEducation.length > 0) {
          setEducations(sourceEducation);
          setRemoved(false);
          setActiveIndex(-1);
        }
        // If prop becomes empty, handle removal
        else if (sourceEducation.length === 0 && educations.length > 0) {
          setEducations([]);
          setRemoved(true);
          setActiveIndex(-1);
        }
      }
    }, [educationList, isLocalUpdate, templateId, originalData]);

    // Auto-update settings when educations change
    useEffect(() => {
      if (educations.length > 0) {
        autoUpdateSettings();
      }
    }, [educations]);

    // Clear activeIndex when section is deselected
    useEffect(() => {
      if (selectedSection !== 'education') {
        setActiveIndex(-1);
      }
    }, [selectedSection]);

    // Use dynamic heading from sectionNames, fallback to provided heading or default
    const sectionHeading = sectionNames.education || heading || 'EDUCATION';

    // Create placeholder hook for heading
    // (removed duplicate declaration)

    const persist = (nextEducations) => {
      setIsLocalUpdate(true);
      updateEducation(nextEducations);
    };

    const handleSectionHeadingBlur = (e) => {
      const newHeading = e.target.textContent || e.target.innerHTML;
      const currentSectionNames = resumeData?.sectionName || {};
      const updatedSectionNames = {
        ...currentSectionNames,
        education: newHeading,
      };
      updateField('sectionName', updatedSectionNames);
    };

    const handleSectionHeadingClick = (e) => {
      e.stopPropagation();
      setActiveIndex(-1);
      setSelectedSection('education');
    };

    const handleFieldBlur = (index, field, e) => {
      const newValue = e.target.textContent || e.target.innerText || '';
      const updatedEducations = [...educations];
      updatedEducations[index] = {
        ...updatedEducations[index],
        [field]: newValue,
      };
      setEducations(updatedEducations);
      persist(updatedEducations);

      // Clear the element if it's empty to show placeholder
      if (!newValue.trim()) {
        e.target.innerHTML = '';
      }
    };

    const handleFieldInput = (index, field, e) => {
      const newValue = e.target.textContent?.trim() || '';

      // Clear the element if it's empty to show placeholder immediately
      if (!newValue) {
        e.target.innerHTML = '';
      }
    };

    const handleDegreeBlur = (index, e) => {
      const newValue = e.target.textContent || e.target.innerText || '';
      const updatedEducations = [...educations];

      // Parse the input to separate degree and major
      if (newValue.includes(' in ')) {
        const [degree, ...majorParts] = newValue.split(' in ');
        updatedEducations[index] = {
          ...updatedEducations[index],
          degree: degree.trim(),
          major: majorParts.join(' in ').trim(),
        };
      } else {
        updatedEducations[index] = {
          ...updatedEducations[index],
          degree: newValue.trim(),
        };
      }

      setEducations(updatedEducations);
      persist(updatedEducations);
    };

    const handleDateChange = (index, field, value) => {
      const updatedEducations = [...educations];
      updatedEducations[index] = {
        ...updatedEducations[index],
        [field]: value,
      };
      setEducations(updatedEducations);
      persist(updatedEducations);
    };

    const handlePresentChange = (index, isPresent) => {
      const updatedEducations = [...educations];
      updatedEducations[index] = {
        ...updatedEducations[index],
        endDate: isPresent ? 'Present' : '',
        isPresent: isPresent,
      };
      setEducations(updatedEducations);
      persist(updatedEducations);
    };

    // Toolbar functions for SectionWrapper compatibility
    const addEntry = () => {
      logger.log('Education addEntry called', { removed, educations, templateId });
      if (removed) {
        setRemoved(false);
        const newEducations = [
          {
            degree: '',
            major: '',
            institution: '',
            location: '',
            startDate: '',
            endDate: '',
            isPresent: false,
            graduationDate: '',
            additionalDetails: '',
          },
        ];
        setEducations(newEducations);
        persist(newEducations);
        setActiveIndex(0);
        return;
      }

      const newEducation = {
        degree: '',
        major: '',
        institution: '',
        location: '',
        startDate: '',
        endDate: '',
        isPresent: false,
        graduationDate: '',
        additionalDetails: '',
      };
      const updatedEducations = [...educations, newEducation];
      setEducations(updatedEducations);
      persist(updatedEducations);
      setActiveIndex(updatedEducations.length - 1);
    };

    const deleteEntry = () => {
      if (activeIndex === -1) {
        if (templateId === 'europass') {
          // For europass, maintain at least one empty education
          const defaultEducation = [{
            degree: '',
            major: '',
            institution: '',
            location: '',
            startDate: '',
            endDate: '',
            isPresent: false,
            graduationDate: '',
            additionalDetails: '',
          }];
          setEducations(defaultEducation);
          persist(defaultEducation);
          setActiveIndex(0);
          return;
        } else {
          setResumeData((resumeData) => {
            const { education, ...restData } = resumeData;
            return restData;
          });
          setRemoved(true);
          setSelectedSection(null); // Clear selection when section is deleted
          return;
        }
      }

      if (educations.length === 1) {
        if (templateId === 'europass') {
          // For europass, maintain at least one empty education
          const defaultEducation = [{
            degree: '',
            major: '',
            institution: '',
            location: '',
            startDate: '',
            endDate: '',
            isPresent: false,
            graduationDate: '',
            additionalDetails: '',
          }];
          setEducations(defaultEducation);
          persist(defaultEducation);
          setActiveIndex(0);
          return;
        } else {
          setResumeData((resumeData) => {
            const { education, ...restData } = resumeData;
            return restData;
          });
          setRemoved(true);
          setSelectedSection(null); // Clear selection when section is deleted
          return;
        }
      }

      const updatedEducations = educations.filter((_, i) => i !== activeIndex);
      const newIndex = Math.max(0, activeIndex - (activeIndex === educations.length - 1 ? 1 : 0));
      setEducations(updatedEducations);
      persist(updatedEducations);
      setActiveIndex(newIndex);
    };

    const moveUp = () => {
      if (activeIndex <= 0) return;
      const newIndex = activeIndex - 1;
      const updatedEducations = [...educations];
      [updatedEducations[activeIndex - 1], updatedEducations[activeIndex]] = [
        updatedEducations[activeIndex],
        updatedEducations[activeIndex - 1],
      ];
      setEducations(updatedEducations);
      persist(updatedEducations);
      setActiveIndex(newIndex);
    };

    const moveDown = () => {
      if (activeIndex >= educations.length - 1) return;
      const newIndex = activeIndex + 1;
      const updatedEducations = [...educations];
      [updatedEducations[activeIndex + 1], updatedEducations[activeIndex]] = [
        updatedEducations[activeIndex],
        updatedEducations[activeIndex + 1],
      ];
      setEducations(updatedEducations);
      persist(updatedEducations);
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
        entriesCount: educations.length,
        hasEntries: educations.length > 0 && !removed,
        canMoveUp: activeIndex > 0 && activeIndex !== -1,
        canMoveDown: activeIndex < educations.length - 1 && activeIndex !== -1,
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
          if (typeof idx !== 'number' || idx < 0 || idx >= educations.length) return '';
          const node = entryRefs.current[idx];
          if (!node) return '';
          return node.textContent || '';
        },
        // Allow AI to replace the content of an entry (data: { text })
        improveWritingEntry: async (idx, data) => {
          if (typeof idx !== 'number' || idx < 0 || idx >= educations.length) return;
          if (!data || typeof data.text !== 'string') return;
          const updated = [...educations];
          // Put the AI text into the additionalDetails field (non-destructive)
          updated[idx] = { ...updated[idx], additionalDetails: data.text };
          setEducations(updated);
          persist(updated);
        },
      }),
      [activeIndex, educations, removed]
    );

    if (removed) {
      return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
    }

    const handleEntryClick = (index, e) => {
      e.stopPropagation();
      setActiveIndex(index);
      setSelectedSection('education');
    };

    // Helper function to render header based on template configuration
    const renderHeader = () => {
      const { header } = config;
      const headerStyle = mergeStyles(header.style, sectionStyle?.headerOverrides || {});
      const sectionHeading = sectionNames.education || heading || 'EDUCATION';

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
              data-placeholder="EDUCATION"
            >
              {sectionNames.education || heading || 'EDUCATION'}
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
            data-placeholder="EDUCATION"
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
            placeholder="EDUCATION"
            style={headerStyle}
            onClick={handleSectionHeadingClick}
            onBlur={handleSectionHeadingBlur}
          />
        );
      }

      return null;
    };

    // Helper function to render education container with template-specific styling
    const renderEducationContainer = () => {
      const containerConfig = config?.container || {};
      const timelineConfig = config?.timeline;
      // Check if any education entry is completely empty
      const allFieldsEmpty = educations.some(edu =>
        !edu.degree?.trim() &&
        !edu.institution?.trim() &&
        !edu.location?.trim() &&
        !edu.startDate?.trim() &&
        !edu.endDate?.trim() &&
        !edu.additionalDetails?.trim()
      );
      // If any entry is completely empty, force all toggles ON for rendering
      const effectiveSectionSettings = allFieldsEmpty
        ? {
          showDegree: true,
          showInstitution: true,
          showLocation: true,
          showGraduationDate: true,
          showAdditionalDetails: true,
        }
        : sectionSettings;
      return (
        <div style={{ position: 'relative', ...containerConfig }}>
          {/* Render timeline for timeline layouts */}
          {timelineConfig?.show && (
            <div style={timelineConfig.style}></div>
          )}

          {educations && educations.length > 0 ? (
            educations.map((education, index) => (
              <EducationItem
                key={index}
                education={education}
                index={index}
                activeIndex={activeIndex}
                sectionStyle={sectionStyle}
                config={config.item}
                sectionSettings={effectiveSectionSettings}
                onEntryClick={handleEntryClick}
                onFieldBlur={handleFieldBlur}
                onFieldInput={handleFieldInput}
                onDegreeBlur={handleDegreeBlur}
                onDateChange={handleDateChange}
                onPresentChange={handlePresentChange}
                entryRefs={entryRefs}
                templateId={templateId}
              />
            ))
          ) : (
            <div style={{ padding: '10px', color: '#888', fontStyle: 'italic' }}>
              No education entries yet. Click "Add" to create your first entry.
            </div>
          )}
        </div>
      );
    };

    return (
      <SectionWrapper
        key={`education-${JSON.stringify(sectionSettings)}`}
        sectionKey="education"
        toolbar={{
          add: addEntry,
          delete: deleteEntry,
          moveUp: moveUp,
          moveDown: moveDown,
          settingsOptions: [
            { key: 'showDegree', label: 'Degree' },
            { key: 'showInstitution', label: 'Institution' },
            { key: 'showLocation', label: 'Location' },
            { key: 'showGraduationDate', label: 'Graduation Date' },
            { key: 'showAdditionalDetails', label: 'Additional Details' },
          ],
          onSettingsChange: (nextSettings) => {
            updateField('educationSectionSettings', nextSettings);
          },
          initialSettingsValues: {
            showDegree: sectionSettings.showDegree !== false,
            showInstitution: sectionSettings.showInstitution !== false,
            showLocation: sectionSettings.showLocation !== false,
            showGraduationDate: sectionSettings.showGraduationDate !== false,
            showAdditionalDetails: sectionSettings.showAdditionalDetails !== false,
          },
        }}
        childRef={ref}
        styleOverrides={sectionStyle}
      >
        {renderHeader()}
        {renderEducationContainer()}
        <style>{`[data-placeholder]:empty:before { content: attr(data-placeholder); color: #888; pointer-events: none; }`}</style>
      </SectionWrapper>
    );
  }
);

export default Education;
