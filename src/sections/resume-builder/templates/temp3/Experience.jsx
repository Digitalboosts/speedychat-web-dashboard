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

const Experience = forwardRef(({ sectionNames, experienceList, sectionStyle, templateId = 'temp3' }, ref) => {
  const { updateExperience, updateField, resumeData, setSelectedSection, setResumeData, selectedSection } = useResumeData();
  const entryRefs = useRef([]);
  const headingRef = useRef(null);
  
  // Section settings for field visibility
  const sectionSettings = resumeData?.experienceSectionSettings || {};
  
  const [experiences, setExperiences] = useState(experienceList || []);
  const [removed, setRemoved] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1); // -1 means heading selected
  
  // Handle settings toggle from SectionToolbar
  const handleToggleSetting = (nextSettings) => {
    updateField('experienceSectionSettings', nextSettings);
  };

  useEffect(() => {
    setExperiences(experienceList || []);
    setRemoved(false);
    setActiveIndex(-1);
  }, [experienceList]);

  useEffect(() => {
    if (selectedSection !== 'experience') {
      setActiveIndex(-1);
    }
  }, [selectedSection]);

  const persist = useCallback((nextExperiences) => {
    updateExperience(nextExperiences);
  }, [updateExperience]);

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

  const handleExperienceClick = (idx, e) => {
    e.stopPropagation();
    setActiveIndex(idx);
    setSelectedSection('experience');
  };

  const handleSectionHeadingClick = (e) => {
    e.stopPropagation();
    setActiveIndex(-1);
    setSelectedSection('experience');
  };

  const handleSectionHeadingBlur = (e) => {
    const newHeading = e.target.textContent || e.target.innerHTML;
    // Update section names (this would need to be implemented in context if needed)
  };

  // Toolbar functions for SectionWrapper compatibility
  const addEntry = () => {
    if (removed) {
      setRemoved(false);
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
      const newExperiences = [newExperience];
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

    // Focus on the new experience after a short delay
    setTimeout(() => {
      const newIndex = updatedExperiences.length - 1;
      if (entryRefs.current[newIndex]) {
        const positionElement = entryRefs.current[newIndex].querySelector('[data-field="position"]');
        if (positionElement) {
          positionElement.focus();
          // Select all text
          const range = document.createRange();
          range.selectNodeContents(positionElement);
          const selection = window.getSelection();
          selection.removeAllRanges();
          selection.addRange(range);
        }
      }
    }, 100);
  };

  const deleteEntry = () => {
    // If activeIndex is -1 (heading selected), delete entire section
    if (activeIndex === -1) {
      setResumeData((resumeData) => {
        const { experience, ...restData } = resumeData;
        return restData;
      });
      setRemoved(true);
      setSelectedSection(null);
      return;
    }

    // Delete specific experience
    if (activeIndex >= 0 && activeIndex < experiences.length) {
      const updatedExperiences = [...experiences];
      updatedExperiences.splice(activeIndex, 1);
      
      if (updatedExperiences.length === 0) {
        setResumeData((resumeData) => {
          const { experience, ...restData } = resumeData;
          return restData;
        });
        setRemoved(true);
        return;
      }
      
      setExperiences(updatedExperiences);
      persist(updatedExperiences);
      const newIndex = Math.max(0, Math.min(activeIndex, updatedExperiences.length - 1));
      setActiveIndex(newIndex);
    }
  };

  const moveUp = () => {
    if (activeIndex <= 0) return;
    
    const updatedExperiences = [...experiences];
    [updatedExperiences[activeIndex], updatedExperiences[activeIndex - 1]] = 
    [updatedExperiences[activeIndex - 1], updatedExperiences[activeIndex]];
    
    setExperiences(updatedExperiences);
    persist(updatedExperiences);
    setActiveIndex(activeIndex - 1);
  };

  const moveDown = () => {
    if (activeIndex >= experiences.length - 1) return;
    
    const updatedExperiences = [...experiences];
    [updatedExperiences[activeIndex], updatedExperiences[activeIndex + 1]] = 
    [updatedExperiences[activeIndex + 1], updatedExperiences[activeIndex]];
    
    setExperiences(updatedExperiences);
    persist(updatedExperiences);
    setActiveIndex(activeIndex + 1);
  };

  // Imperative API for SectionWrapper
  useImperativeHandle(ref, () => ({
    addEntry,
    deleteEntry,
    moveUp,
    moveDown,
    activeIndex,
    entriesCount: experiences.length,
    hasEntries: experiences.length > 0 && !removed,
    canMoveUp: activeIndex > 0 && activeIndex !== -1,
    canMoveDown: activeIndex < experiences.length - 1 && activeIndex !== -1,
    sectionSettings,
    handleToggleSetting,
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
      if (typeof idx !== 'number' || idx < 0 || idx >= experiences.length) return '';
      const exp = experiences[idx];
      return `${exp.position || ''} at ${exp.company || ''} - ${exp.responsibilities || ''}`;
    },
    improveWritingEntry: async (idx, data) => {
      if (typeof idx !== 'number' || idx < 0 || idx >= experiences.length) return;
      if (!data || typeof data.text !== 'string') return;
      
      const updatedExperiences = [...experiences];
      updatedExperiences[idx] = { ...updatedExperiences[idx], responsibilities: data.text };
      setExperiences(updatedExperiences);
      persist(updatedExperiences);
    }
  }), [activeIndex, experiences, removed, sectionSettings, handleToggleSetting]);

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  // Don't show empty experiences unless section is selected
  if ((!experiences || experiences.length === 0) && selectedSection !== 'experience') {
    return null;
  }

  const accentGreen = sectionStyle?.primaryColor || '#2ca58d';
  const dividerColor = sectionStyle?.secondaryColor || '#2ca58d';
  const baseFontSize = sectionStyle?.fontSize || 14;

  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        ...sectionStyle,
        backgroundColor: 'transparent',
      }}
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
              marginTop: 10,
              marginBottom: 6,
              lineHeight: 1.2,
              width: '100%',
              textAlign: 'left',
              fontFamily: 'Arial, sans-serif',
            }}
            data-placeholder="PROFESSIONAL EXPERIENCE"
          >
            {sectionNames?.experience || 'PROFESSIONAL EXPERIENCE'}
          </span>
        </div>

        {/* Right side: Experience content */}
        <div style={{ 
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}>
          {/* Horizontal rule at top of experience area */}
          <div style={{
            width: '100%',
            height: 3,
            background: sectionStyle?.secondaryColor || dividerColor,
            // marginBottom: 16,
            borderRadius: 1,
            opacity: 0.9,
          }} />

          {/* Experience entries */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {experiences.map((experience, idx) => (
              <div
                key={idx}
                ref={el => entryRefs.current[idx] = el}
                onClick={(e) => handleExperienceClick(idx, e)}
                style={{
                  border: activeIndex === idx ? `2px solid ${accentGreen}` : '2px solid transparent',
                  borderRadius: 8,
                  padding: activeIndex === idx ? '12px' : '0',
                  backgroundColor: activeIndex === idx ? `${accentGreen}08` : 'transparent',
                  transition: 'all 0.2s ease',
                  cursor: 'pointer',
                }}
              >
                {/* Position and Company */}
                <div style={{ display: 'flex', flexDirection: 'column', marginBottom: 8 }}>
                  {(sectionSettings?.showPosition !== false) && (
                    <div
                      data-field="position"
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) => handleFieldBlur(idx, 'position', e)}
                      style={{
                        fontSize: baseFontSize + 2,
                        fontWeight: 700,
                        color: '#222',
                        fontFamily: sectionStyle?.fontFamily || 'Arial, sans-serif',
                        outline: 'none',
                        border: 'none',
                        background: 'transparent',
                        marginBottom: 4,
                        lineHeight: 1.3,
                      }}
                      data-placeholder="Position Title"
                    >
                      {experience.position || ''}
                    </div>
                  )}
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {(sectionSettings?.showCompany !== false) && (
                      <div
                        data-field="company"
                        contentEditable
                        suppressContentEditableWarning
                        onBlur={(e) => handleFieldBlur(idx, 'company', e)}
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
                        data-placeholder="Company Name"
                      >
                        {experience.company || ''}
                      </div>
                    )}
                    
                    {(sectionSettings?.showLocation !== false) && experience.location && (
                      <>
                        {(sectionSettings?.showCompany !== false) && <span style={{ color: '#666', fontSize: baseFontSize - 1 }}>•</span>}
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
                          {experience.location || ''}
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Dates */}
                {(sectionSettings?.showDates !== false) && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 12 }}>
                    <div
                      data-field="startDate"
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) => handleFieldBlur(idx, 'startDate', e)}
                      style={{
                        fontSize: baseFontSize - 1,
                        color: '#666',
                        fontFamily: sectionStyle?.fontFamily || 'Arial, sans-serif',
                        outline: 'none',
                        border: 'none',
                        background: 'transparent',
                        lineHeight: 1.4,
                      }}
                      data-placeholder="Start Date"
                    >
                      {experience.startDate || ''}
                    </div>
                    
                    {(experience.startDate || experience.endDate) && (
                      <span style={{ color: '#666', fontSize: baseFontSize - 1 }}>-</span>
                    )}
                    
                    <div
                      data-field="endDate"
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) => handleFieldBlur(idx, 'endDate', e)}
                      style={{
                        fontSize: baseFontSize - 1,
                        color: '#666',
                        fontFamily: sectionStyle?.fontFamily || 'Arial, sans-serif',
                        outline: 'none',
                        border: 'none',
                        background: 'transparent',
                        lineHeight: 1.4,
                      }}
                      data-placeholder="End Date / Present"
                    >
                      {experience.endDate || ''}
                    </div>
                  </div>
                )}

                {/* Responsibilities */}
                {(sectionSettings?.showResponsibilities !== false) && (
                  <div
                    data-field="responsibilities"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleFieldBlur(idx, 'responsibilities', e)}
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
                    data-placeholder="Describe your responsibilities and achievements..."
                  >
                    {experience.responsibilities || ''}
                  </div>
                )}

                {/* Achievements - if needed for future use */}
                {(sectionSettings?.showAchievements !== false) && experience.achievements && (
                  <div
                    data-field="achievements"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleFieldBlur(idx, 'achievements', e)}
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
                      marginTop: 8,
                    }}
                    data-placeholder="Key achievements..."
                  >
                    {experience.achievements || ''}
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
    </section>
  );
});

Experience.displayName = 'Temp3Experience';

export default Experience;