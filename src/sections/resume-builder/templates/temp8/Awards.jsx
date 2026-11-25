import React, {
  forwardRef,
  useRef,
  useState,
  useEffect,
  useCallback,
  useImperativeHandle
} from 'react';
import { useResumeData } from '../../context/ResumeContext';

const Awards = forwardRef(({ sectionNames, awards, sectionStyle, templateId = 'temp8' }, ref) => {
  const { updateAwards, setSelectedSection, setResumeData, selectedSection } = useResumeData();
  const entryRefs = useRef([]);
  const headingRef = useRef(null);
  
  const initialAwards = awards && awards.length > 0 
    ? awards.filter(award => award && typeof award === 'string' && award.trim() !== '')
    : [''];
  
  const [awardEntries, setAwardEntries] = useState(initialAwards);
  const [removed, setRemoved] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    const newAwards = awards && awards.length > 0 
      ? awards.filter(award => award && typeof award === 'string' && award.trim() !== '')
      : [''];
    setAwardEntries(newAwards.length ? newAwards : ['']);
    setRemoved(false);
    setActiveIndex(-1);
  }, [awards]);

  useEffect(() => {
    if (selectedSection !== 'awards') {
      setActiveIndex(-1);
    }
  }, [selectedSection]);

  const persist = useCallback((nextAwards) => {
    const filteredAwards = nextAwards.filter(award => award && typeof award === 'string' && award.trim() !== '');
    updateAwards(filteredAwards);
  }, [updateAwards]);

  const handleAwardBlur = (idx) => {
    const el = entryRefs.current[idx];
    if (!el) return;
    const text = el.textContent || '';
    setAwardEntries((prev) => {
      const next = [...prev];
      next[idx] = text;
      persist(next);
      return next;
    });
  };

  const handleAwardClick = (idx, e) => {
    e.stopPropagation();
    setActiveIndex(idx);
    setSelectedSection('awards');
  };

  const handleSectionHeadingClick = (e) => {
    e.stopPropagation();
    setActiveIndex(-1);
    setSelectedSection('awards');
  };

  const handleSectionHeadingBlur = (e) => {
    const newHeading = e.target.textContent || e.target.innerHTML;
  };

  const addEntry = () => {
    if (removed) {
      setRemoved(false);
      const newAwards = ['• New Award'];
      setAwardEntries(newAwards);
      persist(newAwards);
      setActiveIndex(0);
      return;
    }

    const updatedAwards = [...awardEntries];
    updatedAwards.push('• New Award');
    setAwardEntries(updatedAwards);
    persist(updatedAwards);
    setActiveIndex(updatedAwards.length - 1);

    setTimeout(() => {
      const newIndex = updatedAwards.length - 1;
      if (entryRefs.current[newIndex]) {
        entryRefs.current[newIndex].focus();
        const range = document.createRange();
        range.selectNodeContents(entryRefs.current[newIndex]);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
    }, 100);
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

    if (activeIndex >= 0 && activeIndex < awardEntries.length) {
      const updatedAwards = [...awardEntries];
      updatedAwards.splice(activeIndex, 1);
      
      if (updatedAwards.length === 0) {
        setResumeData((resumeData) => {
          const { awards, ...restData } = resumeData;
          return restData;
        });
        setRemoved(true);
        return;
      }
      
      setAwardEntries(updatedAwards);
      persist(updatedAwards);
      const newIndex = Math.max(0, Math.min(activeIndex, updatedAwards.length - 1));
      setActiveIndex(newIndex);
    }
  };

  const moveUp = () => {
    if (activeIndex <= 0) return;
    
    const updatedAwards = [...awardEntries];
    [updatedAwards[activeIndex], updatedAwards[activeIndex - 1]] = 
    [updatedAwards[activeIndex - 1], updatedAwards[activeIndex]];
    
    setAwardEntries(updatedAwards);
    persist(updatedAwards);
    setActiveIndex(activeIndex - 1);
  };

  const moveDown = () => {
    if (activeIndex >= awardEntries.length - 1) return;
    
    const updatedAwards = [...awardEntries];
    [updatedAwards[activeIndex], updatedAwards[activeIndex + 1]] = 
    [updatedAwards[activeIndex + 1], updatedAwards[activeIndex]];
    
    setAwardEntries(updatedAwards);
    persist(updatedAwards);
    setActiveIndex(activeIndex + 1);
  };

  useImperativeHandle(ref, () => ({
    addEntry,
    deleteEntry,
    moveUp,
    moveDown,
    activeIndex,
    entriesCount: awardEntries.length,
    hasEntries: awardEntries.length > 0 && !removed,
    canMoveUp: activeIndex > 0 && activeIndex !== -1,
    canMoveDown: activeIndex < awardEntries.length - 1 && activeIndex !== -1,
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
      if (typeof idx !== 'number' || idx < 0 || idx >= awardEntries.length) return '';
      return awardEntries[idx] || '';
    },
    improveWritingEntry: async (idx, data) => {
      if (typeof idx !== 'number' || idx < 0 || idx >= awardEntries.length) return;
      if (!data || typeof data.text !== 'string') return;
      
      const updatedAwards = [...awardEntries];
      updatedAwards[idx] = data.text;
      setAwardEntries(updatedAwards);
      persist(updatedAwards);
    }
  }), [activeIndex, awardEntries, removed]);

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  if ((!awardEntries || awardEntries.length === 0 || (awardEntries.length === 1 && !awardEntries[0])) && selectedSection !== 'awards') {
    return null;
  }

  const baseFontSize = sectionStyle?.fontSize || 14;

  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        ...sectionStyle,
        backgroundColor: 'transparent',
        marginBottom: 24,
      }}
    >
      {/* Professional heading with underline */}
      <div
        ref={headingRef}
        contentEditable
        suppressContentEditableWarning
        onBlur={handleSectionHeadingBlur}
        onClick={handleSectionHeadingClick}
        style={{
          fontSize: 18,
          fontWeight: 700,
          color: '#333',
          textTransform: 'uppercase',
          letterSpacing: 1,
          marginBottom: 8,
          paddingBottom: 8,
          borderBottom: '2px solid #333',
          cursor: 'text',
          outline: 'none',
          border: 'none',
          background: 'transparent',
          padding: '0 0 8px 0',
          fontFamily: 'Arial, sans-serif',
        }}
        data-placeholder="ADDITIONAL INFORMATION"
      >
        {sectionNames?.awards || 'ADDITIONAL INFORMATION'}
      </div>

      {/* Awards content */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 16 }}>
        {awardEntries.filter(award => award !== null && award !== undefined).map((award, idx) => (
          <div
            key={idx}
            ref={el => entryRefs.current[idx] = el}
            contentEditable
            suppressContentEditableWarning
            onBlur={() => handleAwardBlur(idx)}
            onClick={(e) => handleAwardClick(idx, e)}
            style={{
              fontSize: baseFontSize,
              color: '#444',
              lineHeight: 1.6,
              fontFamily: 'Arial, sans-serif',
              cursor: 'text',
              outline: 'none',
              border: activeIndex === idx ? '2px solid #333' : '2px solid transparent',
              background: 'transparent',
              margin: 0,
              minHeight: '28px',
              padding: '6px 8px',
              transition: 'all 0.12s ease',
              borderRadius: 4,
              backgroundColor: activeIndex === idx ? '#f8f9fa' : 'transparent',
              width: '100%',
              boxSizing: 'border-box',
              wordWrap: 'break-word',
              overflowWrap: 'break-word',
              textAlign: 'justify',
            }}
            data-placeholder="• Add award, certification, or additional information..."
          >
            {award}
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

Awards.displayName = 'Temp8Awards';

export default Awards;