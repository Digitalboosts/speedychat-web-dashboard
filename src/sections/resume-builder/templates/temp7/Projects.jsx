import React, { useState, useEffect, useCallback, forwardRef, useImperativeHandle, useRef } from 'react';
import { Box } from '@mui/material';
import { useResumeData } from '../../context/ResumeContext';
import SectionWrapper from '../../components/SectionWrapper';

const Projects = forwardRef(({ projectsList: projectsData, sectionNames, sectionStyle, templateId = 'temp7', originalData }, ref) => {
  const {
    updateProjects,
    updateField,
    resumeData,
    setSelectedSection,
    setResumeData,
    selectedSection,
  } = useResumeData();

  // Get section settings from context
  const sectionSettings = resumeData?.projectsSectionSettings || {
    showTitle: true,
    showDescription: true,
    showTechnologies: true,
    showUrl: true,
  };

  const [projects, setProjects] = useState(projectsData || []);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [removed, setRemoved] = useState(false);
  const [isLocalUpdate, setIsLocalUpdate] = useState(false);
  const headingRef = useRef(null);
  const entryRefs = useRef([]);

  // Sync state when projectsList prop changes - but only when necessary
  useEffect(() => {
    // Don't sync if we're in the middle of a local update
    if (isLocalUpdate) {
      setIsLocalUpdate(false);
      return;
    }

    // Only sync if the projectsData prop exists and is meaningfully different
    if (projectsData) {
      // If local state is empty but prop has data, sync
      if (projects.length === 0 && projectsData.length > 0) {
        setProjects(projectsData);
        setRemoved(false);
        setActiveIndex(-1);
      }
      // Or if the arrays are meaningfully different
      else if (projectsData.length !== projects.length ||
               !projectsData.every((proj, idx) => proj === projects[idx])) {
        setProjects(projectsData);
      }
    }
  }, [projectsData, isLocalUpdate]);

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

  const handleSectionHeadingBlur = (e) => {
    const newHeading = e.target.textContent || e.target.innerHTML;
    const currentSectionNames = resumeData?.sectionName || {};
    const updatedSectionNames = {
      ...currentSectionNames,
      projects: newHeading,
    };
    updateField('sectionName', updatedSectionNames);
  };

  const handleSectionHeadingClick = (e) => {
    e.stopPropagation();
    setActiveIndex(-1);
    setSelectedSection('projects');
  };

  const handleEntryClick = (index, e) => {
    e.stopPropagation();
    setActiveIndex(index);
    setSelectedSection('projects');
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
    };
    setProjects(updatedProjects);
    persist(updatedProjects);
  };

  // Toolbar functions for SectionWrapper compatibility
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
      setSelectedSection(null);
      return;
    }

    if (!projects.length) return;
    const updatedProjects = projects.filter((_, i) => i !== activeIndex);
    setProjects(updatedProjects);
    persist(updatedProjects);
    setActiveIndex(Math.max(0, activeIndex - (activeIndex === projects.length - 1 ? 1 : 0)));
  };

  const moveUp = () => {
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
  };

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
      getEntryText: (idx) => {
        if (typeof idx !== 'number' || idx < 0 || idx >= projects.length) return '';
        const node = entryRefs.current[idx];
        if (!node) return '';
        return node.textContent || '';
      },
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
  );

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  if ((!projects || projects.length === 0) && selectedSection !== 'projects') {
    return null;
  }

  // Calculate effective settings - show all fields if any entry is completely empty
  const allFieldsEmpty = projects.some(proj =>
    !proj.title?.trim() &&
    !proj.description?.trim() &&
    (!proj.technologiesUsed || proj.technologiesUsed.length === 0) &&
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
    >
      <section
        data-section="projects"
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
              data-placeholder="PROJECTS"
              style={{ outline: 'none', display: 'inline-block' }}
            >
              {sectionNames?.projects || 'PROJECTS'}
            </span>
          </h3>
          <div style={{ flex: 1, height: 2, backgroundColor: '#2B8A8A', opacity: 0.95 }} />
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 5 }}>
          {projects.map((project, index) => (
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
              }}
            >
              {/* Project Title */}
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
                    marginBottom: 4,
                    padding: '2px 4px',
                    border: 'none',
                    background: 'transparent',
                  }}
                  data-placeholder="Project Title"
                >
                  {project.title}
                </div>
              )}
              
              {/* Project Description */}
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
                    marginBottom: 8,
                    padding: '4px',
                    border: 'none',
                    background: 'transparent',
                    textAlign: 'justify',
                  }}
                  data-placeholder="Project description..."
                >
                  {project.description}
                </div>
              )}
              
              {/* Technologies Used */}
              {effectiveSectionSettings.showTechnologies !== false && (
                <div style={{ marginTop: 8 }}>
                  <div
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleTechnologiesBlur(index, e)}
                    style={{
                      fontFamily: 'Arial, sans-serif',
                      fontSize: 13,
                      color: '#666',
                      minHeight: 18,
                      outline: 'none',
                      cursor: 'text',
                      padding: '2px 4px',
                      border: 'none',
                      background: 'transparent',
                    }}
                    data-placeholder="Technologies Used (comma-separated)"
                  >
                    {Array.isArray(project.technologiesUsed) 
                      ? project.technologiesUsed.join(', ') 
                      : project.technologiesUsed || ''}
                  </div>
                </div>
              )}
              
              {/* Project URL */}
              {effectiveSectionSettings.showUrl !== false && (
                <div style={{ marginTop: 8 }}>
                  <div
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => handleFieldBlur(index, 'url', e)}
                    style={{
                      fontFamily: 'Arial, sans-serif',
                      fontSize: 13,
                      color: '#666',
                      minHeight: 18,
                      outline: 'none',
                      cursor: 'text',
                      padding: '2px 4px',
                      border: 'none',
                      background: 'transparent',
                    }}
                    data-placeholder="Project URL"
                  >
                    {project.url}
                  </div>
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

Projects.displayName = 'Temp7Projects';

export default Projects;