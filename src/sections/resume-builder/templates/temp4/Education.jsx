import React, {
  forwardRef,
  useRef,
  useState,
  useEffect,
  useCallback,
  useImperativeHandle
} from 'react';
import { useResumeData } from '../../context/ResumeContext';

const Education = forwardRef(({ sectionNames, educationList, sectionStyle, templateId = 'temp4' }, ref) => {
  const { updateEducation, setSelectedSection, setResumeData, selectedSection } = useResumeData();
  const entryRefs = useRef([]);
  
  const initialEducations = educationList && educationList.length > 0 
    ? educationList.filter(edu => 
        edu && (edu.degree || edu.major || edu.institution || edu.location || edu.graduationDate || edu.additionalDetails)
      )
    : [{ degree: '', major: '', institution: '', location: '', graduationDate: '', additionalDetails: '' }];
  
  const [educations, setEducations] = useState(initialEducations);
  const [removed, setRemoved] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const mainBlue = '#23408e';
  const baseFontSize = sectionStyle?.fontSize || 14;

  useEffect(() => {
    const newEducations = educationList && educationList.length > 0 
      ? educationList.filter(edu => 
          edu && (edu.degree || edu.major || edu.institution || edu.location || edu.graduationDate || edu.additionalDetails)
        )
      : [{ degree: '', major: '', institution: '', location: '', graduationDate: '', additionalDetails: '' }];
    setEducations(newEducations.length ? newEducations : [{ degree: '', major: '', institution: '', location: '', graduationDate: '', additionalDetails: '' }]);
    setRemoved(false);
    setActiveIndex(-1);
  }, [educationList]);

  const persist = useCallback((nextEducations) => {
    const filteredEducations = nextEducations.filter(edu => 
      edu && (edu.degree || edu.major || edu.institution || edu.location || edu.graduationDate || edu.additionalDetails)
    );
    updateEducation(filteredEducations);
  }, [updateEducation]);

  const handleFieldBlur = (idx, fieldName) => {
    const el = entryRefs.current[idx]?.querySelector(`[data-field="${fieldName}"]`);
    if (!el) return;
    const text = el.textContent || '';
    setEducations((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], [fieldName]: text };
      persist(next);
      return next;
    });
  };

  const handleEntryClick = (idx, e) => {
    e.stopPropagation();
    setActiveIndex(idx);
    setSelectedSection('education');
  };

  const addEntry = () => {
    if (removed) {
      setRemoved(false);
      const newEducations = [{ degree: 'Degree Title', major: '', institution: 'Institution Name', location: '', graduationDate: 'Graduation Date', additionalDetails: '' }];
      setEducations(newEducations);
      persist(newEducations);
      setActiveIndex(0);
      return;
    }

    const updatedEducations = [...educations];
    updatedEducations.push({ degree: 'Degree Title', major: '', institution: 'Institution Name', location: '', graduationDate: 'Graduation Date', additionalDetails: '' });
    setEducations(updatedEducations);
    persist(updatedEducations);
    setActiveIndex(updatedEducations.length - 1);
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
      if (activeIndex >= 0 && entryRefs.current[activeIndex]) {
        return entryRefs.current[activeIndex];
      }
      return null;
    },
    entryRefs: entryRefs.current
  }), [activeIndex, educations, removed]);

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  if ((!educations || educations.length === 0) && selectedSection !== 'education') {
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
        {sectionNames?.education || 'EDUCATION'}
      </div>

      {/* Education entries */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 8 }}>
        {educations.filter(edu => edu !== null && edu !== undefined).map((edu, idx) => (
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
              padding: '12px',
              transition: 'all 0.12s ease',
              borderRadius: 4,
              backgroundColor: activeIndex === idx ? '#f7fafc' : 'transparent',
              width: '100%',
              boxSizing: 'border-box',
            }}
          >
            {/* Degree and Institution */}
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
                  data-field="degree"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={() => handleFieldBlur(idx, 'degree')}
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
                  data-placeholder="Degree Title"
                >
                  {edu.degree}
                </span>
                
                <span style={{ color: '#666', fontSize: baseFontSize }}>at</span>
                
                <span
                  data-field="institution"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={() => handleFieldBlur(idx, 'institution')}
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
                  data-placeholder="Institution Name"
                >
                  {edu.institution}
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
                  {edu.startDate}
                </span>
                
                <span style={{ color: '#666', fontSize: baseFontSize - 1 }}>-</span>
                
                <span
                  data-field="graduationDate"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={() => handleFieldBlur(idx, 'graduationDate')}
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
                  data-placeholder="Graduation Date"
                >
                  {edu.graduationDate}
                </span>
              </div>
            </div>
            
            {/* Additional Details */}
            <div
              data-field="additionalDetails"
              contentEditable
              suppressContentEditableWarning
              onBlur={() => handleFieldBlur(idx, 'additionalDetails')}
              style={{
                fontSize: baseFontSize,
                color: '#222',
                lineHeight: 1.6,
                fontFamily: 'Inter, Arial, sans-serif',
                cursor: 'text',
                outline: 'none',
                border: 'none',
                background: 'transparent',
                padding: '4px',
                marginTop: '8px',
                minHeight: '20px',
                textAlign: 'justify',
              }}
              data-placeholder="• Describe relevant coursework, achievements, or activities..."
            >
              {edu.additionalDetails}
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

Education.displayName = 'Temp4Education';

export default Education;