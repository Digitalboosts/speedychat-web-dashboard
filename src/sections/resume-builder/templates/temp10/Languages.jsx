import React, { useState, useEffect, useCallback, forwardRef, useImperativeHandle } from 'react';
import { Box } from '@mui/material';
import { getTemplateConfig, mergeStyles } from '../configs/templateConfigs';

const Languages = forwardRef(({ languages: languagesList, sectionNames, sectionStyle, templateId = 'temp10', originalData }, ref) => {
  const [languages, setLanguages] = useState([{ language: '', proficiency: '' }]);
  const [activeItem, setActiveItem] = useState(null);

  useEffect(() => {
    if (languagesList && languagesList.length > 0) {
      setLanguages(languagesList);
    }
  }, [languagesList]);

  const updateLanguages = useCallback((updatedLanguages) => {
    setLanguages(updatedLanguages);
    // Integration with resume data context would go here
  }, []);

  const addLanguage = useCallback(() => {
    const newLanguages = [...languages, { language: '', proficiency: '' }];
    updateLanguages(newLanguages);
  }, [languages, updateLanguages]);

  const removeLanguage = useCallback((index) => {
    if (languages.length > 1) {
      const newLanguages = languages.filter((_, i) => i !== index);
      updateLanguages(newLanguages);
      setActiveItem(null);
    }
  }, [languages, updateLanguages]);

  const handleLanguageChange = useCallback((index, field, value) => {
    const newLanguages = [...languages];
    newLanguages[index][field] = value;
    updateLanguages(newLanguages);
  }, [updateLanguages]);

  useImperativeHandle(ref, () => ({
    addItem: addLanguage,
    removeItem: (index) => removeLanguage(index),
    getData: () => languages
  }));

  const handleFocus = (index) => {
    setActiveItem(index);
  };

  const handleBlur = () => {
    setActiveItem(null);
  };

  const config = getTemplateConfig(templateId, 'languages');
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
        data-placeholder="LANGUAGES"
      >
        {sectionNames?.languages || 'LANGUAGES'}
      </div>
      {config.header?.line && (
        <div style={mergeStyles(config.header.line.style, sectionStyle?.headerLineOverrides || {})} />
      )}
        
        <div style={{ marginTop: 16 }}>
          {languages.map((language, index) => (
            <Box 
              key={index}
              sx={{ 
                marginBottom: '12px',
                border: activeItem === index ? '1px dashed #ccc' : 'none',
                padding: activeItem === index ? '8px' : '0'
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Box
                  contentEditable
                  suppressContentEditableWarning
                  onFocus={() => handleFocus(index)}
                  onBlur={handleBlur}
                  onInput={(e) => handleLanguageChange(index, 'language', e.target.textContent)}
                  sx={{
                    fontFamily: 'Arial, sans-serif',
                    fontSize: '14px',
                    color: '#333',
                    fontWeight: 'bold',
                    minHeight: '20px',
                    outline: 'none',
                    cursor: 'text',
                    flex: '1',
                    '&:focus': {
                      backgroundColor: '#f9f9f9'
                    },
                    '&:empty::before': {
                      content: '"Language"',
                      color: '#999',
                      fontStyle: 'italic'
                    }
                  }}
                >
                  {language.language}
                </Box>
                
                <Box sx={{ color: '#333', fontSize: '14px' }}>•</Box>
                
                <Box
                  contentEditable
                  suppressContentEditableWarning
                  onFocus={() => handleFocus(index)}
                  onBlur={handleBlur}
                  onInput={(e) => handleLanguageChange(index, 'proficiency', e.target.textContent)}
                  sx={{
                    fontFamily: 'Arial, sans-serif',
                    fontSize: '14px',
                    color: '#333',
                    minHeight: '20px',
                    outline: 'none',
                    cursor: 'text',
                    flex: '1',
                    '&:focus': {
                      backgroundColor: '#f9f9f9'
                    },
                    '&:empty::before': {
                      content: '"Proficiency Level"',
                      color: '#999',
                      fontStyle: 'italic'
                    }
                  }}
                >
                  {language.proficiency}
                </Box>
              </Box>
            </Box>
          ))}
        </div>
    </section>
  );
});

Languages.displayName = 'Temp10Languages';

export default Languages;