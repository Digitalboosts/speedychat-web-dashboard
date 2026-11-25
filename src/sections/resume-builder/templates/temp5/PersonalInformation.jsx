import React, { forwardRef, useRef } from 'react';
import { logger } from 'src/utils/logger';
import { useResumeData } from '../../context/ResumeContext';

const PersonalInformation = forwardRef(({
    personalInformation,
    image,
    templateId,
    sectionStyle,
    onImageUpload,
    onImageClick,
    fileInputRef
}, ref) => {

    const { updatePersonalInformation, updateField, resumeData, setSelectedSection } = useResumeData();

    const persist = (updatedPersonalInfo) => {
        if (typeof updatePersonalInformation === 'function') {
            updatePersonalInformation(updatedPersonalInfo);
        }
    };

    const handleFieldBlur = (field, e) => {
        const newValue = e.target.textContent?.trim() || '';
        const updated = { ...(personalInformation || {}), [field]: newValue };
        persist(updated);
    };

    const baseFontSize = sectionStyle?.fontSize || 14;

    return (
        <div style={{
            textAlign: 'center',
            // marginBottom: 24,
            fontFamily: 'Arial, sans-serif',
            color: '#333',
            paddingBottom: 10,
            borderBottom: '2px solid #333'
        }}>
            {/* Name - large and prominent */}
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'baseline',
                gap: 8,
                marginBottom: 8
            }}>
                <span
                    contentEditable={true}
                    suppressContentEditableWarning
                    spellCheck={false}
                    onBlur={(e) => handleFieldBlur('firstName', e)}
                    data-placeholder="FIRST"
                    style={{
                        outline: 'none',
                        minHeight: '1em',
                        fontFamily: 'Arial, sans-serif',
                        fontSize: 32,
                        fontWeight: 700,
                        textAlign: 'center',
                        color: '#333',
                        textTransform: 'uppercase',
                        letterSpacing: 2,
                    }}
                >
                    {personalInformation?.firstName || ''}
                </span>
                <span
                    contentEditable={true}
                    suppressContentEditableWarning
                    spellCheck={false}
                    onBlur={(e) => handleFieldBlur('lastName', e)}
                    data-placeholder="LAST"
                    style={{
                        outline: 'none',
                        minHeight: '1em',
                        fontFamily: 'Arial, sans-serif',
                        fontSize: 32,
                        fontWeight: 700,
                        textAlign: 'center',
                        color: '#333',
                        textTransform: 'uppercase',
                        letterSpacing: 2,
                    }}
                >
                    {personalInformation?.lastName || ''}
                </span>
            </div>

            {/* Job Title */}
            <div style={{ marginBottom: 16 }}>
                <span
                    contentEditable={true}
                    suppressContentEditableWarning
                    spellCheck={false}
                    onBlur={(e) => handleFieldBlur('position', e)}
                    data-placeholder="JOB TITLE"
                    style={{
                        outline: 'none',
                        minHeight: '1em',
                        fontFamily: 'Arial, sans-serif',
                        fontSize: 18,
                        fontWeight: 400,
                        textAlign: 'center',
                        color: '#333',
                        textTransform: 'uppercase',
                        letterSpacing: 1,
                    }}
                >
                    {personalInformation?.position || ''}
                </span>
            </div>

            {/* Contact Information: inline values separated by '|' (no keys/labels) */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, width: '100%', margin: '12px auto 0', fontSize: baseFontSize, color: '#333', lineHeight: 1.4, borderTop: '2px solid #333', paddingTop: 10, flexWrap: 'wrap' }}>
                {
                    [
                        { key: 'phone', label: 'Phone' },
                        { key: 'email', label: 'Email' },
                        { key: 'address', label: 'Address' },
                        { key: 'linkedin', label: 'LinkedIn' },
                        { key: 'github', label: 'GitHub' },
                        { key: 'portfolio', label: 'Portfolio' }
                    ].map((f, idx, arr) => {
                        const value = (personalInformation && (personalInformation[f.key] || personalInformation[f.key.toLowerCase()])) || '';
                        return (
                            <React.Fragment key={f.key}>
                                <span
                                    contentEditable={true}
                                    suppressContentEditableWarning
                                    spellCheck={false}
                                    onBlur={(e) => handleFieldBlur(f.key, e)}
                                    data-placeholder={f.label}
                                    style={{
                                        outline: 'none',
                                        color: '#333',
                                        minHeight: '1em',
                                        cursor: 'text',
                                        display: 'inline-block',
                                        padding: '2px 6px'
                                    }}
                                >
                                    {value}
                                </span>
                                {idx < arr.length - 1 && (
                                    <span style={{ color: '#666', userSelect: 'none' }}>|</span>
                                )}
                            </React.Fragment>
                        );
                    })
                }
            </div>

            {/* Placeholder styling */}
            <style>{`
                [data-placeholder]:empty:before { 
                    content: attr(data-placeholder); 
                    color: #888; 
                    pointer-events: none; 
                    font-style: italic;
                }
            `}</style>
        </div>
    );
});

PersonalInformation.displayName = 'Temp5PersonalInformation';

export default PersonalInformation;