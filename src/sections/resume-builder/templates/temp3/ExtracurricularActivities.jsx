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

const ExtracurricularActivities = forwardRef(({ sectionNames, extracurricularActivities, sectionStyle, templateId = 'temp3' }, ref) => {
  const { updateExtracurricularActivities, setSelectedSection, setResumeData, selectedSection } = useResumeData();
  const entryRefs = useRef([]);
  const headingRef = useRef(null);
  
  const initialActivities = extracurricularActivities && extracurricularActivities.length > 0 
    ? extracurricularActivities.filter(activity => activity && typeof activity === 'string' && activity.trim() !== '')
    : [''];
  
  const [activities, setActivities] = useState(initialActivities);
  const [removed, setRemoved] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    const newActivities = extracurricularActivities && extracurricularActivities.length > 0 
      ? extracurricularActivities.filter(activity => activity && typeof activity === 'string' && activity.trim() !== '')
      : [''];
    setActivities(newActivities.length ? newActivities : ['']);
    setRemoved(false);
    setActiveIndex(-1);
  }, [extracurricularActivities]);

  useEffect(() => {
    if (selectedSection !== 'extracurricularActivities') {
      setActiveIndex(-1);
    }
  }, [selectedSection]);

  const persist = useCallback((nextActivities) => {
    const filteredActivities = nextActivities.filter(activity => activity && typeof activity === 'string' && activity.trim() !== '');
    updateExtracurricularActivities(filteredActivities);
  }, [updateExtracurricularActivities]);

  const handleActivityBlur = (idx) => {
    const el = entryRefs.current[idx];
    if (!el) return;
    const text = el.textContent || '';
    setActivities((prev) => {
      const next = [...prev];
      next[idx] = text;
      persist(next);
      return next;
    });
  };

  const handleActivityClick = (idx, e) => {
    e.stopPropagation();
    setActiveIndex(idx);
    setSelectedSection('extracurricularActivities');
  };

  const handleSectionHeadingClick = (e) => {
    e.stopPropagation();
    setActiveIndex(-1);
    setSelectedSection('extracurricularActivities');
  };

  const handleSectionHeadingBlur = (e) => {
    const newHeading = e.target.textContent || e.target.innerHTML;
  };

  const addEntry = () => {
    if (removed) {
      setRemoved(false);
      const newActivities = ['New Activity'];
      setActivities(newActivities);
      persist(newActivities);
      setActiveIndex(0);
      return;
    }

    const updatedActivities = [...activities];
    updatedActivities.push('New Activity');
    setActivities(updatedActivities);
    persist(updatedActivities);
    setActiveIndex(updatedActivities.length - 1);

    setTimeout(() => {
      const newIndex = updatedActivities.length - 1;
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
        const { extracurricularActivities, ...restData } = resumeData;
        return restData;
      });
      setRemoved(true);
      setSelectedSection(null);
      return;
    }

    if (activeIndex >= 0 && activeIndex < activities.length) {
      const updatedActivities = [...activities];
      updatedActivities.splice(activeIndex, 1);
      
      if (updatedActivities.length === 0) {
        setResumeData((resumeData) => {
          const { extracurricularActivities, ...restData } = resumeData;
          return restData;
        });
        setRemoved(true);
        return;
      }
      
      setActivities(updatedActivities);
      persist(updatedActivities);
      const newIndex = Math.max(0, Math.min(activeIndex, updatedActivities.length - 1));
      setActiveIndex(newIndex);
    }
  };

  const moveUp = () => {
    if (activeIndex <= 0) return;
    
    const updatedActivities = [...activities];
    [updatedActivities[activeIndex], updatedActivities[activeIndex - 1]] = 
    [updatedActivities[activeIndex - 1], updatedActivities[activeIndex]];
    
    setActivities(updatedActivities);
    persist(updatedActivities);
    setActiveIndex(activeIndex - 1);
  };

  const moveDown = () => {
    if (activeIndex >= activities.length - 1) return;
    
    const updatedActivities = [...activities];
    [updatedActivities[activeIndex], updatedActivities[activeIndex + 1]] = 
    [updatedActivities[activeIndex + 1], updatedActivities[activeIndex]];
    
    setActivities(updatedActivities);
    persist(updatedActivities);
    setActiveIndex(activeIndex + 1);
  };

  useImperativeHandle(ref, () => ({
    addEntry,
    deleteEntry,
    moveUp,
    moveDown,
    activeIndex,
    entriesCount: activities.length,
    hasEntries: activities.length > 0 && !removed,
    canMoveUp: activeIndex > 0 && activeIndex !== -1,
    canMoveDown: activeIndex < activities.length - 1 && activeIndex !== -1,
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
      if (typeof idx !== 'number' || idx < 0 || idx >= activities.length) return '';
      return activities[idx] || '';
    },
    improveWritingEntry: async (idx, data) => {
      if (typeof idx !== 'number' || idx < 0 || idx >= activities.length) return;
      if (!data || typeof data.text !== 'string') return;
      
      const updatedActivities = [...activities];
      updatedActivities[idx] = data.text;
      setActivities(updatedActivities);
      persist(updatedActivities);
    }
  }), [activeIndex, activities, removed]);

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  if ((!activities || activities.length === 0 || (activities.length === 1 && !activities[0])) && selectedSection !== 'extracurricularActivities') {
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
            data-placeholder="EXTRACURRICULAR ACTIVITIES"
          >
            {sectionNames?.extracurricularActivities || 'EXTRACURRICULAR ACTIVITIES'}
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
            {activities.filter(activity => activity !== null && activity !== undefined).map((activity, idx) => (
              <div
                key={idx}
                ref={el => entryRefs.current[idx] = el}
                contentEditable
                suppressContentEditableWarning
                onBlur={() => handleActivityBlur(idx)}
                onClick={(e) => handleActivityClick(idx, e)}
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
                data-placeholder="Describe your extracurricular activity..."
              >
                {activity}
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

ExtracurricularActivities.displayName = 'Temp3ExtracurricularActivities';

export default ExtracurricularActivities;