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

const Projects = forwardRef(({ sectionNames, projectsList, sectionStyle, templateId = 'temp3', originalData }, ref) => {
  const { updateProjects, setSelectedSection, setResumeData, selectedSection, resumeData, updateField } = useResumeData();
  const entryRefs = useRef([]);
  const headingRef = useRef(null);

  // Get section settings from context
  const sectionSettings = resumeData?.projectsSectionSettings || {
    showTitle: true,
    showDescription: true,
    showTechnologies: true,
    showUrl: true,
  };

  const [projects, setProjects] = useState(projectsList || []);
  const [removed, setRemoved] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isLocalUpdate, setIsLocalUpdate] = useState(false);

  // Auto-update settings based on content - exact same as sections/projects.jsx
  const autoUpdateSettings = () => {
    if (!projects.length) return;

    // Check which fields have actual content
    const hasValues = {
      showTitle: projects.some(proj => proj.title?.trim()),
      showDescription: projects.some(proj => proj.description?.trim()),
      showTechnologies: projects.some(proj => proj.technologiesUsed?.length > 0),
      showUrl: projects.some(proj => proj.url?.trim()),
    };

    const updatedSettings = { ...sectionSettings };
    let hasChanges = false;

    Object.keys(hasValues).forEach(key => {
      // Auto-disable toggle if field is empty
      if (!hasValues[key] && sectionSettings[key] !== false) {
        updatedSettings[key] = false;
        hasChanges = true;
      }
    });

    if (hasChanges) {
      updateField('projectsSectionSettings', updatedSettings);
    }
  };

  // Sync state when projectsList prop changes - exact same as sections/projects.jsx
  useEffect(() => {
    // Don't sync if we're in the middle of a local update
    if (isLocalUpdate) {
      setIsLocalUpdate(false);
      return;
    }

    // Only sync if the projectsList prop exists and is meaningfully different
    if (projectsList) {
      // If local state is empty but prop has data, sync
      if (projects.length === 0 && projectsList.length > 0) {
        setProjects(projectsList);
        setRemoved(false);
        setActiveIndex(-1);
      }
      // If prop becomes empty, handle removal
      else if (projectsList.length === 0 && projects.length > 0) {
        setProjects([]);
        setRemoved(true);
        setActiveIndex(-1);
      }
    }
  }, [projectsList, isLocalUpdate]);

  // Auto-update settings when projects change
  useEffect(() => {
    if (projects.length > 0) {
      autoUpdateSettings();
    }
  }, [projects]);

  // Clear activeIndex when section is deselected
  useEffect(() => {
    if (selectedSection !== 'projects') {
      setActiveIndex(-1);
    }
  }, [selectedSection]);

  const persist = (nextProjects) => {
    setIsLocalUpdate(true);
    updateProjects(nextProjects);
  };

  const handleFieldBlur = (index, field, e) => {
    const newValue = e.target.textContent || e.target.innerText || '';
    const updatedProjects = [...projects];
    updatedProjects[index] = {
      ...updatedProjects[index],
      [field]: newValue,
    };
    setProjects(updatedProjects);
    persist(updatedProjects);
  };



  const handleTechnologiesBlur = (index, e) => {
    const newValue = e.target.textContent || e.target.innerText || '';
    const technologiesArray = newValue
      .split(',')
      .map((tech) => tech.trim())
      .filter((tech) => tech !== '');
    const updatedProjects = [...projects];
    updatedProjects[index] = {
      ...updatedProjects[index],
      technologiesUsed: technologiesArray,
      technologies: newValue, // Keep both for compatibility
    };
    setProjects(updatedProjects);
    persist(updatedProjects);
  };

  const handleUrlSave = (index, newUrl) => {
    const updatedProjects = [...projects];
    updatedProjects[index] = { ...updatedProjects[index], url: newUrl };
    setProjects(updatedProjects);
    persist(updatedProjects);
  };

  const handleProjectClick = (idx, e) => {
    e.stopPropagation();
    setActiveIndex(idx);
    setSelectedSection('projects');
  };

  const handleSectionHeadingClick = (e) => {
    e.stopPropagation();
    setActiveIndex(-1);
    setSelectedSection('projects');
  };

  const handleSectionHeadingBlur = (e) => {
    const newHeading = e.target.textContent || e.target.innerHTML;
    const currentSectionNames = resumeData?.sectionName || {};
    const updatedSectionNames = {
      ...currentSectionNames,
      projects: newHeading,
    };
    updateField('sectionName', updatedSectionNames);
  };

  // Toolbar functions for SectionWrapper compatibility - exact same as sections/projects.jsx
  const addEntry = () => {
    if (removed) {
      setRemoved(false);
      const newProjects = [
        {
          title: '',
          description: '',
          technologiesUsed: [],
          url: '',
        },
      ];
      setProjects(newProjects);
      persist(newProjects);
      setActiveIndex(0);
      return;
    }

    const newProject = {
      title: '',
      description: '',
      technologiesUsed: [],
      url: '',
    };
    const updatedProjects = [...projects, newProject];
    setProjects(updatedProjects);
    persist(updatedProjects);
    setActiveIndex(updatedProjects.length - 1);
  };

  const deleteEntry = () => {
    if (activeIndex === -1) {
      setResumeData((resumeData) => {
        const { projects, ...restData } = resumeData;
        return restData;
      });
      setRemoved(true);
      setSelectedSection(null); // Clear selection when section is deleted
      return;
    }

    // If only one entry, never remove, just clear fields
    if (projects.length === 1) {
      const cleared = { ...projects[0], title: '', description: '', technologiesUsed: [], url: '' };
      setProjects([cleared]);
      persist([cleared]);
      setActiveIndex(0);
      return;
    }

    // If all fields are empty, just clear, don't remove
    const entry = projects[activeIndex];
    const isEmpty = !entry.title && !entry.description && (!entry.technologiesUsed || entry.technologiesUsed.length === 0) && !entry.url;
    if (isEmpty) {
      const updatedProjects = [...projects];
      updatedProjects[activeIndex] = { ...entry, title: '', description: '', technologiesUsed: [], url: '' };
      setProjects(updatedProjects);
      persist(updatedProjects);
      setActiveIndex(activeIndex);
      return;
    }

    const updatedProjects = projects.filter((_, i) => i !== activeIndex);
    const newIndex = Math.max(0, activeIndex - (activeIndex === projects.length - 1 ? 1 : 0));
    setProjects(updatedProjects);
    persist(updatedProjects);
    setActiveIndex(newIndex);
  };  const moveUp = () => {
    if (activeIndex <= 0) return;
    const newIndex = activeIndex - 1;
    const updatedProjects = [...projects];
    [updatedProjects[activeIndex - 1], updatedProjects[activeIndex]] = [
      updatedProjects[activeIndex],
      updatedProjects[activeIndex - 1],
    ];
    setProjects(updatedProjects);
    persist(updatedProjects);
    setActiveIndex(newIndex);
  };

  const moveDown = () => {
    if (activeIndex >= projects.length - 1) return;
    const newIndex = activeIndex + 1;
    const updatedProjects = [...projects];
    [updatedProjects[activeIndex + 1], updatedProjects[activeIndex]] = [
      updatedProjects[activeIndex],
      updatedProjects[activeIndex + 1],
    ];
    setProjects(updatedProjects);
    persist(updatedProjects);
    setActiveIndex(newIndex);
  };  // Imperative API for SectionWrapper - exact same as sections/projects.jsx
  useImperativeHandle(
    ref,
    () => ({
      addEntry,
      deleteEntry,
      moveUp,
      moveDown,
      activeIndex,
      entriesCount: projects.length,
      hasEntries: projects.length > 0 && !removed,
      canMoveUp: activeIndex > 0 && activeIndex !== -1,
      canMoveDown: activeIndex < projects.length - 1 && activeIndex !== -1,
      getToolbarAnchor: () => {
        if (activeIndex === -1) return headingRef.current;
        return entryRefs.current[activeIndex] || null;
      },
      entryRefs: entryRefs.current,
      // Return plain text of a project entry for AI operations
      getEntryText: (idx) => {
        if (typeof idx !== 'number' || idx < 0 || idx >= projects.length) return '';
        const node = entryRefs.current[idx];
        if (!node) return '';
        return node.textContent || '';
      },
      // Allow AI to update a project entry; prefills description
      improveWritingEntry: async (idx, data) => {
        if (typeof idx !== 'number' || idx < 0 || idx >= projects.length) return;
        if (!data || typeof data.text !== 'string') return;
        const updated = [...projects];
        updated[idx] = { ...updated[idx], description: data.text };
        setProjects(updated);
        persist(updated);
      },
    }),
    [activeIndex, projects, removed]
  );  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  // Calculate effective settings - show all fields if any entry is completely empty
  const allFieldsEmpty = projects.some(proj =>
    !proj.title?.trim() &&
    !proj.name?.trim() &&
    !proj.description?.trim() &&
    (!proj.technologiesUsed || proj.technologiesUsed.length === 0) &&
    !proj.technologies?.trim() &&
    !proj.url?.trim()
  );

  const effectiveSectionSettings = allFieldsEmpty
    ? {
      showTitle: true,
      showDescription: true,
      showTechnologies: true,
      showUrl: true,
    }
    : sectionSettings;

  const accentGreen = sectionStyle?.primaryColor || '#2ca58d';
  const dividerColor = sectionStyle?.secondaryColor || '#2ca58d';
  const baseFontSize = sectionStyle?.fontSize || 14;

  return (
    <SectionWrapper
      key={`projects-${JSON.stringify(sectionSettings)}`}
      sectionKey="projects"
      toolbar={{
        add: addEntry,
        delete: deleteEntry,
        moveUp: moveUp,
        moveDown: moveDown,
        settingsOptions: [
          { key: 'showTitle', label: 'Title' },
          { key: 'showDescription', label: 'Description' },
          { key: 'showTechnologies', label: 'Technologies' },
          { key: 'showUrl', label: 'URL' },
        ],
        onSettingsChange: (nextSettings) => {
          updateField('projectsSectionSettings', nextSettings);
        },
        initialSettingsValues: {
          showTitle: sectionSettings.showTitle !== false,
          showDescription: sectionSettings.showDescription !== false,
          showTechnologies: sectionSettings.showTechnologies !== false,
          showUrl: sectionSettings.showUrl !== false,
        },
      }}
      childRef={ref}
      styleOverrides={sectionStyle}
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
            data-placeholder="PROJECTS"
          >
            {sectionNames?.projects || 'PROJECTS'}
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
            marginBottom: 8,
            borderRadius: 1,
            opacity: 0.9,
          }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {projects.map((project, idx) => (
              <div
                key={idx}
                ref={el => entryRefs.current[idx] = el}
                onClick={(e) => handleProjectClick(idx, e)}
                style={{
                  border: activeIndex === idx ? `2px solid ${accentGreen}` : '2px solid transparent',
                  borderRadius: 8,
                  padding: activeIndex === idx ? '12px' : '0',
                  backgroundColor: activeIndex === idx ? `${accentGreen}08` : 'transparent',
                  transition: 'all 0.2s ease',
                  cursor: 'pointer',
                }}
              >
                {/* Project Title */}
                {effectiveSectionSettings.showTitle !== false && (
                  <div style={{ marginBottom: 8 }}>
                    <div
                      data-field="title"
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) => handleFieldBlur(idx, 'title', e)}
                      style={{
                        fontSize: baseFontSize + 2,
                        fontWeight: 700,
                        color: '#222',
                        fontFamily: sectionStyle?.fontFamily || 'Arial, sans-serif',
                        outline: 'none',
                        border: 'none',
                        background: 'transparent',
                        lineHeight: 1.3,
                      }}
                      data-placeholder="Project Title"
                    >
                      {project.title || ''}
                    </div>
                  </div>
                )}

                {/* Technologies and URL */}
                {(effectiveSectionSettings.showTechnologies !== false || effectiveSectionSettings.showUrl !== false) && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 8 }}>
                    {effectiveSectionSettings.showTechnologies !== false && (
                      <div
                        data-field="technologies"
                        contentEditable
                        suppressContentEditableWarning
                        onBlur={(e) => handleTechnologiesBlur(idx, e)}
                        style={{
                          fontSize: baseFontSize,
                          fontWeight: 600,
                          color: accentGreen,
                          fontFamily: sectionStyle?.fontFamily || 'Arial, sans-serif',
                          outline: 'none',
                          border: 'none',
                          background: 'transparent',
                          lineHeight: 1.4,
                        }}
                        data-placeholder="Technologies Used (comma-separated)"
                      >
                        {project.technologiesUsed?.length > 0 ? project.technologiesUsed.join(', ') : ''}
                      </div>
                    )}

                    {effectiveSectionSettings.showUrl !== false && (project.url || effectiveSectionSettings.showTechnologies !== false) && (
                      <>
                        {effectiveSectionSettings.showTechnologies !== false && (
                          <span style={{ color: '#666', fontSize: baseFontSize - 1 }}>•</span>
                        )}
                        <div
                          data-field="url"
                          contentEditable
                          suppressContentEditableWarning
                          onBlur={(e) => handleFieldBlur(idx, 'url', e)}
                          style={{
                            fontSize: baseFontSize - 1,
                            color: '#666',
                            fontFamily: sectionStyle?.fontFamily || 'Arial, sans-serif',
                            outline: 'none',
                            border: 'none',
                            background: 'transparent',
                            lineHeight: 1.4,
                          }}
                          data-placeholder="Project URL"
                        >
                          {project.url || ''}
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* Project Description */}
                {effectiveSectionSettings.showDescription !== false && (
                  <div
                    data-field="description"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleFieldBlur(idx, 'description', e)}
                    style={{
                      fontSize: baseFontSize,
                      color: '#444',
                      lineHeight: 1.6,
                      fontFamily: sectionStyle?.fontFamily || 'Arial, sans-serif',
                      outline: 'none',
                      border: 'none',
                      background: 'transparent',
                      minHeight: '20px',
                      textAlign: 'justify',
                      wordWrap: 'break-word',
                      overflowWrap: 'break-word',
                    }}
                    data-placeholder="Project description and key achievements..."
                  >
                    {project.description || ''}
                  </div>
                )}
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
    </SectionWrapper>
  );
});

Projects.displayName = 'Temp3Projects';

export default Projects;