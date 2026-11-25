import React, {
  forwardRef,
  useRef,
  useState,
  useEffect,
  useCallback,
  useImperativeHandle
} from 'react';
import { useResumeData } from '../../context/ResumeContext';

const Awards = forwardRef(({ sectionNames, awardsList, sectionStyle, templateId = 'temp4' }, ref) => {
  const { updateAwards, setSelectedSection, setResumeData, selectedSection } = useResumeData();
  const entryRefs = useRef([]);
  
  const initialAwards = awardsList && awardsList.length > 0 
    ? awardsList.filter(award => 
        award && (award.title || award.issuer || award.date || award.description)
      )
    : [{ title: '', issuer: '', date: '', description: '' }];
  
  const [awards, setAwards] = useState(initialAwards);
  const [removed, setRemoved] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const mainBlue = '#23408e';
  const baseFontSize = sectionStyle?.fontSize || 14;

  useEffect(() => {
    const newAwards = awardsList && awardsList.length > 0 
      ? awardsList.filter(award => 
          award && (award.title || award.issuer || award.date || award.description)
        )
      : [{ title: '', issuer: '', date: '', description: '' }];
    setAwards(newAwards.length ? newAwards : [{ title: '', issuer: '', date: '', description: '' }]);
    setRemoved(false);
    setActiveIndex(-1);
  }, [awardsList]);

  const persist = useCallback((nextAwards) => {
    const filteredAwards = nextAwards.filter(award => 
      award && (award.title || award.issuer || award.date || award.description)
    );
    updateAwards(filteredAwards);
  }, [updateAwards]);

  const handleFieldBlur = (idx, fieldName) => {
    const el = entryRefs.current[idx]?.querySelector(`[data-field="${fieldName}"]`);
    if (!el) return;
    const text = el.textContent || '';
    setAwards((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], [fieldName]: text };
      persist(next);
      return next;
    });
  };

  const handleEntryClick = (idx, e) => {
    e.stopPropagation();
    setActiveIndex(idx);
    setSelectedSection('awards');
  };

  const addEntry = () => {
    if (removed) {
      setRemoved(false);
      const newAwards = [{ title: 'Award Title', issuer: 'Issuing Organization', date: 'Date', description: '' }];
      setAwards(newAwards);
      persist(newAwards);
      setActiveIndex(0);
      return;
    }

    const updatedAwards = [...awards];
    updatedAwards.push({ title: 'Award Title', issuer: 'Issuing Organization', date: 'Date', description: '' });
    setAwards(updatedAwards);
    persist(updatedAwards);
    setActiveIndex(updatedAwards.length - 1);
  };

  const deleteEntry = () => {
    if (activeIndex === -1) {
      setResumeData((resumeData) => {
        const { awards, ...restData } = resumeData;
        return restData;
      });
      setRemoved(true);
      setSelectedSection(null);
      return;
    }

    if (activeIndex >= 0 && activeIndex < awards.length) {
      const updatedAwards = [...awards];
      updatedAwards.splice(activeIndex, 1);
      
      if (updatedAwards.length === 0) {
        setResumeData((resumeData) => {
          const { awards, ...restData } = resumeData;
          return restData;
        });
        setRemoved(true);
        return;
      }
      
      setAwards(updatedAwards);
      persist(updatedAwards);
      const newIndex = Math.max(0, Math.min(activeIndex, updatedAwards.length - 1));
      setActiveIndex(newIndex);
    }
  };

  const moveUp = () => {
    if (activeIndex <= 0) return;
    
    const updatedAwards = [...awards];
    [updatedAwards[activeIndex], updatedAwards[activeIndex - 1]] = 
    [updatedAwards[activeIndex - 1], updatedAwards[activeIndex]];
    
    setAwards(updatedAwards);
    persist(updatedAwards);
    setActiveIndex(activeIndex - 1);
  };

  const moveDown = () => {
    if (activeIndex >= awards.length - 1) return;
    
    const updatedAwards = [...awards];
    [updatedAwards[activeIndex], updatedAwards[activeIndex + 1]] = 
    [updatedAwards[activeIndex + 1], updatedAwards[activeIndex]];
    
    setAwards(updatedAwards);
    persist(updatedAwards);
    setActiveIndex(activeIndex + 1);
  };

  useImperativeHandle(ref, () => ({
    addEntry,
    deleteEntry,
    moveUp,
    moveDown,
    activeIndex,
    entriesCount: awards.length,
    hasEntries: awards.length > 0 && !removed,
    canMoveUp: activeIndex > 0 && activeIndex !== -1,
    canMoveDown: activeIndex < awards.length - 1 && activeIndex !== -1,
    getToolbarAnchor: () => {
      if (activeIndex >= 0 && entryRefs.current[activeIndex]) {
        return entryRefs.current[activeIndex];
      }
      return null;
    },
    entryRefs: entryRefs.current
  }), [activeIndex, awards, removed]);

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  if ((!awards || awards.length === 0) && selectedSection !== 'awards') {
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
        {sectionNames?.awards || 'AWARDS'}
      </div>

      {/* Awards entries */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 8 }}>
        {awards.filter(award => award !== null && award !== undefined).map((award, idx) => (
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
            {/* Award Title and Date */}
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
                  data-field="title"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={() => handleFieldBlur(idx, 'title')}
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
                  data-placeholder="Award Title"
                >
                  {award.title}
                </span>
                
                <span style={{ color: '#666', fontSize: baseFontSize }}>from</span>
                
                <span
                  data-field="issuer"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={() => handleFieldBlur(idx, 'issuer')}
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
                  data-placeholder="Issuing Organization"
                >
                  {award.issuer}
                </span>
              </div>
              
              {/* Date */}
              <span
                data-field="date"
                contentEditable
                suppressContentEditableWarning
                onBlur={() => handleFieldBlur(idx, 'date')}
                style={{
                  fontSize: baseFontSize - 1,
                  color: '#666',
                  fontFamily: 'Inter, Arial, sans-serif',
                  cursor: 'text',
                  outline: 'none',
                  border: 'none',
                  background: 'transparent',
                  padding: '2px 4px',
                  minWidth: '80px',
                  textAlign: 'center',
                  flexShrink: 0,
                }}
                data-placeholder="Date"
              >
                {award.date}
              </span>
            </div>
            
            {/* Description */}
            {award.description && (
              <div
                data-field="description"
                contentEditable
                suppressContentEditableWarning
                onBlur={() => handleFieldBlur(idx, 'description')}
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
                data-placeholder="• Description of the award and its significance..."
              >
                {award.description}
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

Awards.displayName = 'Temp4Awards';

export default Awards;