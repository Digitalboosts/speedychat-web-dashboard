import React, { useState, useEffect, useCallback, forwardRef, useImperativeHandle } from 'react';
import { Box } from '@mui/material';

const SocialWorks = forwardRef(({ socialWorks: socialWorksData, sectionNames, sectionStyle, templateId = 'temp6', originalData }, ref) => {
  const [socialWorks, setSocialWorks] = useState([{ title: '', organization: '', position: '', startDate: '', endDate: '', description: '' }]);
  const [activeItem, setActiveItem] = useState(null);

  useEffect(() => {
    if (socialWorksData && socialWorksData.length > 0) {
      setSocialWorks(socialWorksData);
    }
  }, [socialWorksData]);

  const updateSocialWorks = useCallback((updatedSocialWorks) => {
    setSocialWorks(updatedSocialWorks);
    // Integration with resume data context would go here
  }, []);

  const addSocialWork = useCallback(() => {
    const newSocialWorks = [...socialWorks, { title: '', organization: '', position: '', startDate: '', endDate: '', description: '' }];
    updateSocialWorks(newSocialWorks);
  }, [socialWorks, updateSocialWorks]);

  const removeSocialWork = useCallback((index) => {
    if (socialWorks.length > 1) {
      const newSocialWorks = socialWorks.filter((_, i) => i !== index);
      updateSocialWorks(newSocialWorks);
      setActiveItem(null);
    }
  }, [socialWorks, updateSocialWorks]);

  const handleSocialWorkChange = useCallback((index, field, value) => {
    const newSocialWorks = [...socialWorks];
    newSocialWorks[index][field] = value;
    updateSocialWorks(newSocialWorks);
  }, [updateSocialWorks]);

  useImperativeHandle(ref, () => ({
    addItem: addSocialWork,
    removeItem: (index) => removeSocialWork(index),
    getData: () => socialWorks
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
          SOCIAL WORKS
        </Box>
        
        <Box sx={{ marginTop: '16px' }}>
          {socialWorks.map((socialWork, index) => (
            <Box 
              key={index}
              sx={{ 
                marginBottom: '20px',
                border: activeItem === index ? '1px dashed #ccc' : 'none',
                padding: activeItem === index ? '8px' : '0'
              }}
            >
              {/* Title and Organization */}
              <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: '4px' }}>
                <Box
                  contentEditable
                  suppressContentEditableWarning
                  onFocus={() => handleFocus(index)}
                  onBlur={handleBlur}
                  onInput={(e) => handleSocialWorkChange(index, 'title', e.target.textContent)}
                  sx={{
                    fontFamily: 'Arial, sans-serif',
                    fontSize: '14px',
                    color: '#333',
                    fontWeight: 'bold',
                    minHeight: '20px',
                    outline: 'none',
                    cursor: 'text',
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
                  {socialWork.title}
                </Box>
                
                {(socialWork.title || socialWork.organization) && (
                  <Box sx={{ margin: '0 8px', color: '#333', fontSize: '14px' }}>•</Box>
                )}
                
                <Box
                  contentEditable
                  suppressContentEditableWarning
                  onFocus={() => handleFocus(index)}
                  onBlur={handleBlur}
                  onInput={(e) => handleSocialWorkChange(index, 'organization', e.target.textContent)}
                  sx={{
                    fontFamily: 'Arial, sans-serif',
                    fontSize: '14px',
                    color: '#333',
                    minHeight: '20px',
                    outline: 'none',
                    cursor: 'text',
                    '&:focus': {
                      backgroundColor: '#f9f9f9'
                    },
                    '&:empty::before': {
                      content: '"Organization"',
                      color: '#999',
                      fontStyle: 'italic'
                    }
                  }}
                >
                  {socialWork.organization}
                </Box>
              </Box>

              {/* Position and Date Range */}
              <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                <Box
                  contentEditable
                  suppressContentEditableWarning
                  onFocus={() => handleFocus(index)}
                  onBlur={handleBlur}
                  onInput={(e) => handleSocialWorkChange(index, 'position', e.target.textContent)}
                  sx={{
                    fontFamily: 'Arial, sans-serif',
                    fontSize: '13px',
                    color: '#666',
                    minHeight: '18px',
                    outline: 'none',
                    cursor: 'text',
                    flex: 1,
                    '&:focus': {
                      backgroundColor: '#f9f9f9'
                    },
                    '&:empty::before': {
                      content: '"Role/Position"',
                      color: '#999',
                      fontStyle: 'italic'
                    }
                  }}
                >
                  {socialWork.position}
                </Box>
                
                <Box sx={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Box
                    contentEditable
                    suppressContentEditableWarning
                    onFocus={() => handleFocus(index)}
                    onBlur={handleBlur}
                    onInput={(e) => handleSocialWorkChange(index, 'startDate', e.target.textContent)}
                    sx={{
                      fontFamily: 'Arial, sans-serif',
                      fontSize: '13px',
                      color: '#666',
                      minHeight: '18px',
                      outline: 'none',
                      cursor: 'text',
                      minWidth: '60px',
                      '&:focus': {
                        backgroundColor: '#f9f9f9'
                      },
                      '&:empty::before': {
                        content: '"Start"',
                        color: '#999',
                        fontStyle: 'italic'
                      }
                    }}
                  >
                    {socialWork.startDate}
                  </Box>
                  
                  <Box sx={{ color: '#666', fontSize: '13px' }}>-</Box>
                  
                  <Box
                    contentEditable
                    suppressContentEditableWarning
                    onFocus={() => handleFocus(index)}
                    onBlur={handleBlur}
                    onInput={(e) => handleSocialWorkChange(index, 'endDate', e.target.textContent)}
                    sx={{
                      fontFamily: 'Arial, sans-serif',
                      fontSize: '13px',
                      color: '#666',
                      minHeight: '18px',
                      outline: 'none',
                      cursor: 'text',
                      minWidth: '60px',
                      '&:focus': {
                        backgroundColor: '#f9f9f9'
                      },
                      '&:empty::before': {
                        content: '"End"',
                        color: '#999',
                        fontStyle: 'italic'
                      }
                    }}
                  >
                    {socialWork.endDate}
                  </Box>
                </Box>
              </Box>

              {/* Description */}
              <Box
                contentEditable
                suppressContentEditableWarning
                onFocus={() => handleFocus(index)}
                onBlur={handleBlur}
                onInput={(e) => handleSocialWorkChange(index, 'description', e.target.textContent)}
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
                    content: '"Description of social work activities and impact..."',
                    color: '#999',
                    fontStyle: 'italic'
                  }
                }}
              >
                {socialWork.description}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
});

SocialWorks.displayName = 'Temp6SocialWorks';

export default SocialWorks;