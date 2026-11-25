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

const Interests = forwardRef(({ sectionNames, interestsList, sectionStyle, templateId = 'temp3' }, ref) => {
  const { updateInterests, setSelectedSection, setResumeData, selectedSection } = useResumeData();
  const entryRefs = useRef([]);
  const headingRef = useRef(null);
  
  const initialInterests = interestsList && interestsList.length > 0 
    ? interestsList.filter(interest => interest && interest.trim() !== '')
    : [''];
  
  const [interests, setInterests] = useState(initialInterests);
  const [removed, setRemoved] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    const newInterests = interestsList && interestsList.length > 0 
      ? interestsList.filter(interest => interest && interest.trim() !== '')
      : [''];
    setInterests(newInterests.length ? newInterests : ['']);
    setRemoved(false);
    setActiveIndex(-1);
  }, [interestsList]);

  useEffect(() => {
    if (selectedSection !== 'interests') {
      setActiveIndex(-1);
    }
  }, [selectedSection]);

  const persist = useCallback((nextInterests) => {
    const filteredInterests = nextInterests.filter(interest => interest && interest.trim() !== '');
    updateInterests(filteredInterests);
  }, [updateInterests]);

  const handleInterestBlur = (idx) => {
    const el = entryRefs.current[idx];
    if (!el) return;
    const text = el.textContent || '';
    setInterests((prev) => {
      const next = [...prev];
      next[idx] = text;
      persist(next);
      return next;
    });
  };

  const handleInterestClick = (idx, e) => {
    e.stopPropagation();
    setActiveIndex(idx);
    setSelectedSection('interests');
  };

  const handleSectionHeadingClick = (e) => {
    e.stopPropagation();
    setActiveIndex(-1);
    setSelectedSection('interests');
  };

  const handleSectionHeadingBlur = (e) => {
    const newHeading = e.target.textContent || e.target.innerHTML;
  };

  const addEntry = () => {
    if (removed) {
      setRemoved(false);
      const newInterests = ['New Interest'];
      setInterests(newInterests);
      persist(newInterests);
      setActiveIndex(0);
      return;
    }

    const updatedInterests = [...interests];
    updatedInterests.push('New Interest');
    setInterests(updatedInterests);
    persist(updatedInterests);
    setActiveIndex(updatedInterests.length - 1);

    setTimeout(() => {
      const newIndex = updatedInterests.length - 1;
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
      if (activeIndex === -1) {
        return headingRef.current;
      } else if (activeIndex >= 0 && entryRefs.current[activeIndex]) {
        return entryRefs.current[activeIndex];
      }
      return null;
    },
    entryRefs: entryRefs.current,
    getEntryText: (idx) => {
      if (typeof idx !== 'number' || idx < 0 || idx >= interests.length) return '';
      return interests[idx] || '';
    },
    improveWritingEntry: async (idx, data) => {
      if (typeof idx !== 'number' || idx < 0 || idx >= interests.length) return;
      if (!data || typeof data.text !== 'string') return;
      
      const updatedInterests = [...interests];
      updatedInterests[idx] = data.text;
      setInterests(updatedInterests);
      persist(updatedInterests);
    }
  }), [activeIndex, interests, removed]);

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  if ((!interests || interests.length === 0 || (interests.length === 1 && !interests[0])) && selectedSection !== 'interests') {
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
      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '24px',
        width: '100%',
      }}>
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
              marginTop: 8,
              marginBottom: 6,
              lineHeight: 1.2,
              width: '100%',
              textAlign: 'left',
              fontFamily: 'Arial, sans-serif',
            }}
            data-placeholder="INTERESTS"
          >
            {sectionNames?.interests || 'INTERESTS'}
          </span>
        </div>

        <div style={{ 
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}>
          <div style={{
            width: '100%',
            height: 3,
            background: sectionStyle?.secondaryColor || dividerColor,
            borderRadius: 1,
            opacity: 0.9,
          }} />

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '12px',
            alignItems: 'start',
          }}>
            {interests.filter(interest => interest !== null && interest !== undefined).map((interest, idx) => (
              <div
                key={idx}
                ref={el => entryRefs.current[idx] = el}
                contentEditable
                suppressContentEditableWarning
                onBlur={() => handleInterestBlur(idx)}
                onClick={(e) => handleInterestClick(idx, e)}
                style={{
                  fontSize: baseFontSize,
                  color: '#444',
                  lineHeight: 1.4,
                  fontFamily: sectionStyle?.fontFamily || 'Inter, Arial, sans-serif',
                  cursor: 'text',
                  outline: 'none',
                  border: 'none',
                  background: 'transparent',
                  margin: 0,
                  minHeight: '28px',
                  transition: 'all 0.12s ease',
                  borderRadius: activeIndex === idx ? '6px' : 4,
                  backgroundColor: activeIndex === idx ? 'rgba(44, 165, 141, 0.08)' : 'transparent',
                  width: '100%',
                  boxSizing: 'border-box',
                  wordWrap: 'break-word',
                  overflowWrap: 'break-word',
                  textAlign: 'left',
                }}
                data-placeholder="Enter interest..."
              >
                {interest}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        [data-placeholder]:empty:before { 
          content: attr(data-placeholder); 
          color: #888; 
          pointer-events: none; 
        }
      `}</style>
    </section>
  );
});

Interests.displayName = 'Temp3Interests';

export default Interests;