import React, { useState, useRef, useImperativeHandle, forwardRef, useEffect } from 'react';
import { useResumeData } from '../../context/ResumeContext';
import useContentEditablePlaceholder from 'src/hooks/useContentEditablePlaceholder';
import SectionHeading from 'src/components/SectionHeading';
import SectionWrapper from '../../components/SectionWrapper';
import ProjectItem from './ProjectItem';
import { getTemplateConfig, mergeStyles } from '../configs/templateConfigs';

const ProjectsContent = forwardRef(
  (
    {
      projectsList,
      sectionStyle,
      sectionNames = {},
      heading,
      onChange,
      onHeadingChange,
      originalData,
      templateId = 'temp1', // Add templateId prop with default
    },
    ref
  ) => {
    const {
      updateProjects,
      updateField,
      resumeData,
      setSelectedSection,
      setResumeData,
      selectedSection,
    } = useResumeData();

    // Get template configuration
    const config = getTemplateConfig(templateId, 'projects');
    // Always get sectionSettings from context
    const sectionSettings = resumeData?.projectsSectionSettings || {
      showTitle: true,
      showDescription: true,
      showTechnologies: true,
      showUrl: true,
    };
    const [activeIndex, setActiveIndex] = useState(-1);
    const [removed, setRemoved] = useState(false);
    const [projects, setProjects] = useState(projectsList || []);
    const [isLocalUpdate, setIsLocalUpdate] = useState(false);
    const headingRef = useRef(null);
    const entryRefs = useRef([]);

    // Auto-update settings based on content - disable toggles for empty fields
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

    // Sync state when projectsList prop changes - but only when necessary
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

    // Use dynamic heading from sectionNames, fallback to provided heading or default
    const sectionHeading = sectionNames.projects || heading || 'PROJECTS';

    // Create placeholder hook for heading
    const headingEditable = useContentEditablePlaceholder({
      placeholder: 'PROJECTS',
      initialValue: sectionHeading,
      singleLine: true,
    });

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

    // Helper function to handle URL save
    const handleUrlSave = (index, newUrl) => {
      const updatedProjects = [...projects];
      updatedProjects[index] = { ...updatedProjects[index], url: newUrl };
      setProjects(updatedProjects);
      persist(updatedProjects);
    };

    // Helper function to render header based on template configuration
    const renderHeader = () => {
      const { header } = config;
      const headerStyle = mergeStyles(header.style, sectionStyle?.headerOverrides || {});
      const sectionHeading = sectionNames.projects || heading || 'PROJECTS';
      if (templateId === 'europass') {
        return (
          <div style={{ marginBottom: 8 }}>
            <div
              ref={headingRef}
              contentEditable
              suppressContentEditableWarning
              onBlur={handleSectionHeadingBlur}
              onClick={handleSectionHeadingClick}
              style={{
                color: '#2957a4',
                fontSize: 16,
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: 0.5,
                marginBottom: 2,
                border: 'none',
                outline: 'none',
                background: 'none',
                padding: 0,
                textAlign: 'left',
                width: '100%',
              }}
              data-placeholder="PROJECTS"
            >
              {sectionNames.projects || heading || 'PROJECTS'}
            </div>
            <div
              style={{
                width: '100%',
                height: 2,
                background: '#2957a4',
                marginTop: 2,
                borderRadius: 1,
              }}
            />
          </div>
        );
      }

      if (templateId === 'temp2') {
        return (
          <div
            ref={headingRef}
            contentEditable
            suppressContentEditableWarning
            onBlur={handleSectionHeadingBlur}
            onClick={handleSectionHeadingClick}
            style={{
              background: sectionStyle?.primaryColor || '#70bfff',
              color: sectionStyle?.secondaryColor || '#222',
              borderRadius: 20,
              padding: '6px 24px',
              fontWeight: 500,
              fontSize: sectionStyle?.headingFontSize || 16,
              width: '100%',
              display: 'block',
              textAlign: 'left',
              marginBottom: 12,
              letterSpacing: 0.5,
              border: 'none',
              boxSizing: 'border-box',
              textTransform: 'uppercase',
            }}
            data-placeholder="PROJECTS"
          >
            {sectionHeading}
          </div>
        );
      }

      // Temp1: Underline, dynamic colors, all caps
      if (templateId === 'temp1') {
        Object.assign(headerStyle, {
          color: sectionStyle?.primaryColor || '#222',
          fontSize: sectionStyle?.headingFontSize || 16,
          borderBottom: `2px solid ${sectionStyle?.secondaryColor || '#5e7588'}`,
          width: '100%',
          display: 'block',
          // paddingBottom: '6px',
          // marginBottom: '18px',
          background: 'none',
          borderRadius: 0,
          textTransform: 'uppercase',
        });
        return (
          <SectionHeading
            ref={headingRef}
            value={sectionHeading}
            placeholder="PROJECTS"
            style={headerStyle}
            onClick={handleSectionHeadingClick}
            onBlur={handleSectionHeadingBlur}
          />
        );
      }

      return null;
    };


    // Helper function to render projects container with template-specific styling
    const renderProjectsContainer = () => {
      const containerConfig = config?.container || {};
      const timelineConfig = config?.timeline;

      return (
        <div style={{ position: 'relative', ...containerConfig }}>
          {/* Render timeline for timeline layouts */}
          {timelineConfig?.show && (
            <div style={timelineConfig.style}></div>
          )}

          {projects && projects.length > 0 ? (
            projects.map((project, index) => (
              <ProjectItem
                key={index}
                project={project}
                index={index}
                activeIndex={activeIndex}
                config={config}
                sectionSettings={sectionSettings}
                onEntryClick={handleEntryClick}
                onFieldBlur={handleFieldBlur}
                onTechnologiesBlur={handleTechnologiesBlur}
                onUrlSave={handleUrlSave}
                entryRefs={entryRefs}
                templateId={templateId}
              />
            ))
          ) : (
            <div style={{ 
              padding: '10px', 
              color: sectionStyle?.color || '#888', 
              fontStyle: 'italic' 
            }}>
              No projects yet. Click "Add" to create your first project.
            </div>
          )}
        </div>
      );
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

    // Imperative API for SectionWrapper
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
    );

    if (removed) {
      return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
    }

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
        {renderHeader()}
        {renderProjectsContainer()}
        <style>{`[data-placeholder]:empty:before { content: attr(data-placeholder); color: #888; pointer-events: none; }`}</style>
      </SectionWrapper>
    );
  }
);

const Projects = forwardRef((props, ref) => {
  return <ProjectsContent {...props} ref={ref} />;
});

export default Projects;
