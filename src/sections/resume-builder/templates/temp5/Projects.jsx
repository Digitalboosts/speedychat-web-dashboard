import React, { useState, useEffect, useCallback, forwardRef, useImperativeHandle } from 'react';
import { Box } from '@mui/material';

const Projects = forwardRef(({ projectsList: projectsData, sectionNames, sectionStyle, templateId = 'temp5', originalData }, ref) => {
  const [projects, setProjects] = useState([{ title: '', description: '', technologiesUsed: '', url: '' }]);
  const [activeItem, setActiveItem] = useState(null);

  useEffect(() => {
    if (projectsData && projectsData.length > 0) {
      setProjects(projectsData);
    }
  }, [projectsData]);

  const updateProjects = useCallback((updatedProjects) => {
    setProjects(updatedProjects);
    // Integration with resume data context would go here
  }, []);

  const addProject = useCallback(() => {
    const newProjects = [...projects, { title: '', description: '', technologiesUsed: '', url: '' }];
    updateProjects(newProjects);
  }, [projects, updateProjects]);

  const removeProject = useCallback((index) => {
    if (projects.length > 1) {
      const newProjects = projects.filter((_, i) => i !== index);
      updateProjects(newProjects);
      setActiveItem(null);
    }
  }, [projects, updateProjects]);

  const handleProjectChange = useCallback((index, field, value) => {
    const newProjects = [...projects];
    newProjects[index][field] = value;
    updateProjects(newProjects);
  }, [updateProjects]);

  useImperativeHandle(ref, () => ({
    addItem: addProject,
    removeItem: (index) => removeProject(index),
    getData: () => projects
  }));

  const handleFocus = (index) => {
    setActiveItem(index);
  };

  const handleBlur = () => {
    setActiveItem(null);
  };

  return (
    <Box sx={{ marginBottom: '24px' }}>
      <Box sx={{ padding: '0 16px' }}>
        <Box sx={{ 
          fontFamily: 'Arial, sans-serif',
          fontSize: '18px',
          fontWeight: 'bold',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          color: '#333',
          marginBottom: '8px',
          paddingBottom: '4px',
          borderBottom: '2px solid #333',
          textAlign: 'left'
        }}>
          PROJECTS
        </Box>
        
        <Box sx={{ marginTop: '16px' }}>
          {projects.map((project, index) => (
            <Box 
              key={index}
              sx={{ 
                marginBottom: '16px',
                border: activeItem === index ? '1px dashed #ccc' : 'none',
                padding: activeItem === index ? '8px' : '0'
              }}
            >
              {/* Project Title */}
              <Box
                contentEditable
                suppressContentEditableWarning
                onFocus={() => handleFocus(index)}
                onBlur={handleBlur}
                onInput={(e) => handleProjectChange(index, 'title', e.target.textContent)}
                sx={{
                  fontFamily: 'Arial, sans-serif',
                  fontSize: '14px',
                  color: '#333',
                  fontWeight: 'bold',
                  minHeight: '20px',
                  outline: 'none',
                  cursor: 'text',
                  marginBottom: '4px',
                  '&:focus': {
                    backgroundColor: '#f9f9f9'
                  },
                  '&:empty::before': {
                    content: '"Project Title"',
                    color: '#999',
                    fontStyle: 'italic'
                  }
                }}
              >
                {project.title}
              </Box>
              
              {/* Project Description */}
              <Box
                contentEditable
                suppressContentEditableWarning
                onFocus={() => handleFocus(index)}
                onBlur={handleBlur}
                onInput={(e) => handleProjectChange(index, 'description', e.target.textContent)}
                sx={{
                  fontFamily: 'Arial, sans-serif',
                  fontSize: '13px',
                  color: '#333',
                  lineHeight: '1.4',
                  minHeight: '20px',
                  outline: 'none',
                  cursor: 'text',
                  '&:focus': {
                    backgroundColor: '#f9f9f9'
                  },
                  '&:empty::before': {
                    content: '"Project description..."',
                    color: '#999',
                    fontStyle: 'italic'
                  }
                }}
              >
                {project.description}
              </Box>
              
              {/* Technologies Used */}
              <Box sx={{ marginTop: '8px' }}>
                <Box
                  contentEditable
                  suppressContentEditableWarning
                  onFocus={() => handleFocus(index)}
                  onBlur={handleBlur}
                  onInput={(e) => handleProjectChange(index, 'technologiesUsed', e.target.textContent)}
                  sx={{
                    fontFamily: 'Arial, sans-serif',
                    fontSize: '13px',
                    color: '#666',
                    minHeight: '18px',
                    outline: 'none',
                    cursor: 'text',
                    '&:focus': {
                      backgroundColor: '#f9f9f9'
                    },
                    '&:empty::before': {
                      content: '"Technologies Used"',
                      color: '#999',
                      fontStyle: 'italic'
                    }
                  }}
                >
                  {project.technologiesUsed}
                </Box>
              </Box>
              
              {/* Project URL */}
              <Box sx={{ marginTop: '8px' }}>
                <Box
                  contentEditable
                  suppressContentEditableWarning
                  onFocus={() => handleFocus(index)}
                  onBlur={handleBlur}
                  onInput={(e) => handleProjectChange(index, 'url', e.target.textContent)}
                  sx={{
                    fontFamily: 'Arial, sans-serif',
                    fontSize: '13px',
                    color: '#666',
                    minHeight: '18px',
                    outline: 'none',
                    cursor: 'text',
                    '&:focus': {
                      backgroundColor: '#f9f9f9'
                    },
                    '&:empty::before': {
                      content: '"Project URL"',
                      color: '#999',
                      fontStyle: 'italic'
                    }
                  }}
                >
                  {project.url}
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
});

Projects.displayName = 'Projects';

export default Projects;