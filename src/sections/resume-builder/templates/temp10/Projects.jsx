import React, { 
    forwardRef, 
    useRef, 
    useState, 
    useEffect, 
    useCallback, 
    useImperativeHandle 
} from 'react';
import { useResumeData } from '../../context/ResumeContext';
import { getTemplateConfig, mergeStyles } from '../configs/templateConfigs';
import SectionWrapper from '../../components/SectionWrapper';
import { Box } from '@mui/material';

const Projects = forwardRef(({ 
    sectionNames = {}, 
    projectsList: projectsData, 
    sectionStyle, 
    templateId = 'temp10', 
    heading, 
    originalData 
}, ref) => {
    const { updateField, resumeData, setSelectedSection, setResumeData, selectedSection } = useResumeData();
    const projectsFromData = resumeData?.projects || projectsData || [];
    const entryRefs = useRef([]);
    const headingRef = useRef(null);
    
    // Get template configuration
    const config = getTemplateConfig(templateId, 'projects');

    // Section settings for field toggles
    const sectionSettings = resumeData?.projectsSectionSettings || {};
    
    const initialProjects = projectsFromData && projectsFromData.length > 0
        ? projectsFromData.filter(proj =>
            proj && (proj.title || proj.description || proj.technologiesUsed || proj.url)
        )
        : [];

    const [projects, setProjects] = useState(initialProjects);
    const [removed, setRemoved] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);

    // Handle settings toggle
    const handleToggleSetting = (nextSettings) => {
        updateField('projectsSectionSettings', nextSettings);
    };

    useEffect(() => {
        // Only update if the arrays are different (by reference or length)
        if (
            projectsFromData !== projects &&
            (projectsFromData.length !== projects.length ||
                !projectsFromData.every((proj, idx) => proj === projects[idx]))
        ) {
            setProjects(projectsFromData || []);
            setRemoved(false);
            setActiveIndex(-1);
        }
    }, [projectsFromData]);

    useEffect(() => {
        if (selectedSection !== 'projects') {
            setActiveIndex(-1);
        }
    }, [selectedSection]);

    const persist = useCallback((nextProjects) => {
        const filteredProjects = nextProjects.filter(proj =>
            proj && (proj.title || proj.description || proj.technologiesUsed || proj.url)
        );
        updateField('projects', filteredProjects);
    }, [updateField]);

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

    const handleEntryClick = (idx, e) => {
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
        // Get the complete sectionName object from current resumeData to preserve all keys
        const currentSectionNames = resumeData?.sectionName || {};
        const updatedSectionNames = {
            ...currentSectionNames,
            projects: newHeading,
        };
        updateField('sectionName', updatedSectionNames);
    };

    const addEntry = () => {
        if (removed) {
            setRemoved(false);
            const newProjects = [
                {
                    title: '',
                    description: '',
                    technologiesUsed: '',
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
            technologiesUsed: '',
            url: '',
        };
        const updatedProjects = [...projects, newProject];
        setProjects(updatedProjects);
        persist(updatedProjects);
        setActiveIndex(updatedProjects.length - 1);
    };

    const deleteEntry = () => {
        // If activeIndex is -1 (heading selected) or only one entry exists, delete entire section
        if (activeIndex === -1 || projects.length === 1) {
            setResumeData((resumeData) => {
                const { projects, ...restData } = resumeData;
                return restData;
            });
            setRemoved(true);
            setSelectedSection(null); // Clear selection when section is deleted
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

        const updatedProjects = [...projects];
        [updatedProjects[activeIndex], updatedProjects[activeIndex - 1]] =
            [updatedProjects[activeIndex - 1], updatedProjects[activeIndex]];

        setProjects(updatedProjects);
        persist(updatedProjects);
        setActiveIndex(activeIndex - 1);
    };

    const moveDown = () => {
        if (activeIndex >= projects.length - 1) return;

        const updatedProjects = [...projects];
        [updatedProjects[activeIndex], updatedProjects[activeIndex + 1]] =
            [updatedProjects[activeIndex + 1], updatedProjects[activeIndex]];

        setProjects(updatedProjects);
        persist(updatedProjects);
        setActiveIndex(activeIndex + 1);
    };

    useImperativeHandle(ref, () => ({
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
            if (activeIndex === -1) {
                return headingRef.current;
            } else if (activeIndex >= 0 && entryRefs.current[activeIndex]) {
                return entryRefs.current[activeIndex];
            }
            return null;
        },
        entryRefs: entryRefs.current,
        getEntryText: (idx) => {
            if (typeof idx !== 'number' || idx < 0 || idx >= projects.length) return '';
            const proj = projects[idx];
            return `${proj.title} - ${proj.description}${proj.technologiesUsed ? ` Technologies: ${proj.technologiesUsed}` : ''}`;
        },
        improveWritingEntry: async (idx, data) => {
            if (typeof idx !== 'number' || idx < 0 || idx >= projects.length) return;
            if (!data || typeof data.text !== 'string') return;

            const updatedProjects = [...projects];
            updatedProjects[idx] = { ...updatedProjects[idx], description: data.text };
            setProjects(updatedProjects);
            persist(updatedProjects);
        }
    }), [activeIndex, projects, removed]);

    if (removed) {
        return null;
    }

    if (!projects || projects.length === 0) {
        return null;
    }

    const baseFontSize = sectionStyle?.fontSize || 14;
    
    // Use dynamic heading from sectionNames, fallback to provided heading or default
    const sectionHeading = sectionNames?.projects || heading || 'PROJECTS';
    
    // Create header style same as Summary component
    const headerStyle = mergeStyles(config.header.style, sectionStyle?.headerOverrides || {});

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
                onSettingsChange: handleToggleSetting,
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
                    maxWidth: 'none',
                    ...sectionStyle,
                    backgroundColor: sectionStyle?.backgroundColor || 'transparent',
                }}
            >
                <div
                    ref={headingRef}
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={handleSectionHeadingBlur}
                    onClick={handleSectionHeadingClick}
                    style={headerStyle}
                    data-placeholder="PROJECTS"
                >
                    {sectionNames?.projects || heading || 'PROJECTS'}
                </div>
        
            {/* Projects entries */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginTop: 5 }}>
                {projects.filter(proj => proj !== null && proj !== undefined).map((proj, idx) => (
                    <div
                        key={idx}
                        ref={el => entryRefs.current[idx] = el}
                        onClick={(e) => handleEntryClick(idx, e)}
                        style={{
                            cursor: 'pointer',
                            outline: 'none',
                            border: activeIndex === idx ? '2px solid #333' : '2px solid transparent',
                            background: 'transparent',
                            margin: 0,
                            transition: 'all 0.12s ease',
                            borderRadius: 4,
                            backgroundColor: activeIndex === idx ? '#f8f9fa' : 'transparent',
                            width: '100%',
                            boxSizing: 'border-box',
                        }}
                    >
                        {/* Project Title */}
                        {sectionSettings.showTitle !== false && (
                            <div
                                data-field="title"
                                contentEditable
                                suppressContentEditableWarning
                                onBlur={(e) => handleFieldBlur(idx, 'title', e)}
                                style={{
                                    fontSize: baseFontSize + 1,
                                    fontWeight: 600,
                                    color: '#333',
                                    fontFamily: 'Arial, sans-serif',
                                    cursor: 'text',
                                    outline: 'none',
                                    border: 'none',
                                    background: 'transparent',
                                    // padding: '2px 4px',
                                    // marginBottom: '8px',
                                    minHeight: '20px',
                                }}
                                data-placeholder="Project Title"
                            >
                                {proj.title}
                            </div>
                        )}

                        {/* Project Description */}
                        {sectionSettings.showDescription !== false && (
                            <div
                                data-field="description"
                                contentEditable
                                suppressContentEditableWarning
                                onBlur={(e) => handleFieldBlur(idx, 'description', e)}
                                style={{
                                    fontSize: baseFontSize,
                                    color: '#444',
                                    lineHeight: 1.6,
                                    fontFamily: 'Arial, sans-serif',
                                    cursor: 'text',
                                    outline: 'none',
                                    border: 'none',
                                    background: 'transparent',
                                    padding: '4px',
                                    marginBottom: '8px',
                                    minHeight: '20px',
                                    textAlign: 'justify',
                                }}
                                data-placeholder="Project description..."
                            >
                                {proj.description}
                            </div>
                        )}

                        {/* Technologies Used */}
                        {sectionSettings.showTechnologies !== false && (
                            <div
                                data-field="technologiesUsed"
                                contentEditable
                                suppressContentEditableWarning
                                onBlur={(e) => handleFieldBlur(idx, 'technologiesUsed', e)}
                                style={{
                                    fontSize: baseFontSize - 1,
                                    color: '#666',
                                    fontFamily: 'Arial, sans-serif',
                                    cursor: 'text',
                                    outline: 'none',
                                    border: 'none',
                                    background: 'transparent',
                                    padding: '2px 4px',
                                    marginBottom: '4px',
                                    minHeight: '18px',
                                }}
                                data-placeholder="Technologies: React, Node.js, MongoDB..."
                            >
                                {proj.technologiesUsed}
                            </div>
                        )}

                        {/* Project URL */}
                        {sectionSettings.showUrl !== false && (
                            <div
                                data-field="url"
                                contentEditable
                                suppressContentEditableWarning
                                onBlur={(e) => handleFieldBlur(idx, 'url', e)}
                                style={{
                                    fontSize: baseFontSize - 1,
                                    color: '#0066cc',
                                    fontFamily: 'Arial, sans-serif',
                                    cursor: 'text',
                                    outline: 'none',
                                    border: 'none',
                                    background: 'transparent',
                                    padding: '2px 4px',
                                    minHeight: '18px',
                                    textDecoration: 'underline',
                                }}
                                data-placeholder="https://project-url.com"
                            >
                                {proj.url}
                            </div>
                        )}
                    </div>
                ))}
            </div>

                {/* Template-specific styles */}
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

Projects.displayName = 'Temp10Projects';

export default Projects;