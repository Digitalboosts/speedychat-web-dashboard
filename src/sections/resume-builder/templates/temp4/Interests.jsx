import React, {
  forwardRef,
  useRef,
  useState,
  useEffect,
  useCallback,
  useImperativeHandle
} from 'react';
import { useResumeData } from '../../context/ResumeContext';

const Interests = forwardRef(({ sectionNames, interestsList, sectionStyle, templateId = 'temp4' }, ref) => {
  const { updateInterests, setSelectedSection, setResumeData, selectedSection } = useResumeData();
  const entryRefs = useRef([]);
  
  const initialInterests = interestsList && interestsList.length > 0 
    ? interestsList.filter(interest => 
        interest && (interest.name || interest.description)
      )
    : [{ name: '', description: '' }];
  
  const [interests, setInterests] = useState(initialInterests);
  const [removed, setRemoved] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const mainBlue = '#23408e';
  const baseFontSize = sectionStyle?.fontSize || 14;

  useEffect(() => {
    const newInterests = interestsList && interestsList.length > 0 
      ? interestsList.filter(interest => 
          interest && (interest.name || interest.description)
        )
      : [{ name: '', description: '' }];
    setInterests(newInterests.length ? newInterests : [{ name: '', description: '' }]);
    setRemoved(false);
    setActiveIndex(-1);
  }, [interestsList]);

  const persist = useCallback((nextInterests) => {
    const filteredInterests = nextInterests.filter(interest => 
      interest && (interest.name || interest.description)
    );
    updateInterests(filteredInterests);
  }, [updateInterests]);

  const handleFieldBlur = (idx, fieldName) => {
    const el = entryRefs.current[idx]?.querySelector(`[data-field="${fieldName}"]`);
    if (!el) return;
    const text = el.textContent || '';
    setInterests((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], [fieldName]: text };
      persist(next);
      return next;
    });
  };

  const handleEntryClick = (idx, e) => {
    e.stopPropagation();
    setActiveIndex(idx);
    setSelectedSection('interests');
  };

  const addEntry = () => {
    if (removed) {
      setRemoved(false);
      const newInterests = [{ name: 'Interest Name', description: '' }];
      setInterests(newInterests);
      persist(newInterests);
      setActiveIndex(0);
      return;
    }

    const updatedInterests = [...interests];
    updatedInterests.push({ name: 'Interest Name', description: '' });
    setInterests(updatedInterests);
    persist(updatedInterests);
    setActiveIndex(updatedInterests.length - 1);
  };

  const deleteEntry = () => {
    if (activeIndex === -1) {
      setResumeData((resumeData) => {
        const { interests, ...restData } = resumeData;
        return restData;
      });
      setRemoved(true);
      setSelectedSection(null);
      return;
    }

    if (activeIndex >= 0 && activeIndex < interests.length) {
      const updatedInterests = [...interests];
      updatedInterests.splice(activeIndex, 1);
      
      if (updatedInterests.length === 0) {
        setResumeData((resumeData) => {
          const { interests, ...restData } = resumeData;
          return restData;
        });
        setRemoved(true);
        return;
      }
      
      setInterests(updatedInterests);
      persist(updatedInterests);
      const newIndex = Math.max(0, Math.min(activeIndex, updatedInterests.length - 1));
      setActiveIndex(newIndex);
    }
  };

  const moveUp = () => {
    if (activeIndex <= 0) return;
    
    const updatedInterests = [...interests];
    [updatedInterests[activeIndex], updatedInterests[activeIndex - 1]] = 
    [updatedInterests[activeIndex - 1], updatedInterests[activeIndex]];
    
    setInterests(updatedInterests);
    persist(updatedInterests);
    setActiveIndex(activeIndex - 1);
  };

  const moveDown = () => {
    if (activeIndex >= interests.length - 1) return;
    
    const updatedInterests = [...interests];
    [updatedInterests[activeIndex], updatedInterests[activeIndex + 1]] = 
    [updatedInterests[activeIndex + 1], updatedInterests[activeIndex]];
    
    setInterests(updatedInterests);
    persist(updatedInterests);
    setActiveIndex(activeIndex + 1);
  };

  useImperativeHandle(ref, () => ({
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
      return null;
    },
    entryRefs: entryRefs.current
  }), [activeIndex, interests, removed]);

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  if ((!interests || interests.length === 0) && selectedSection !== 'interests') {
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
        {sectionNames?.interests || 'INTERESTS'}
      </div>

      {/* Interests entries */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 8 }}>
        {interests.filter(interest => interest !== null && interest !== undefined).map((interest, idx) => (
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
              padding: '8px 12px',
              transition: 'all 0.12s ease',
              borderRadius: 4,
              backgroundColor: activeIndex === idx ? '#f7fafc' : 'transparent',
              width: '100%',
              boxSizing: 'border-box',
            }}
          >
            {/* Interest Name */}
            <div style={{ marginBottom: interest.description ? '6px' : '0' }}>
              <span
                data-field="name"
                contentEditable
                suppressContentEditableWarning
                onBlur={() => handleFieldBlur(idx, 'name')}
                style={{
                  fontSize: baseFontSize,
                  fontWeight: 600,
                  color: '#222',
                  fontFamily: 'Inter, Arial, sans-serif',
                  cursor: 'text',
                  outline: 'none',
                  border: 'none',
                  background: 'transparent',
                  padding: '2px 4px',
                  minWidth: '120px',
                  display: 'inline-block',
                }}
                data-placeholder="Interest Name"
              >
                {interest.name}
              </span>
            </div>
            
            {/* Description (optional) */}
            {interest.description && (
              <div
                data-field="description"
                contentEditable
                suppressContentEditableWarning
                onBlur={() => handleFieldBlur(idx, 'description')}
                style={{
                  fontSize: baseFontSize - 1,
                  color: '#666',
                  lineHeight: 1.5,
                  fontFamily: 'Inter, Arial, sans-serif',
                  cursor: 'text',
                  outline: 'none',
                  border: 'none',
                  background: 'transparent',
                  padding: '2px 4px',
                  minHeight: '18px',
                  fontStyle: 'italic',
                }}
                data-placeholder="Brief description (optional)"
              >
                {interest.description}
              </div>
            )}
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

Interests.displayName = 'Temp4Interests';

export default Interests;