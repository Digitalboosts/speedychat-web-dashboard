import React, { useState, useEffect, useCallback, forwardRef, useImperativeHandle } from 'react';
import { Box } from '@mui/material';
import { getTemplateConfig, mergeStyles } from '../configs/templateConfigs';

const ExtracurricularActivities = forwardRef(({ extracurricularActivities: activitiesData, sectionNames, sectionStyle, templateId = 'temp10', originalData }, ref) => {
  const [activities, setActivities] = useState([{ activity: '', organization: '', position: '', startDate: '', endDate: '', description: '' }]);
  const [activeItem, setActiveItem] = useState(null);

  useEffect(() => {
    if (activitiesData && activitiesData.length > 0) {
      setActivities(activitiesData);
    }
  }, [activitiesData]);

  const updateActivities = useCallback((updatedActivities) => {
    setActivities(updatedActivities);
    // Integration with resume data context would go here
  }, []);

  const addActivity = useCallback(() => {
    const newActivities = [...activities, { activity: '', organization: '', position: '', startDate: '', endDate: '', description: '' }];
    updateActivities(newActivities);
  }, [activities, updateActivities]);

  const removeActivity = useCallback((index) => {
    if (activities.length > 1) {
      const newActivities = activities.filter((_, i) => i !== index);
      updateActivities(newActivities);
      setActiveItem(null);
    }
  }, [activities, updateActivities]);

  const handleActivityChange = useCallback((index, field, value) => {
    const newActivities = [...activities];
    newActivities[index][field] = value;
    updateActivities(newActivities);
  }, [updateActivities]);

  useImperativeHandle(ref, () => ({
    addItem: addActivity,
    removeItem: (index) => removeActivity(index),
    getData: () => activities
  }));

  const handleFocus = (index) => {
    setActiveItem(index);
  };

  const handleBlur = () => {
    setActiveItem(null);
  };

  const config = getTemplateConfig(templateId, 'extracurricularActivities');
  const { header } = config;
  const headerStyle = mergeStyles(header.style, sectionStyle?.headerOverrides || {});

  return (
    <Box sx={{ marginBottom: '24px' }}>
      <Box sx={{ padding: '0 16px' }}>
        <div
          ref={null}
          contentEditable
          suppressContentEditableWarning
          style={headerStyle}
          data-placeholder="EXTRACURRICULAR ACTIVITIES"
        >
          {sectionNames?.extracurricularActivities || 'EXTRACURRICULAR ACTIVITIES'}
        </div>
        {config.header?.line && (
          <div style={mergeStyles(config.header.line.style, sectionStyle?.headerLineOverrides || {})} />
        )}
        
        <Box sx={{ marginTop: '16px' }}>
          {activities.map((activity, index) => (
            <Box 
              key={index}
              sx={{ 
                marginBottom: '20px',
                border: activeItem === index ? '1px dashed #ccc' : 'none',
                padding: activeItem === index ? '8px' : '0'
              }}
            >
              {/* Activity Name and Organization */}
              <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: '4px' }}>
                <Box
                  contentEditable
                  suppressContentEditableWarning
                  onFocus={() => handleFocus(index)}
                  onBlur={handleBlur}
                  onInput={(e) => handleActivityChange(index, 'activity', e.target.textContent)}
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
                      content: '"Activity Name"',
                      color: '#999',
                      fontStyle: 'italic'
                    }
                  }}
                >
                  {activity.activity}
                </Box>
                
                {(activity.activity || activity.organization) && (
                  <Box sx={{ margin: '0 8px', color: '#333', fontSize: '14px' }}>•</Box>
                )}
                
                <Box
                  contentEditable
                  suppressContentEditableWarning
                  onFocus={() => handleFocus(index)}
                  onBlur={handleBlur}
                  onInput={(e) => handleActivityChange(index, 'organization', e.target.textContent)}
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
                  {activity.organization}
                </Box>
              </Box>

              {/* Position and Date Range */}
              <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                <Box
                  contentEditable
                  suppressContentEditableWarning
                  onFocus={() => handleFocus(index)}
                  onBlur={handleBlur}
                  onInput={(e) => handleActivityChange(index, 'position', e.target.textContent)}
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
                      content: '"Position"',
                      color: '#999',
                      fontStyle: 'italic'
                    }
                  }}
                >
                  {activity.position}
                </Box>
                
                <Box sx={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Box
                    contentEditable
                    suppressContentEditableWarning
                    onFocus={() => handleFocus(index)}
                    onBlur={handleBlur}
                    onInput={(e) => handleActivityChange(index, 'startDate', e.target.textContent)}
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
                    {activity.startDate}
                  </Box>
                  
                  <Box sx={{ color: '#666', fontSize: '13px' }}>-</Box>
                  
                  <Box
                    contentEditable
                    suppressContentEditableWarning
                    onFocus={() => handleFocus(index)}
                    onBlur={handleBlur}
                    onInput={(e) => handleActivityChange(index, 'endDate', e.target.textContent)}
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
                    {activity.endDate}
                  </Box>
                </Box>
              </Box>

              {/* Description */}
              <Box
                contentEditable
                suppressContentEditableWarning
                onFocus={() => handleFocus(index)}
                onBlur={handleBlur}
                onInput={(e) => handleActivityChange(index, 'description', e.target.textContent)}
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
                    content: '"Description of activities and achievements..."',
                    color: '#999',
                    fontStyle: 'italic'
                  }
                }}
              >
                {activity.description}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
});

ExtracurricularActivities.displayName = 'Temp10ExtracurricularActivities';

export default ExtracurricularActivities;