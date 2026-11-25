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

const SocialWorks = forwardRef(({ sectionNames, socialWorks, sectionStyle, templateId = 'temp3' }, ref) => {
  const { updateSocialWorks, setSelectedSection, setResumeData, selectedSection } = useResumeData();
  const entryRefs = useRef([]);
  const headingRef = useRef(null);
  
  const initialWorks = socialWorks && socialWorks.length > 0 
    ? socialWorks.filter(work => work && typeof work === 'string' && work.trim() !== '')
    : [''];
  
  const [works, setWorks] = useState(initialWorks);
  const [removed, setRemoved] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    const newWorks = socialWorks && socialWorks.length > 0 
      ? socialWorks.filter(work => work && typeof work === 'string' && work.trim() !== '')
      : [''];
    setWorks(newWorks.length ? newWorks : ['']);
    setRemoved(false);
    setActiveIndex(-1);
  }, [socialWorks]);

  useEffect(() => {
    if (selectedSection !== 'socialWorks') {
      setActiveIndex(-1);
    }
  }, [selectedSection]);

  const persist = useCallback((nextWorks) => {
    const filteredWorks = nextWorks.filter(work => work && typeof work === 'string' && work.trim() !== '');
    updateSocialWorks(filteredWorks);
  }, [updateSocialWorks]);

  const handleWorkBlur = (idx) => {
    const el = entryRefs.current[idx];
    if (!el) return;
    const text = el.textContent || '';
    setWorks((prev) => {
      const next = [...prev];
      next[idx] = text;
      persist(next);
      return next;
    });
  };

  const handleWorkClick = (idx, e) => {
    e.stopPropagation();
    setActiveIndex(idx);
    setSelectedSection('socialWorks');
  };

  const handleSectionHeadingClick = (e) => {
    e.stopPropagation();
    setActiveIndex(-1);
    setSelectedSection('socialWorks');
  };

  const handleSectionHeadingBlur = (e) => {
    const newHeading = e.target.textContent || e.target.innerHTML;
  };

  const addEntry = () => {
    if (removed) {
      setRemoved(false);
      const newWorks = ['New Social Work'];
      setWorks(newWorks);
      persist(newWorks);
      setActiveIndex(0);
      return;
    }

    const updatedWorks = [...works];
    updatedWorks.push('New Social Work');
    setWorks(updatedWorks);
    persist(updatedWorks);
    setActiveIndex(updatedWorks.length - 1);

    setTimeout(() => {
      const newIndex = updatedWorks.length - 1;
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
        const { socialWorks, ...restData } = resumeData;
        return restData;
      });
      setRemoved(true);
      setSelectedSection(null);
      return;
    }

    if (activeIndex >= 0 && activeIndex < works.length) {
      const updatedWorks = [...works];
      updatedWorks.splice(activeIndex, 1);
      
      if (updatedWorks.length === 0) {
        setResumeData((resumeData) => {
          const { socialWorks, ...restData } = resumeData;
          return restData;
        });
        setRemoved(true);
        return;
      }
      
      setWorks(updatedWorks);
      persist(updatedWorks);
      const newIndex = Math.max(0, Math.min(activeIndex, updatedWorks.length - 1));
      setActiveIndex(newIndex);
    }
  };

  const moveUp = () => {
    if (activeIndex <= 0) return;
    
    const updatedWorks = [...works];
    [updatedWorks[activeIndex], updatedWorks[activeIndex - 1]] = 
    [updatedWorks[activeIndex - 1], updatedWorks[activeIndex]];
    
    setWorks(updatedWorks);
    persist(updatedWorks);
    setActiveIndex(activeIndex - 1);
  };

  const moveDown = () => {
    if (activeIndex >= works.length - 1) return;
    
    const updatedWorks = [...works];
    [updatedWorks[activeIndex], updatedWorks[activeIndex + 1]] = 
    [updatedWorks[activeIndex + 1], updatedWorks[activeIndex]];
    
    setWorks(updatedWorks);
    persist(updatedWorks);
    setActiveIndex(activeIndex + 1);
  };

  useImperativeHandle(ref, () => ({
    addEntry,
    deleteEntry,
    moveUp,
    moveDown,
    activeIndex,
    entriesCount: works.length,
    hasEntries: works.length > 0 && !removed,
    canMoveUp: activeIndex > 0 && activeIndex !== -1,
    canMoveDown: activeIndex < works.length - 1 && activeIndex !== -1,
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
      if (typeof idx !== 'number' || idx < 0 || idx >= works.length) return '';
      return works[idx] || '';
    },
    improveWritingEntry: async (idx, data) => {
      if (typeof idx !== 'number' || idx < 0 || idx >= works.length) return;
      if (!data || typeof data.text !== 'string') return;
      
      const updatedWorks = [...works];
      updatedWorks[idx] = data.text;
      setWorks(updatedWorks);
      persist(updatedWorks);
    }
  }), [activeIndex, works, removed]);

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  if ((!works || works.length === 0 || (works.length === 1 && !works[0])) && selectedSection !== 'socialWorks') {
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
              marginTop: 16,
              marginBottom: 6,
              lineHeight: 1.2,
              width: '100%',
              textAlign: 'left',
              fontFamily: 'Arial, sans-serif',
            }}
            data-placeholder="SOCIAL WORKS"
          >
            {sectionNames?.socialWorks || 'SOCIAL WORKS'}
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

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {works.filter(work => work !== null && work !== undefined).map((work, idx) => (
              <div
                key={idx}
                ref={el => entryRefs.current[idx] = el}
                contentEditable
                suppressContentEditableWarning
                onBlur={() => handleWorkBlur(idx)}
                onClick={(e) => handleWorkClick(idx, e)}
                style={{
                  fontSize: baseFontSize,
                  color: '#444',
                  lineHeight: 1.6,
                  fontFamily: sectionStyle?.fontFamily || 'Inter, Arial, sans-serif',
                  cursor: 'text',
                  outline: 'none',
                  border: activeIndex === idx ? `2px solid ${accentGreen}` : '2px solid transparent',
                  background: 'transparent',
                  margin: 0,
                  minHeight: '28px',
                  padding: '6px 8px',
                  transition: 'all 0.12s ease',
                  borderRadius: 6,
                  backgroundColor: activeIndex === idx ? 'rgba(44, 165, 141, 0.08)' : 'transparent',
                  width: '100%',
                  boxSizing: 'border-box',
                  wordWrap: 'break-word',
                  overflowWrap: 'break-word',
                  textAlign: 'justify',
                }}
                data-placeholder="Describe your social work or community involvement..."
              >
                {work}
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
          font-style: italic;
        }
      `}</style>
    </section>
  );
});

SocialWorks.displayName = 'Temp3SocialWorks';

export default SocialWorks;