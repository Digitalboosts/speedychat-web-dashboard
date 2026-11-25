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
import DateRangeDisplay from 'src/components/DatePicker/DateRangeDisplay';
import { toast } from 'sonner';

const Education = forwardRef(({ sectionNames, educationList, sectionStyle, templateId = 'temp3', originalData }, ref) => {
  const { updateEducation, setSelectedSection, setResumeData, selectedSection, resumeData, updateField } = useResumeData();
  const entryRefs = useRef([]);
  const headingRef = useRef(null);
  
  // Get section settings from context
  const sectionSettings = resumeData?.educationSectionSettings || {
    showDegree: true,
    showInstitution: true,
    showLocation: true,
    showGraduationDate: true,
    showAdditionalDetails: true,
  };
  
  const [educations, setEducations] = useState(educationList || []);
  const [removed, setRemoved] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1); // -1 means heading selected

  useEffect(() => {
    setEducations(educationList || []);
    setRemoved(false);
    setActiveIndex(-1);
  }, [educationList]);

  useEffect(() => {
    if (selectedSection !== 'education') {
      setActiveIndex(-1);
    }
  }, [selectedSection]);

  const persist = useCallback((nextEducations) => {
    updateEducation(nextEducations);
  }, [updateEducation]);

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

  const handleEducationClick = (idx, e) => {
    e.stopPropagation();
    setActiveIndex(idx);
    setSelectedSection('education');
  };

  const handleSectionHeadingClick = (e) => {
    e.stopPropagation();
    setActiveIndex(-1);
    setSelectedSection('education');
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

  // Toolbar functions for SectionWrapper compatibility
  const addEntry = () => {
    if (removed) {
      setRemoved(false);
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
        description: '',
      };
      const newEducations = [newEducation];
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
      description: '',
    };
    const updatedEducations = [...educations, newEducation];
    setEducations(updatedEducations);
    persist(updatedEducations);
    setActiveIndex(updatedEducations.length - 1);

    // Focus on the new education after a short delay
    setTimeout(() => {
      const newIndex = updatedEducations.length - 1;
      if (entryRefs.current[newIndex]) {
        const degreeElement = entryRefs.current[newIndex].querySelector('[data-field="degree"]');
        if (degreeElement) {
          degreeElement.focus();
          const range = document.createRange();
          range.selectNodeContents(degreeElement);
          const selection = window.getSelection();
          selection.removeAllRanges();
          selection.addRange(range);
        }
      }
    }, 100);
  };

  const deleteEntry = () => {
    if (activeIndex === -1) {
      setResumeData((resumeData) => {
        const { education, ...restData } = resumeData;
        return restData;
      });
      setRemoved(true);
      setSelectedSection(null);
      return;
    }

    if (activeIndex >= 0 && activeIndex < educations.length) {
      const updatedEducations = [...educations];
      updatedEducations.splice(activeIndex, 1);
      
      if (updatedEducations.length === 0) {
        setResumeData((resumeData) => {
          const { education, ...restData } = resumeData;
          return restData;
        });
        setRemoved(true);
        return;
      }
      
      setEducations(updatedEducations);
      persist(updatedEducations);
      const newIndex = Math.max(0, Math.min(activeIndex, updatedEducations.length - 1));
      setActiveIndex(newIndex);
    }
  };

  const moveUp = () => {
    if (activeIndex <= 0) return;
    
    const updatedEducations = [...educations];
    [updatedEducations[activeIndex], updatedEducations[activeIndex - 1]] = 
    [updatedEducations[activeIndex - 1], updatedEducations[activeIndex]];
    
    setEducations(updatedEducations);
    persist(updatedEducations);
    setActiveIndex(activeIndex - 1);
  };

  const moveDown = () => {
    if (activeIndex >= educations.length - 1) return;
    
    const updatedEducations = [...educations];
    [updatedEducations[activeIndex], updatedEducations[activeIndex + 1]] = 
    [updatedEducations[activeIndex + 1], updatedEducations[activeIndex]];
    
    setEducations(updatedEducations);
    persist(updatedEducations);
    setActiveIndex(activeIndex + 1);
  };

  // Imperative API for SectionWrapper
  useImperativeHandle(ref, () => ({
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
    getEntryText: (idx) => {
      if (typeof idx !== 'number' || idx < 0 || idx >= educations.length) return '';
      const edu = educations[idx];
      return `${edu.degree || ''} at ${edu.institution || ''} - ${edu.description || ''}`;
    },
    improveWritingEntry: async (idx, data) => {
      if (typeof idx !== 'number' || idx < 0 || idx >= educations.length) return;
      if (!data || typeof data.text !== 'string') return;
      
      const updatedEducations = [...educations];
      updatedEducations[idx] = { ...updatedEducations[idx], description: data.text };
      setEducations(updatedEducations);
      persist(updatedEducations);
    }
  }), [activeIndex, educations, removed]);

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  if ((!educations || educations.length === 0) && selectedSection !== 'education') {
    return null;
  }

  const accentGreen = sectionStyle?.primaryColor || '#2ca58d';
  const dividerColor = sectionStyle?.secondaryColor || '#2ca58d';
  const baseFontSize = sectionStyle?.fontSize || 14;

  // Calculate effective settings - show all fields if any entry is completely empty
  const allFieldsEmpty = educations.some(edu =>
    !edu.degree?.trim() &&
    !edu.institution?.trim() &&
    !edu.location?.trim() &&
    !edu.startDate?.trim() &&
    !edu.endDate?.trim() &&
    !edu.additionalDetails?.trim()
  );
  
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
      {/* Two-column layout: heading left, content right */}
      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '24px',
        width: '100%',
      }}>
        {/* Left side: Section heading */}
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
            data-placeholder="EDUCATION"
          >
            {sectionNames?.education || 'EDUCATION'}
          </span>
        </div>

        {/* Right side: Education content */}
        <div style={{ 
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}>
          {/* Horizontal rule at top of education area */}
          <div style={{
            width: '100%',
            height: 3,
            background: sectionStyle?.secondaryColor || dividerColor,
            marginBottom: 8,
            borderRadius: 1,
            opacity: 0.9,
          }} />

          {/* Education entries */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {educations.map((education, idx) => (
              <div
                key={idx}
                ref={el => entryRefs.current[idx] = el}
                onClick={(e) => handleEducationClick(idx, e)}
                style={{
                  border: activeIndex === idx ? `2px solid ${accentGreen}` : '2px solid transparent',
                  borderRadius: 8,
                  padding: activeIndex === idx ? '12px' : '0',
                  backgroundColor: activeIndex === idx ? `${accentGreen}08` : 'transparent',
                  transition: 'all 0.2s ease',
                  cursor: 'pointer',
                }}
              >
                {/* Degree and Date - Same layout as temp1 */}
                {(effectiveSectionSettings.showDegree !== false || effectiveSectionSettings.showGraduationDate !== false) && (
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    lineHeight: 1.2,
                    margin: '2px 0',
                    marginBottom: 8,
                  }}>
                    {effectiveSectionSettings.showDegree !== false && (
                      <span
                        contentEditable={true}
                        suppressContentEditableWarning
                        onBlur={(e) => handleDegreeBlur(idx, e)}
                        onInput={(e) => handleFieldInput(idx, 'degree', e)}
                        data-placeholder="Click to edit degree..."
                        style={{
                          cursor: 'text',
                          outline: 'none',
                          minHeight: '1em',
                          flex: 1,
                          fontSize: baseFontSize + 2,
                          fontWeight: 700,
                          color: '#222',
                          fontFamily: sectionStyle?.fontFamily || 'Arial, sans-serif',
                        }}
                      >
                        {education.degree
                          ? education.major
                            ? `${education.degree} in ${education.major}`
                            : education.degree
                          : education.major || ''}
                      </span>
                    )}
                    {effectiveSectionSettings.showGraduationDate !== false && (
                      <span style={{ marginLeft: 16, flexShrink: 0 }}>
                        <DateRangeDisplay
                          startDate={education.startDate}
                          endDate={education.graduationDate || education.endDate}
                          onStartDateChange={(value) => handleDateChange(idx, 'startDate', value)}
                          onEndDateChange={(value) => handleDateChange(idx, 'graduationDate', value)}
                          onPresentChange={(isPresent) => handlePresentChange(idx, isPresent)}
                          isPresent={education.isPresent}
                          fontSize="inherit"
                        />
                      </span>
                    )}
                  </div>
                )}

                {/* Institution and Location */}
                {(effectiveSectionSettings.showInstitution !== false || effectiveSectionSettings.showLocation !== false) && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 8 }}>
                    {effectiveSectionSettings.showInstitution !== false && (
                      <div
                        data-field="institution"
                        contentEditable
                        suppressContentEditableWarning
                        onBlur={(e) => handleFieldBlur(idx, 'institution', e)}
                        style={{
                          fontSize: baseFontSize,
                          fontWeight: 600,
                          color: accentGreen,
                          fontFamily: sectionStyle?.fontFamily || 'Arial, sans-serif',
                          outline: 'none',
                          border: 'none',
                          background: 'transparent',
                          lineHeight: 1.4,
                        }}
                        data-placeholder="Institution Name"
                      >
                        {education.institution || ''}
                      </div>
                    )}
                    
                    {effectiveSectionSettings.showLocation !== false && (education.location || effectiveSectionSettings.showInstitution !== false) && (
                      <>
                        {effectiveSectionSettings.showInstitution !== false && (
                          <span style={{ color: '#666', fontSize: baseFontSize - 1 }}>•</span>
                        )}
                        <div
                          data-field="location"
                          contentEditable
                          suppressContentEditableWarning
                          onBlur={(e) => handleFieldBlur(idx, 'location', e)}
                          style={{
                            fontSize: baseFontSize - 1,
                            color: '#666',
                            fontFamily: sectionStyle?.fontFamily || 'Arial, sans-serif',
                            outline: 'none',
                            border: 'none',
                            background: 'transparent',
                            lineHeight: 1.4,
                          }}
                          data-placeholder="Location"
                        >
                          {education.location || ''}
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* Additional Details */}
                {effectiveSectionSettings.showAdditionalDetails !== false && (
                  <div
                    data-field="additionalDetails"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleFieldBlur(idx, 'additionalDetails', e)}
                    style={{
                      fontSize: baseFontSize,
                      color: '#444',
                      lineHeight: 1.6,
                      fontFamily: sectionStyle?.fontFamily || 'Arial, sans-serif',
                      outline: 'none',
                      border: 'none',
                      background: 'transparent',
                      minHeight: '20px',
                      textAlign: 'justify',
                      wordWrap: 'break-word',
                      overflowWrap: 'break-word',
                    }}
                    data-placeholder="Additional details, achievements, or relevant coursework..."
                  >
                    {education.additionalDetails || education.description || ''}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Placeholder styling */}
      <style>{`
        [data-placeholder]:empty:before { 
          content: attr(data-placeholder); 
          color: #888; 
          pointer-events: none; 
          font-style: italic;
        }
      `}</style>
    </SectionWrapper>
  );
});

Education.displayName = 'Temp3Education';

export default Education;