import React, {
  forwardRef,
  useRef,
  useState,
  useEffect,
  useCallback,
  useImperativeHandle
} from 'react';
import { useResumeData } from '../../context/ResumeContext';

const ExtracurricularActivities = forwardRef(({ sectionNames, extracurricularActivitiesList, sectionStyle, templateId = 'temp4' }, ref) => {
  const { updateExtracurricularActivities, setSelectedSection, setResumeData, selectedSection } = useResumeData();
  const entryRefs = useRef([]);
  
  const initialActivities = extracurricularActivitiesList && extracurricularActivitiesList.length > 0 
    ? extracurricularActivitiesList.filter(activity => 
        activity && (activity.title || activity.organization || activity.startDate || activity.endDate || activity.description)
      )
    : [{ title: '', organization: '', startDate: '', endDate: '', description: '' }];
  
  const [activities, setActivities] = useState(initialActivities);
  const [removed, setRemoved] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const mainBlue = '#23408e';
  const baseFontSize = sectionStyle?.fontSize || 14;

  useEffect(() => {
    const newActivities = extracurricularActivitiesList && extracurricularActivitiesList.length > 0 
      ? extracurricularActivitiesList.filter(activity => 
          activity && (activity.title || activity.organization || activity.startDate || activity.endDate || activity.description)
        )
      : [{ title: '', organization: '', startDate: '', endDate: '', description: '' }];
    setActivities(newActivities.length ? newActivities : [{ title: '', organization: '', startDate: '', endDate: '', description: '' }]);
    setRemoved(false);
    setActiveIndex(-1);
  }, [extracurricularActivitiesList]);

  const persist = useCallback((nextActivities) => {
    const filteredActivities = nextActivities.filter(activity => 
      activity && (activity.title || activity.organization || activity.startDate || activity.endDate || activity.description)
    );
    updateExtracurricularActivities(filteredActivities);
  }, [updateExtracurricularActivities]);

  const handleFieldBlur = (idx, fieldName) => {
    const el = entryRefs.current[idx]?.querySelector(`[data-field="${fieldName}"]`);
    if (!el) return;
    const text = el.textContent || '';
    setActivities((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], [fieldName]: text };
      persist(next);
      return next;
    });
  };

  const handleEntryClick = (idx, e) => {
    e.stopPropagation();
    setActiveIndex(idx);
    setSelectedSection('extracurricularActivities');
  };

  const addEntry = () => {
    if (removed) {
      setRemoved(false);
      const newActivities = [{ title: 'Activity Title', organization: 'Organization Name', startDate: 'Start Date', endDate: 'End Date', description: '' }];
      setActivities(newActivities);
      persist(newActivities);
      setActiveIndex(0);
      return;
    }

    const updatedActivities = [...activities];
    updatedActivities.push({ title: 'Activity Title', organization: 'Organization Name', startDate: 'Start Date', endDate: 'End Date', description: '' });
    setActivities(updatedActivities);
    persist(updatedActivities);
    setActiveIndex(updatedActivities.length - 1);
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
      if (activeIndex >= 0 && entryRefs.current[activeIndex]) {
        return entryRefs.current[activeIndex];
      }
      return null;
    },
    entryRefs: entryRefs.current
  }), [activeIndex, activities, removed]);

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  if ((!activities || activities.length === 0) && selectedSection !== 'extracurricularActivities') {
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
        {sectionNames?.extracurricularActivities || 'EXTRACURRICULAR ACTIVITIES'}
      </div>

      {/* Activities entries */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 8 }}>
        {activities.filter(activity => activity !== null && activity !== undefined).map((activity, idx) => (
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
            {/* Activity Title and Organization */}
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
                  data-placeholder="Activity Title"
                >
                  {activity.title}
                </span>
                
                <span style={{ color: '#666', fontSize: baseFontSize }}>at</span>
                
                <span
                  data-field="organization"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={() => handleFieldBlur(idx, 'organization')}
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
                  data-placeholder="Organization Name"
                >
                  {activity.organization}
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
                  {activity.startDate}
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
                  {activity.endDate}
                </span>
              </div>
            </div>
            
            {/* Description */}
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
              data-placeholder="• Describe your role, responsibilities, and achievements..."
            >
              {activity.description}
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

ExtracurricularActivities.displayName = 'Temp4ExtracurricularActivities';

export default ExtracurricularActivities;