import React, { useState, useEffect, useCallback, forwardRef, useImperativeHandle } from 'react';
import { Box } from '@mui/material';

const Languages = forwardRef(({ languages: languagesList, sectionNames, sectionStyle, templateId = 'temp5', originalData }, ref) => {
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
          LANGUAGES
        </Box>
        
        <Box sx={{ marginTop: '16px' }}>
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
        </Box>
      </Box>
    </Box>
  );
});

Languages.displayName = 'Languages';

export default Languages;