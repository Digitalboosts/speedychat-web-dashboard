import React, {
  forwardRef,
  useRef,
  useState,
  useEffect,
  useCallback,
  useImperativeHandle
} from 'react';
import { useResumeData } from '../../context/ResumeContext';

const Projects = forwardRef(({ sectionNames, projectsList, sectionStyle, templateId = 'temp4' }, ref) => {
  const { updateProjects, setSelectedSection, setResumeData, selectedSection } = useResumeData();
  const entryRefs = useRef([]);
  
  const initialProjects = projectsList && projectsList.length > 0 
    ? projectsList.filter(project => 
        project && (project.title || project.description || project.technologiesUsed || project.url)
      )
    : [{ title: '', description: '', technologiesUsed: '', url: '' }];
  
  const [projects, setProjects] = useState(initialProjects);
  const [removed, setRemoved] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const mainBlue = '#23408e';
  const baseFontSize = sectionStyle?.fontSize || 14;

  useEffect(() => {
    const newProjects = projectsList && projectsList.length > 0 
      ? projectsList.filter(project => 
          project && (project.title || project.description || project.technologiesUsed || project.url)
        )
      : [{ title: '', description: '', technologiesUsed: '', url: '' }];
    setProjects(newProjects.length ? newProjects : [{ title: '', description: '', technologiesUsed: '', url: '' }]);
    setRemoved(false);
    setActiveIndex(-1);
  }, [projectsList]);

  const persist = useCallback((nextProjects) => {
    const filteredProjects = nextProjects.filter(project => 
      project && (project.title || project.description || project.technologiesUsed || project.url)
    );
    updateProjects(filteredProjects);
  }, [updateProjects]);

  const handleFieldBlur = (idx, fieldName) => {
    const el = entryRefs.current[idx]?.querySelector(`[data-field="${fieldName}"]`);
    if (!el) return;
    const text = el.textContent || '';
    setProjects((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], [fieldName]: text };
      persist(next);
      return next;
    });
  };

  const handleEntryClick = (idx, e) => {
    e.stopPropagation();
    setActiveIndex(idx);
    setSelectedSection('projects');
  };

  const addEntry = () => {
    if (removed) {
      setRemoved(false);
      const newProjects = [{ title: 'Project Title', description: '', technologiesUsed: '', url: '' }];
      setProjects(newProjects);
      persist(newProjects);
      setActiveIndex(0);
      return;
    }

    const updatedProjects = [...projects];
    updatedProjects.push({ title: 'Project Title', description: '', technologiesUsed: '', url: '' });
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

    if (activeIndex >= 0 && activeIndex < projects.length) {
      const updatedProjects = [...projects];
      updatedProjects.splice(activeIndex, 1);
      
      if (updatedProjects.length === 0) {
        setResumeData((resumeData) => {
          const { projects, ...restData } = resumeData;
          return restData;
        });
        setRemoved(true);
        return;
      }
      
      setProjects(updatedProjects);
      persist(updatedProjects);
      const newIndex = Math.max(0, Math.min(activeIndex, updatedProjects.length - 1));
      setActiveIndex(newIndex);
    }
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
      if (activeIndex >= 0 && entryRefs.current[activeIndex]) {
        return entryRefs.current[activeIndex];
      }
      return null;
    },
    entryRefs: entryRefs.current
  }), [activeIndex, projects, removed]);

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  if ((!projects || projects.length === 0) && selectedSection !== 'projects') {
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
        {sectionNames?.projects || 'PROJECTS'}
      </div>

      {/* Projects entries */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 8 }}>
        {projects.filter(project => project !== null && project !== undefined).map((project, idx) => (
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
            {/* Project Title and URL */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              marginBottom: '8px',
              flexWrap: 'wrap',
              gap: '8px',
            }}>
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
                  flex: '1 1 auto',
                }}
                data-placeholder="Project Title"
              >
                {project.title}
              </span>
              
              <span
                data-field="url"
                contentEditable
                suppressContentEditableWarning
                onBlur={() => handleFieldBlur(idx, 'url')}
                style={{
                  fontSize: baseFontSize - 1,
                  color: mainBlue,
                  fontFamily: 'Inter, Arial, sans-serif',
                  cursor: 'text',
                  outline: 'none',
                  border: 'none',
                  background: 'transparent',
                  padding: '2px 4px',
                  minWidth: '100px',
                  textDecoration: project.url ? 'underline' : 'none',
                  flexShrink: 0,
                }}
                data-placeholder="Project URL"
              >
                {project.url}
              </span>
            </div>
            
            {/* Technologies */}
            {project.technologiesUsed && (
              <div style={{ marginBottom: '8px' }}>
                <span
                  data-field="technologiesUsed"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={() => handleFieldBlur(idx, 'technologiesUsed')}
                  style={{
                    fontSize: baseFontSize - 1,
                    fontWeight: 500,
                    color: mainBlue,
                    fontFamily: 'Inter, Arial, sans-serif',
                    cursor: 'text',
                    outline: 'none',
                    border: 'none',
                    background: 'rgba(35,64,142,0.1)',
                    padding: '4px 8px',
                    borderRadius: 4,
                    display: 'inline-block',
                  }}
                  data-placeholder="Technologies used (e.g., React, Node.js, MongoDB)"
                >
                  {project.technologiesUsed}
                </span>
              </div>
            )}
            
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
                minHeight: '20px',
                textAlign: 'justify',
              }}
              data-placeholder="• Describe the project's purpose, your role, and key achievements..."
            >
              {project.description}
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

Projects.displayName = 'Temp4Projects';

export default Projects;