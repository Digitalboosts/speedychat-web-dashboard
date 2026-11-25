import React, { useState, useEffect, useCallback, forwardRef, useImperativeHandle } from 'react';
import { Box } from '@mui/material';
import { getTemplateConfig, mergeStyles } from '../configs/templateConfigs';

const Interests = forwardRef(({ interestsList: interestsData, sectionNames, sectionStyle, templateId = 'temp10', originalData }, ref) => {
  const [interests, setInterests] = useState(['']);
  const [activeItem, setActiveItem] = useState(null);

  useEffect(() => {
    if (interestsData && interestsData.length > 0) {
      setInterests(interestsData);
    }
  }, [interestsData]);

  const updateInterests = useCallback((updatedInterests) => {
    setInterests(updatedInterests);
    // Integration with resume data context would go here
  }, []);

  const addInterest = useCallback(() => {
    const newInterests = [...interests, ''];
    updateInterests(newInterests);
  }, [interests, updateInterests]);

  const removeInterest = useCallback((index) => {
    if (interests.length > 1) {
      const newInterests = interests.filter((_, i) => i !== index);
      updateInterests(newInterests);
      setActiveItem(null);
    }
  }, [interests, updateInterests]);

  const handleInterestChange = useCallback((index, value) => {
    const newInterests = [...interests];
    newInterests[index] = value;
    updateInterests(newInterests);
  }, [updateInterests]);

  useImperativeHandle(ref, () => ({
    addItem: addInterest,
    removeItem: (index) => removeInterest(index),
    getData: () => interests
  }));

  const handleFocus = (index) => {
    setActiveItem(index);
  };

  const handleBlur = () => {
    setActiveItem(null);
  };

  const config = getTemplateConfig(templateId, 'interests');
  const { header } = config;
  const headerStyle = mergeStyles(header.style, sectionStyle?.headerOverrides || {});

  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        backgroundColor: 'transparent',
        marginBottom: 30
      }}
    >
      <div
        ref={null}
        contentEditable
        suppressContentEditableWarning
        style={headerStyle}
        data-placeholder="INTERESTS"
      >
        {sectionNames?.interests || 'INTERESTS'}
      </div>
      {config.header?.line && (
        <div style={mergeStyles(config.header.line.style, sectionStyle?.headerLineOverrides || {})} />
      )}
        
        <div style={{ 
          marginTop: 16,
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          {interests.map((interest, index) => (
            <Box 
              key={index}
              sx={{ 
                border: activeItem === index ? '1px dashed #ccc' : 'none',
                padding: activeItem === index ? '4px' : '0'
              }}
            >
              <Box
                contentEditable
                suppressContentEditableWarning
                onFocus={() => handleFocus(index)}
                onBlur={handleBlur}
                onInput={(e) => handleInterestChange(index, e.target.textContent)}
                sx={{
                  fontFamily: 'Arial, sans-serif',
                  fontSize: '14px',
                  color: '#333',
                  minHeight: '20px',
                  outline: 'none',
                  cursor: 'text',
                  display: 'inline-block',
                  minWidth: '60px',
                  '&:focus': {
                    backgroundColor: '#f9f9f9'
                  },
                  '&:empty::before': {
                    content: '"Interest"',
                    color: '#999',
                    fontStyle: 'italic'
                  }
                }}
              >
                {interest}
              </Box>
            </Box>
          ))}
        </div>
    </section>
  );
});

Interests.displayName = 'Temp10Interests';

export default Interests;