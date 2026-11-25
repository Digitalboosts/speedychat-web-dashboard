import React, { useState, useEffect, useCallback, forwardRef, useImperativeHandle } from 'react';
import { Box } from '@mui/material';
import { getTemplateConfig, mergeStyles } from '../configs/templateConfigs';

const References = forwardRef(({ references: referencesList, sectionNames, sectionStyle, templateId = 'temp10', originalData }, ref) => {
  const [references, setReferences] = useState([{ name: '', position: '', company: '', contact: '' }]);
  const [activeItem, setActiveItem] = useState(null);

  useEffect(() => {
    if (referencesList && referencesList.length > 0) {
      setReferences(referencesList);
    }
  }, [referencesList]);

  const updateReferences = useCallback((updatedReferences) => {
    setReferences(updatedReferences);
    // Integration with resume data context would go here
  }, []);

  const addReference = useCallback(() => {
    const newReferences = [...references, { name: '', position: '', company: '', contact: '' }];
    updateReferences(newReferences);
  }, [references, updateReferences]);

  const removeReference = useCallback((index) => {
    if (references.length > 1) {
      const newReferences = references.filter((_, i) => i !== index);
      updateReferences(newReferences);
      setActiveItem(null);
    }
  }, [references, updateReferences]);

  const handleReferenceChange = useCallback((index, field, value) => {
    const newReferences = [...references];
    newReferences[index][field] = value;
    updateReferences(newReferences);
  }, [updateReferences]);

  useImperativeHandle(ref, () => ({
    addItem: addReference,
    removeItem: (index) => removeReference(index),
    getData: () => references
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
          {(() => {
            const config = getTemplateConfig(templateId, 'references');
            const header = config.header || {};
            const headerStyle = mergeStyles(header.style, sectionStyle?.headerOverrides || {});
            return (
              <>
                <div
                  ref={null}
                  contentEditable
                  suppressContentEditableWarning
                  style={headerStyle}
                  data-placeholder="REFERENCES"
                >
                  {sectionNames?.references || 'REFERENCES'}
                </div>
                {config.header?.line && (
                  <div style={mergeStyles(config.header.line.style, sectionStyle?.headerLineOverrides || {})} />
                )}
              </>
            );
          })()}
        
        <Box sx={{ marginTop: '16px' }}>
          {references.map((reference, index) => (
            <Box 
              key={index}
              sx={{ 
                marginBottom: '20px',
                border: activeItem === index ? '1px dashed #ccc' : 'none',
                padding: activeItem === index ? '8px' : '0'
              }}
            >
              {/* Name */}
              <Box
                contentEditable
                suppressContentEditableWarning
                onFocus={() => handleFocus(index)}
                onBlur={handleBlur}
                onInput={(e) => handleReferenceChange(index, 'name', e.target.textContent)}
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
                    content: '"Reference Name"',
                    color: '#999',
                    fontStyle: 'italic'
                  }
                }}
              >
                {reference.name}
              </Box>

              {/* Position and Company */}
              <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: '4px' }}>
                <Box
                  contentEditable
                  suppressContentEditableWarning
                  onFocus={() => handleFocus(index)}
                  onBlur={handleBlur}
                  onInput={(e) => handleReferenceChange(index, 'position', e.target.textContent)}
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
                      content: '"Position"',
                      color: '#999',
                      fontStyle: 'italic'
                    }
                  }}
                >
                  {reference.position}
                </Box>
                
                {(reference.position || reference.company) && (
                  <Box sx={{ margin: '0 8px', color: '#666', fontSize: '13px' }}>•</Box>
                )}
                
                <Box
                  contentEditable
                  suppressContentEditableWarning
                  onFocus={() => handleFocus(index)}
                  onBlur={handleBlur}
                  onInput={(e) => handleReferenceChange(index, 'company', e.target.textContent)}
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
                      content: '"Company"',
                      color: '#999',
                      fontStyle: 'italic'
                    }
                  }}
                >
                  {reference.company}
                </Box>
              </Box>

              {/* Contact Information */}
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Box
                  contentEditable
                  suppressContentEditableWarning
                  onFocus={() => handleFocus(index)}
                  onBlur={handleBlur}
                  onInput={(e) => handleReferenceChange(index, 'contact', e.target.textContent)}
                  sx={{
                    fontFamily: 'Arial, sans-serif',
                    fontSize: '13px',
                    color: '#333',
                    minHeight: '18px',
                    outline: 'none',
                    cursor: 'text',
                    '&:focus': {
                      backgroundColor: '#f9f9f9'
                    },
                    '&:empty::before': {
                      content: '"Email or Phone"',
                      color: '#999',
                      fontStyle: 'italic'
                    }
                  }}
                >
                  {reference.contact}
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
});

References.displayName = 'Temp10References';

export default References;