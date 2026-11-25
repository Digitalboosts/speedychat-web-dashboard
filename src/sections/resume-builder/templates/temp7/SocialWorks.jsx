import React, { useState, useEffect, useCallback, forwardRef, useImperativeHandle, useRef } from 'react';
import { Box } from '@mui/material';
import { useResumeData } from '../../context/ResumeContext';
import SectionWrapper from '../../components/SectionWrapper';

const SocialWorks = forwardRef(({ socialWorks: socialWorksData, sectionNames, sectionStyle, templateId = 'temp7', originalData }, ref) => {
  const {
    updateSocialWorks,
    updateField,
    resumeData,
    setSelectedSection,
    setResumeData,
    selectedSection,
  } = useResumeData();

  // Get section settings from context
  const sectionSettings = resumeData?.socialWorksSectionSettings || {
    showTitle: true,
    showOrganization: true,
    showPosition: true,
    showStartDate: true,
    showEndDate: true,
    showDescription: true,
  };

  const [socialWorks, setSocialWorks] = useState(socialWorksData || []);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [removed, setRemoved] = useState(false);
  const [isLocalUpdate, setIsLocalUpdate] = useState(false);
  const headingRef = useRef(null);
  const entryRefs = useRef([]);

  // Sync state when socialWorksData prop changes - but only when necessary
  useEffect(() => {
    // Don't sync if we're in the middle of a local update
    if (isLocalUpdate) {
      setIsLocalUpdate(false);
      return;
    }

    // Only sync if the socialWorksData prop exists and is meaningfully different
    if (socialWorksData) {
      // If local state is empty but prop has data, sync
      if (socialWorks.length === 0 && socialWorksData.length > 0) {
        setSocialWorks(socialWorksData);
        setRemoved(false);
        setActiveIndex(-1);
      }
      // Or if the arrays are meaningfully different
      else if (socialWorksData.length !== socialWorks.length ||
               !socialWorksData.every((work, idx) => work === socialWorks[idx])) {
        setSocialWorks(socialWorksData);
      }
    }
  }, [socialWorksData, isLocalUpdate]);

  // Clear activeIndex when section is deselected
  useEffect(() => {
    if (selectedSection !== 'socialWorks') {
      setActiveIndex(-1);
    }
  }, [selectedSection]);

  const persist = (nextSocialWorks) => {
    setIsLocalUpdate(true);
    updateSocialWorks(nextSocialWorks);
  };

  const handleSectionHeadingBlur = (e) => {
    const newHeading = e.target.textContent || e.target.innerHTML;
    const currentSectionNames = resumeData?.sectionName || {};
    const updatedSectionNames = {
      ...currentSectionNames,
      socialWorks: newHeading,
    };
    updateField('sectionName', updatedSectionNames);
  };

  const handleSectionHeadingClick = (e) => {
    e.stopPropagation();
    setActiveIndex(-1);
    setSelectedSection('socialWorks');
  };

  const handleEntryClick = (index, e) => {
    e.stopPropagation();
    setActiveIndex(index);
    setSelectedSection('socialWorks');
  };

  const handleFieldBlur = (index, field, e) => {
    const newValue = e.target.textContent || e.target.innerText || '';
    const updatedSocialWorks = [...socialWorks];
    updatedSocialWorks[index] = {
      ...updatedSocialWorks[index],
      [field]: newValue,
    };
    setSocialWorks(updatedSocialWorks);
    persist(updatedSocialWorks);
  };

  // Toolbar functions for SectionWrapper compatibility
  const addEntry = () => {
    if (removed) {
      setRemoved(false);
      const newSocialWorks = [
        {
          title: '',
          organization: '',
          position: '',
          startDate: '',
          endDate: '',
          description: '',
        },
      ];
      setSocialWorks(newSocialWorks);
      persist(newSocialWorks);
      setActiveIndex(0);
      return;
    }

    const newSocialWork = {
      title: '',
      organization: '',
      position: '',
      startDate: '',
      endDate: '',
      description: '',
    };
    const updatedSocialWorks = [...socialWorks, newSocialWork];
    setSocialWorks(updatedSocialWorks);
    persist(updatedSocialWorks);
    setActiveIndex(updatedSocialWorks.length - 1);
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

    if (!socialWorks.length) return;
    const updatedSocialWorks = socialWorks.filter((_, i) => i !== activeIndex);
    setSocialWorks(updatedSocialWorks);
    persist(updatedSocialWorks);
    setActiveIndex(Math.max(0, activeIndex - (activeIndex === socialWorks.length - 1 ? 1 : 0)));
  };

  const moveUp = () => {
    if (activeIndex <= 0) return;
    const newIndex = activeIndex - 1;
    const updatedSocialWorks = [...socialWorks];
    [updatedSocialWorks[activeIndex - 1], updatedSocialWorks[activeIndex]] = [
      updatedSocialWorks[activeIndex],
      updatedSocialWorks[activeIndex - 1],
    ];
    setSocialWorks(updatedSocialWorks);
    persist(updatedSocialWorks);
    setActiveIndex(newIndex);
  };

  const moveDown = () => {
    if (activeIndex >= socialWorks.length - 1) return;
    const newIndex = activeIndex + 1;
    const updatedSocialWorks = [...socialWorks];
    [updatedSocialWorks[activeIndex + 1], updatedSocialWorks[activeIndex]] = [
      updatedSocialWorks[activeIndex],
      updatedSocialWorks[activeIndex + 1],
    ];
    setSocialWorks(updatedSocialWorks);
    persist(updatedSocialWorks);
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
      entriesCount: socialWorks.length,
      hasEntries: socialWorks.length > 0 && !removed,
      canMoveUp: activeIndex > 0 && activeIndex !== -1,
      canMoveDown: activeIndex < socialWorks.length - 1 && activeIndex !== -1,
      getToolbarAnchor: () => {
        if (activeIndex === -1) return headingRef.current;
        return entryRefs.current[activeIndex] || null;
      },
      entryRefs: entryRefs.current,
      getEntryText: (idx) => {
        if (typeof idx !== 'number' || idx < 0 || idx >= socialWorks.length) return '';
        const node = entryRefs.current[idx];
        if (!node) return '';
        return node.textContent || '';
      },
      improveWritingEntry: async (idx, data) => {
        if (typeof idx !== 'number' || idx < 0 || idx >= socialWorks.length) return;
        if (!data || typeof data.text !== 'string') return;
        const updated = [...socialWorks];
        updated[idx] = { ...updated[idx], description: data.text };
        setSocialWorks(updated);
        persist(updated);
      },
    }),
    [activeIndex, socialWorks, removed]
  );

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  if ((!socialWorks || socialWorks.length === 0) && selectedSection !== 'socialWorks') {
    return null;
  }

  // Calculate effective settings - show all fields if any entry is completely empty
  const allFieldsEmpty = socialWorks.some(work =>
    !work.title?.trim() &&
    !work.organization?.trim() &&
    !work.position?.trim() &&
    !work.startDate?.trim() &&
    !work.endDate?.trim() &&
    !work.description?.trim()
  );
  
  const effectiveSectionSettings = allFieldsEmpty
    ? {
        showTitle: true,
        showOrganization: true,
        showPosition: true,
        showStartDate: true,
        showEndDate: true,
        showDescription: true,
      }
    : sectionSettings;

  return (
    <SectionWrapper
      key={`socialWorks-${JSON.stringify(sectionSettings)}`}
      sectionKey="socialWorks"
      toolbar={{
        add: addEntry,
        delete: deleteEntry,
        moveUp: moveUp,
        moveDown: moveDown,
        settingsOptions: [
          { key: 'showTitle', label: 'Title' },
          { key: 'showOrganization', label: 'Organization' },
          { key: 'showPosition', label: 'Position' },
          { key: 'showStartDate', label: 'Start Date' },
          { key: 'showEndDate', label: 'End Date' },
          { key: 'showDescription', label: 'Description' },
        ],
        onSettingsChange: (nextSettings) => {
          updateField('socialWorksSectionSettings', nextSettings);
        },
        initialSettingsValues: {
          showTitle: sectionSettings.showTitle !== false,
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
        data-section="socialWorks"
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
              data-placeholder="SOCIAL WORKS"
              style={{ outline: 'none', display: 'inline-block' }}
            >
              {sectionNames?.socialWorks || 'SOCIAL WORKS'}
            </span>
          </h3>
          <div style={{ flex: 1, height: 2, backgroundColor: '#2B8A8A', opacity: 0.95 }} />
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 5 }}>
          {socialWorks.map((socialWork, index) => (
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
              {/* Title and Organization Row */}
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 4, gap: 8 }}>
                {effectiveSectionSettings.showTitle !== false && (
                  <div
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleFieldBlur(index, 'title', e)}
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
                    data-placeholder="Project Title"
                  >
                    {socialWork.title}
                  </div>
                )}
                
                {effectiveSectionSettings.showTitle !== false && effectiveSectionSettings.showOrganization !== false && (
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
                    {socialWork.organization}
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
                    data-placeholder="Role/Position"
                  >
                    {socialWork.position}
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
                      {socialWork.startDate}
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
                      {socialWork.endDate}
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
                  data-placeholder="Description of social work activities and impact..."
                >
                  {socialWork.description}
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

SocialWorks.displayName = 'Temp7SocialWorks';

export default SocialWorks;