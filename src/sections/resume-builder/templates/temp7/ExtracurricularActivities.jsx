import React, { useState, useEffect, useCallback, forwardRef, useImperativeHandle, useRef } from 'react';
import { Box } from '@mui/material';
import { useResumeData } from '../../context/ResumeContext';
import SectionWrapper from '../../components/SectionWrapper';

const ExtracurricularActivities = forwardRef(({ extracurricularActivities: activitiesData, sectionNames, sectionStyle, templateId = 'temp7', originalData }, ref) => {
  const {
    updateExtracurricularActivities,
    updateField,
    resumeData,
    setSelectedSection,
    setResumeData,
    selectedSection,
  } = useResumeData();

  // Get section settings from context
  const sectionSettings = resumeData?.extracurricularActivitiesSectionSettings || {
    showActivity: true,
    showOrganization: true,
    showPosition: true,
    showStartDate: true,
    showEndDate: true,
    showDescription: true,
  };

  const [activities, setActivities] = useState(activitiesData || []);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [removed, setRemoved] = useState(false);
  const [isLocalUpdate, setIsLocalUpdate] = useState(false);
  const headingRef = useRef(null);
  const entryRefs = useRef([]);

  // Sync state when activitiesData prop changes - but only when necessary
  useEffect(() => {
    // Don't sync if we're in the middle of a local update
    if (isLocalUpdate) {
      setIsLocalUpdate(false);
      return;
    }

    // Only sync if the activitiesData prop exists and is meaningfully different
    if (activitiesData) {
      // If local state is empty but prop has data, sync
      if (activities.length === 0 && activitiesData.length > 0) {
        setActivities(activitiesData);
        setRemoved(false);
        setActiveIndex(-1);
      }
      // Or if the arrays are meaningfully different
      else if (activitiesData.length !== activities.length ||
               !activitiesData.every((act, idx) => act === activities[idx])) {
        setActivities(activitiesData);
      }
    }
  }, [activitiesData, isLocalUpdate]);

  // Clear activeIndex when section is deselected
  useEffect(() => {
    if (selectedSection !== 'extracurricularActivities') {
      setActiveIndex(-1);
    }
  }, [selectedSection]);

  const persist = (nextActivities) => {
    setIsLocalUpdate(true);
    updateExtracurricularActivities(nextActivities);
  };

  const handleSectionHeadingBlur = (e) => {
    const newHeading = e.target.textContent || e.target.innerHTML;
    const currentSectionNames = resumeData?.sectionName || {};
    const updatedSectionNames = {
      ...currentSectionNames,
      extracurricularActivities: newHeading,
    };
    updateField('sectionName', updatedSectionNames);
  };

  const handleSectionHeadingClick = (e) => {
    e.stopPropagation();
    setActiveIndex(-1);
    setSelectedSection('extracurricularActivities');
  };

  const handleEntryClick = (index, e) => {
    e.stopPropagation();
    setActiveIndex(index);
    setSelectedSection('extracurricularActivities');
  };

  const handleFieldBlur = (index, field, e) => {
    const newValue = e.target.textContent || e.target.innerText || '';
    const updatedActivities = [...activities];
    updatedActivities[index] = {
      ...updatedActivities[index],
      [field]: newValue,
    };
    setActivities(updatedActivities);
    persist(updatedActivities);
  };

  // Toolbar functions for SectionWrapper compatibility
  const addEntry = () => {
    if (removed) {
      setRemoved(false);
      const newActivities = [
        {
          activity: '',
          organization: '',
          position: '',
          startDate: '',
          endDate: '',
          description: '',
        },
      ];
      setActivities(newActivities);
      persist(newActivities);
      setActiveIndex(0);
      return;
    }

    const newActivity = {
      activity: '',
      organization: '',
      position: '',
      startDate: '',
      endDate: '',
      description: '',
    };
    const updatedActivities = [...activities, newActivity];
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

    if (!activities.length) return;
    const updatedActivities = activities.filter((_, i) => i !== activeIndex);
    setActivities(updatedActivities);
    persist(updatedActivities);
    setActiveIndex(Math.max(0, activeIndex - (activeIndex === activities.length - 1 ? 1 : 0)));
  };

  const moveUp = () => {
    if (activeIndex <= 0) return;
    const newIndex = activeIndex - 1;
    const updatedActivities = [...activities];
    [updatedActivities[activeIndex - 1], updatedActivities[activeIndex]] = [
      updatedActivities[activeIndex],
      updatedActivities[activeIndex - 1],
    ];
    setActivities(updatedActivities);
    persist(updatedActivities);
    setActiveIndex(newIndex);
  };

  const moveDown = () => {
    if (activeIndex >= activities.length - 1) return;
    const newIndex = activeIndex + 1;
    const updatedActivities = [...activities];
    [updatedActivities[activeIndex + 1], updatedActivities[activeIndex]] = [
      updatedActivities[activeIndex],
      updatedActivities[activeIndex + 1],
    ];
    setActivities(updatedActivities);
    persist(updatedActivities);
    setActiveIndex(newIndex);
  };

  useImperativeHandle(
    ref,
    () => ({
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
        if (activeIndex === -1) return headingRef.current;
        return entryRefs.current[activeIndex] || null;
      },
      entryRefs: entryRefs.current,
      getEntryText: (idx) => {
        if (typeof idx !== 'number' || idx < 0 || idx >= activities.length) return '';
        const node = entryRefs.current[idx];
        if (!node) return '';
        return node.textContent || '';
      },
      improveWritingEntry: async (idx, data) => {
        if (typeof idx !== 'number' || idx < 0 || idx >= activities.length) return;
        if (!data || typeof data.text !== 'string') return;
        const updated = [...activities];
        updated[idx] = { ...updated[idx], description: data.text };
        setActivities(updated);
        persist(updated);
      },
    }),
    [activeIndex, activities, removed]
  );

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  if ((!activities || activities.length === 0) && selectedSection !== 'extracurricularActivities') {
    return null;
  }

  // Calculate effective settings - show all fields if any entry is completely empty
  const allFieldsEmpty = activities.some(act =>
    !act.activity?.trim() &&
    !act.organization?.trim() &&
    !act.position?.trim() &&
    !act.startDate?.trim() &&
    !act.endDate?.trim() &&
    !act.description?.trim()
  );
  
  const effectiveSectionSettings = allFieldsEmpty
    ? {
        showActivity: true,
        showOrganization: true,
        showPosition: true,
        showStartDate: true,
        showEndDate: true,
        showDescription: true,
      }
    : sectionSettings;

  return (
    <SectionWrapper
      key={`extracurricularActivities-${JSON.stringify(sectionSettings)}`}
      sectionKey="extracurricularActivities"
      toolbar={{
        add: addEntry,
        delete: deleteEntry,
        moveUp: moveUp,
        moveDown: moveDown,
        settingsOptions: [
          { key: 'showActivity', label: 'Activity' },
          { key: 'showOrganization', label: 'Organization' },
          { key: 'showPosition', label: 'Position' },
          { key: 'showStartDate', label: 'Start Date' },
          { key: 'showEndDate', label: 'End Date' },
          { key: 'showDescription', label: 'Description' },
        ],
        onSettingsChange: (nextSettings) => {
          updateField('extracurricularActivitiesSectionSettings', nextSettings);
        },
        initialSettingsValues: {
          showActivity: sectionSettings.showActivity !== false,
          showOrganization: sectionSettings.showOrganization !== false,
          showPosition: sectionSettings.showPosition !== false,
          showStartDate: sectionSettings.showStartDate !== false,
          showEndDate: sectionSettings.showEndDate !== false,
          showDescription: sectionSettings.showDescription !== false,
        },
      }}
      childRef={ref}
    >
      <section
        data-section="extracurricularActivities"
        style={{
          position: 'relative',
          width: '100%',
          backgroundColor: 'transparent',
          marginBottom: 30
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            marginBottom: 12,
            marginTop: 0,
            width: '100%'
          }}
        >
          <h3
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: '#2B8A8A',
              textTransform: 'none',
              margin: 0,
              padding: 0,
            }}
          >
            <span
              ref={headingRef}
              contentEditable
              suppressContentEditableWarning
              onClick={handleSectionHeadingClick}
              onBlur={handleSectionHeadingBlur}
              data-placeholder="EXTRACURRICULAR ACTIVITIES"
              style={{ outline: 'none', display: 'inline-block' }}
            >
              {sectionNames?.extracurricularActivities || 'EXTRACURRICULAR ACTIVITIES'}
            </span>
          </h3>
          <div style={{ flex: 1, height: 2, backgroundColor: '#2B8A8A', opacity: 0.95 }} />
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 5 }}>
          {activities.map((activity, index) => (
            <div
              key={index}
              ref={el => entryRefs.current[index] = el}
              onClick={(e) => handleEntryClick(index, e)}
              style={{
                cursor: 'pointer',
                outline: 'none',
                border: activeIndex === index ? '2px solid #2B8A8A' : '2px solid transparent',
                background: activeIndex === index ? 'rgba(43, 138, 138, 0.05)' : 'transparent',
                margin: 0,
                transition: 'all 0.12s ease',
                borderRadius: 4,
                width: '100%',
                boxSizing: 'border-box',
                padding: 8,
              }}
            >
              {/* Activity Name and Organization Row */}
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 4, gap: 8 }}>
                {effectiveSectionSettings.showActivity !== false && (
                  <div
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleFieldBlur(index, 'activity', e)}
                    style={{
                      fontFamily: 'Arial, sans-serif',
                      fontSize: 14,
                      color: '#333',
                      fontWeight: 'bold',
                      minHeight: 20,
                      outline: 'none',
                      cursor: 'text',
                      padding: '2px 4px',
                      border: 'none',
                      background: 'transparent',
                    }}
                    data-placeholder="Activity Name"
                  >
                    {activity.activity}
                  </div>
                )}
                
                {effectiveSectionSettings.showActivity !== false && effectiveSectionSettings.showOrganization !== false && (
                  <span style={{ color: '#333', fontSize: 14 }}>•</span>
                )}
                
                {effectiveSectionSettings.showOrganization !== false && (
                  <div
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleFieldBlur(index, 'organization', e)}
                    style={{
                      fontFamily: 'Arial, sans-serif',
                      fontSize: 14,
                      color: '#333',
                      minHeight: 20,
                      outline: 'none',
                      cursor: 'text',
                      flex: 1,
                      padding: '2px 4px',
                      border: 'none',
                      background: 'transparent',
                    }}
                    data-placeholder="Organization"
                  >
                    {activity.organization}
                  </div>
                )}
              </div>

              {/* Position and Date Range Row */}
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8, gap: 8 }}>
                {effectiveSectionSettings.showPosition !== false && (
                  <div
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleFieldBlur(index, 'position', e)}
                    style={{
                      fontFamily: 'Arial, sans-serif',
                      fontSize: 13,
                      color: '#666',
                      minHeight: 18,
                      outline: 'none',
                      cursor: 'text',
                      flex: 1,
                      padding: '2px 4px',
                      border: 'none',
                      background: 'transparent',
                    }}
                    data-placeholder="Position"
                  >
                    {activity.position}
                  </div>
                )}
                
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  {effectiveSectionSettings.showStartDate !== false && (
                    <div
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) => handleFieldBlur(index, 'startDate', e)}
                      style={{
                        fontFamily: 'Arial, sans-serif',
                        fontSize: 13,
                        color: '#666',
                        minHeight: 18,
                        outline: 'none',
                        cursor: 'text',
                        minWidth: 60,
                        padding: '2px 4px',
                        border: 'none',
                        background: 'transparent',
                      }}
                      data-placeholder="Start"
                    >
                      {activity.startDate}
                    </div>
                  )}
                  
                  {effectiveSectionSettings.showStartDate !== false && effectiveSectionSettings.showEndDate !== false && (
                    <span style={{ color: '#666', fontSize: 13 }}>-</span>
                  )}
                  
                  {effectiveSectionSettings.showEndDate !== false && (
                    <div
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) => handleFieldBlur(index, 'endDate', e)}
                      style={{
                        fontFamily: 'Arial, sans-serif',
                        fontSize: 13,
                        color: '#666',
                        minHeight: 18,
                        outline: 'none',
                        cursor: 'text',
                        minWidth: 60,
                        padding: '2px 4px',
                        border: 'none',
                        background: 'transparent',
                      }}
                      data-placeholder="End"
                    >
                      {activity.endDate}
                    </div>
                  )}
                </div>
              </div>

              {/* Description */}
              {effectiveSectionSettings.showDescription !== false && (
                <div
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => handleFieldBlur(index, 'description', e)}
                  style={{
                    fontFamily: 'Arial, sans-serif',
                    fontSize: 13,
                    color: '#333',
                    lineHeight: 1.6,
                    minHeight: 20,
                    outline: 'none',
                    cursor: 'text',
                    padding: '4px',
                    border: 'none',
                    background: 'transparent',
                    textAlign: 'justify',
                  }}
                  data-placeholder="Description of activities and achievements..."
                >
                  {activity.description}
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
    </SectionWrapper>
  );
});

ExtracurricularActivities.displayName = 'Temp7ExtracurricularActivities';

export default ExtracurricularActivities;