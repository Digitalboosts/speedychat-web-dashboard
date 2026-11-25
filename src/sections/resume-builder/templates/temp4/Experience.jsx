import React, {
  forwardRef,
  useRef,
  useState,
  useEffect,
  useCallback,
  useImperativeHandle
} from 'react';
import { useResumeData } from '../../context/ResumeContext';

const Experience = forwardRef(({ sectionNames, experienceList, sectionStyle, templateId = 'temp4' }, ref) => {
  const { updateExperience, setSelectedSection, setResumeData, selectedSection } = useResumeData();
  const entryRefs = useRef([]);
  
  const initialExperiences = experienceList && experienceList.length > 0 
    ? experienceList.filter(exp => 
        exp && (exp.position || exp.company || exp.startDate || exp.endDate || exp.responsibilities)
      )
    : [{ position: '', company: '', startDate: '', endDate: '', isPresent: false, responsibilities: '' }];
  
  const [experiences, setExperiences] = useState(initialExperiences);
  const [removed, setRemoved] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const mainBlue = '#23408e';
  const baseFontSize = sectionStyle?.fontSize || 14;

  useEffect(() => {
    const newExperiences = experienceList && experienceList.length > 0 
      ? experienceList.filter(exp => 
          exp && (exp.position || exp.company || exp.startDate || exp.endDate || exp.responsibilities)
        )
      : [{ position: '', company: '', startDate: '', endDate: '', isPresent: false, responsibilities: '' }];
    setExperiences(newExperiences.length ? newExperiences : [{ position: '', company: '', startDate: '', endDate: '', isPresent: false, responsibilities: '' }]);
    setRemoved(false);
    setActiveIndex(-1);
  }, [experienceList]);

  const persist = useCallback((nextExperiences) => {
    const filteredExperiences = nextExperiences.filter(exp => 
      exp && (exp.position || exp.company || exp.startDate || exp.endDate || exp.responsibilities)
    );
    updateExperience(filteredExperiences);
  }, [updateExperience]);

  const handleFieldBlur = (idx, fieldName) => {
    const el = entryRefs.current[idx]?.querySelector(`[data-field="${fieldName}"]`);
    if (!el) return;
    const text = el.textContent || '';
    setExperiences((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], [fieldName]: text };
      persist(next);
      return next;
    });
  };

  const handleEntryClick = (idx, e) => {
    e.stopPropagation();
    setActiveIndex(idx);
    setSelectedSection('experience');
  };

  const addEntry = () => {
    if (removed) {
      setRemoved(false);
      const newExperiences = [{ position: 'Position Title', company: 'Company Name', startDate: 'Start Date', endDate: 'End Date', isPresent: false, responsibilities: '' }];
      setExperiences(newExperiences);
      persist(newExperiences);
      setActiveIndex(0);
      return;
    }

    const updatedExperiences = [...experiences];
    updatedExperiences.push({ position: 'Position Title', company: 'Company Name', startDate: 'Start Date', endDate: 'End Date', isPresent: false, responsibilities: '' });
    setExperiences(updatedExperiences);
    persist(updatedExperiences);
    setActiveIndex(updatedExperiences.length - 1);
  };

  const deleteEntry = () => {
    if (activeIndex === -1) {
      setResumeData((resumeData) => {
        const { experience, ...restData } = resumeData;
        return restData;
      });
      setRemoved(true);
      setSelectedSection(null);
      return;
    }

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
    getToolbarAnchor: () => {
      if (activeIndex >= 0 && entryRefs.current[activeIndex]) {
        return entryRefs.current[activeIndex];
      }
      return null;
    },
    entryRefs: entryRefs.current
  }), [activeIndex, experiences, removed]);

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  if ((!experiences || experiences.length === 0) && selectedSection !== 'experience') {
    return null;
  }

  return (
    <section style={{ position: 'relative', width: '100%', ...sectionStyle, backgroundColor: 'transparent' }}>
      {/* Blue section heading */}
      <div style={{
        background: mainBlue,
        color: '#fff',
        fontWeight: 700,
        fontSize: 16,
        padding: '6px 16px',
        borderRadius: 4,
        marginTop: 24,
        marginBottom: 12,
        letterSpacing: 0.5,
        textTransform: 'uppercase',
        width: 'fit-content',
        boxShadow: '0 1px 4px rgba(35,64,142,0.08)',
      }}>
        {sectionNames?.experience || 'WORK EXPERIENCE'}
      </div>

      {/* Experience entries */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 8 }}>
        {experiences.filter(exp => exp !== null && exp !== undefined).map((exp, idx) => (
            <div
            key={idx}
            ref={el => entryRefs.current[idx] = el}
            onClick={(e) => handleEntryClick(idx, e)}
            style={{
              cursor: 'pointer',
              outline: 'none',
              border: activeIndex === idx ? '2px solid ' + mainBlue : '2px solid transparent',
              background: 'transparent',
              margin: 0,
                padding: '0',
              transition: 'all 0.12s ease',
              borderRadius: 4,
              backgroundColor: activeIndex === idx ? '#f7fafc' : 'transparent',
              width: '100%',
              boxSizing: 'border-box',
            }}
          >
            {/* Job Title and Company */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              marginBottom: '8px',
              flexWrap: 'wrap',
              gap: '8px',
            }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', flex: '1 1 auto' }}>
                <span
                  data-field="position"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={() => handleFieldBlur(idx, 'position')}
                  style={{
                    fontSize: baseFontSize + 1,
                    fontWeight: 700,
                    color: '#222',
                    fontFamily: 'Inter, Arial, sans-serif',
                    cursor: 'text',
                    outline: 'none',
                    border: 'none',
                    background: 'transparent',
                    padding: '2px 4px',
                    minWidth: '150px',
                  }}
                  data-placeholder="Position Title"
                >
                  {exp.position}
                </span>
                
                <span style={{ color: '#666', fontSize: baseFontSize }}>at</span>
                
                <span
                  data-field="company"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={() => handleFieldBlur(idx, 'company')}
                  style={{
                    fontSize: baseFontSize,
                    fontWeight: 600,
                    color: mainBlue,
                    fontFamily: 'Inter, Arial, sans-serif',
                    cursor: 'text',
                    outline: 'none',
                    border: 'none',
                    background: 'transparent',
                    padding: '2px 4px',
                    minWidth: '120px',
                  }}
                  data-placeholder="Company Name"
                >
                  {exp.company}
                </span>
              </div>
              
              {/* Date Range */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
                <span
                  data-field="startDate"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={() => handleFieldBlur(idx, 'startDate')}
                  style={{
                    fontSize: baseFontSize - 1,
                    color: '#666',
                    fontFamily: 'Inter, Arial, sans-serif',
                    cursor: 'text',
                    outline: 'none',
                    border: 'none',
                    background: 'transparent',
                    padding: '2px 4px',
                    minWidth: '60px',
                    textAlign: 'center',
                  }}
                  data-placeholder="Start"
                >
                  {exp.startDate}
                </span>
                
                <span style={{ color: '#666', fontSize: baseFontSize - 1 }}>-</span>
                
                <span
                  data-field="endDate"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={() => handleFieldBlur(idx, 'endDate')}
                  style={{
                    fontSize: baseFontSize - 1,
                    color: '#666',
                    fontFamily: 'Inter, Arial, sans-serif',
                    cursor: 'text',
                    outline: 'none',
                    border: 'none',
                    background: 'transparent',
                    padding: '2px 4px',
                    minWidth: '60px',
                    textAlign: 'center',
                  }}
                  data-placeholder="End"
                >
                  {exp.endDate}
                </span>
              </div>
            </div>
            
            {/* Responsibilities */}
            <div
              data-field="responsibilities"
              contentEditable
              suppressContentEditableWarning
              onBlur={() => handleFieldBlur(idx, 'responsibilities')}
              style={{
                fontSize: baseFontSize,
                color: '#222',
                lineHeight: 1.6,
                fontFamily: 'Inter, Arial, sans-serif',
                cursor: 'text',
                outline: 'none',
                border: 'none',
                background: 'transparent',
                padding: '0',
                marginTop: '8px',
                minHeight: '20px',
                textAlign: 'justify',
              }}
              data-placeholder="• Describe your responsibilities and achievements..."
            >
              {exp.responsibilities}
            </div>
          </div>
        ))}
      </div>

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

Experience.displayName = 'Temp4Experience';

export default Experience;