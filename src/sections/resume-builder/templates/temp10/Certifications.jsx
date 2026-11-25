import React, { useState, useEffect, useCallback, forwardRef, useImperativeHandle } from 'react';
import { Box } from '@mui/material';
import { getTemplateConfig, mergeStyles } from '../configs/templateConfigs';

const Certifications = forwardRef(({ certificationsList: certificationsData, sectionNames, sectionStyle, templateId = 'temp10', originalData }, ref) => {
  const [certifications, setCertifications] = useState([{ name: '', authority: '', date: '', description: '' }]);
  const [activeItem, setActiveItem] = useState(null);

  useEffect(() => {
    if (certificationsData && certificationsData.length > 0) {
      setCertifications(certificationsData);
    }
  }, [certificationsData]);

  const updateCertifications = useCallback((updatedCertifications) => {
    setCertifications(updatedCertifications);
    // Integration with resume data context would go here
  }, []);

  const addCertification = useCallback(() => {
    const newCertifications = [...certifications, { name: '', authority: '', date: '', description: '' }];
    updateCertifications(newCertifications);
  }, [certifications, updateCertifications]);

  const removeCertification = useCallback((index) => {
    if (certifications.length > 1) {
      const newCertifications = certifications.filter((_, i) => i !== index);
      updateCertifications(newCertifications);
      setActiveItem(null);
    }
  }, [certifications, updateCertifications]);

  const handleCertificationChange = useCallback((index, field, value) => {
    const newCertifications = [...certifications];
    newCertifications[index][field] = value;
    updateCertifications(newCertifications);
  }, [updateCertifications]);

  useImperativeHandle(ref, () => ({
    addItem: addCertification,
    removeItem: (index) => removeCertification(index),
    getData: () => certifications
  }));

  const handleFocus = (index) => {
    setActiveItem(index);
  };

  const handleBlur = () => {
    setActiveItem(null);
  };

  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        backgroundColor: 'transparent',
        marginBottom: 30
      }}
    >
      {/* header via template config */}
      {(() => {
        const config = getTemplateConfig(templateId, 'certifications');
        const header = config.header || {};
        const headerStyle = mergeStyles(header.style, sectionStyle?.headerOverrides || {});
        return (
          <>
            <div
              ref={null}
              contentEditable
              suppressContentEditableWarning
              style={headerStyle}
              data-placeholder="CERTIFICATIONS"
            >
              {sectionNames?.certifications || 'CERTIFICATIONS'}
            </div>
            {config.header?.line && (
              <div style={mergeStyles(config.header.line.style, sectionStyle?.headerLineOverrides || {})} />
            )}
          </>
        );
      })()}
        
        <div style={{ marginTop: 16 }}>
          {certifications.map((certification, index) => (
            <Box 
              key={index}
              sx={{ 
                marginBottom: '16px',
                border: activeItem === index ? '1px dashed #ccc' : 'none',
                padding: activeItem === index ? '8px' : '0'
              }}
            >
              {/* Certification Name and Issuer */}
              <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: '4px' }}>
                <Box
                  contentEditable
                  suppressContentEditableWarning
                  onFocus={() => handleFocus(index)}
                  onBlur={handleBlur}
                  onInput={(e) => handleCertificationChange(index, 'name', e.target.textContent)}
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
                      content: '"Certification Name"',
                      color: '#999',
                      fontStyle: 'italic'
                    }
                  }}
                >
                  {certification.name}
                </Box>
                
                {(certification.name || certification.issuer) && (
                  <Box sx={{ margin: '0 8px', color: '#333', fontSize: '14px' }}>•</Box>
                )}
                
                <Box
                  contentEditable
                  suppressContentEditableWarning
                  onFocus={() => handleFocus(index)}
                  onBlur={handleBlur}
                  onInput={(e) => handleCertificationChange(index, 'issuer', e.target.textContent)}
                  sx={{
                    fontFamily: 'Arial, sans-serif',
                    fontSize: '14px',
                    color: '#333',
                    minHeight: '20px',
                    outline: 'none',
                    cursor: 'text',
                    flex: 1,
                    '&:focus': {
                      backgroundColor: '#f9f9f9'
                    },
                    '&:empty::before': {
                      content: '"Issuing Organization"',
                      color: '#999',
                      fontStyle: 'italic'
                    }
                  }}
                >
                  {certification.issuer}
                </Box>
                
                {/* Date */}
                <Box
                  contentEditable
                  suppressContentEditableWarning
                  onFocus={() => handleFocus(index)}
                  onBlur={handleBlur}
                  onInput={(e) => handleCertificationChange(index, 'date', e.target.textContent)}
                  sx={{
                    fontFamily: 'Arial, sans-serif',
                    fontSize: '13px',
                    color: '#666',
                    minHeight: '18px',
                    outline: 'none',
                    cursor: 'text',
                    minWidth: '80px',
                    textAlign: 'right',
                    '&:focus': {
                      backgroundColor: '#f9f9f9'
                    },
                    '&:empty::before': {
                      content: '"Date"',
                      color: '#999',
                      fontStyle: 'italic'
                    }
                  }}
                >
                  {certification.date}
                </Box>
              </Box>

              {/* Description */}
              <Box
                contentEditable
                suppressContentEditableWarning
                onFocus={() => handleFocus(index)}
                onBlur={handleBlur}
                onInput={(e) => handleCertificationChange(index, 'description', e.target.textContent)}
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
                    content: '"Certification description or key skills gained..."',
                    color: '#999',
                    fontStyle: 'italic'
                  }
                }}
              >
                {certification.description}
              </Box>
            </Box>
          ))}
        </div>
    </section>
  );
});

Certifications.displayName = 'Temp10Certifications';

export default Certifications;