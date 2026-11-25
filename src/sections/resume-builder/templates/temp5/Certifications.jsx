import React, { useState, useEffect, useCallback, forwardRef, useImperativeHandle } from 'react';
import { Box } from '@mui/material';

const Certifications = forwardRef(({ certificationsList: certificationsData, sectionNames, sectionStyle, templateId = 'temp5', originalData }, ref) => {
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
          CERTIFICATIONS
        </Box>
        
        <Box sx={{ marginTop: '16px' }}>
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
        </Box>
      </Box>
    </Box>
  );
});

Certifications.displayName = 'Certifications';

export default Certifications;