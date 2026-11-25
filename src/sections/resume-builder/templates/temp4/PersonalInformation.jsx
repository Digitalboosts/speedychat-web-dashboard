import React, { forwardRef } from 'react';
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

    const { updatePersonalInformation } = useResumeData();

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
    const mainBlue = '#23408e';

    return (
        <div style={{ 
            textAlign: 'left', 
            marginBottom: 20, 
            fontFamily: 'Montserrat, Arial, sans-serif', 
            color: mainBlue 
        }}>
            {/* Name and position */}
            <div style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'baseline', marginBottom: 8 }}>
                    <span
                        contentEditable={true}
                        suppressContentEditableWarning
                        spellCheck={false}
                        onBlur={(e) => handleFieldBlur('firstName', e)}
                        data-placeholder="First Name"
                        style={{
                            outline: 'none',
                            minHeight: '1em',
                            fontFamily: 'Montserrat, Arial, sans-serif',
                            fontSize: 28,
                            fontWeight: 700,
                            textAlign: 'left',
                            color: mainBlue
                        }}
                    >
                        {personalInformation?.firstName || ''}
                    </span>
                    <span
                        contentEditable={true}
                        suppressContentEditableWarning
                        spellCheck={false}
                        onBlur={(e) => handleFieldBlur('lastName', e)}
                        data-placeholder="Last Name"
                        style={{
                            outline: 'none',
                            minHeight: '1em',
                            fontFamily: 'Montserrat, Arial, sans-serif',
                            fontSize: 28,
                            fontWeight: 700,
                            textAlign: 'left',
                            color: mainBlue
                        }}
                    >
                        {personalInformation?.lastName || ''}
                    </span>
                </div>

                {/* Job Title */}
                <div>
                    <span
                        contentEditable={true}
                        suppressContentEditableWarning
                        spellCheck={false}
                        onBlur={(e) => handleFieldBlur('position', e)}
                        data-placeholder="Position / Job Title"
                        style={{
                            outline: 'none',
                            minHeight: '1em',
                            fontFamily: 'Inter, Arial, sans-serif',
                            fontSize: baseFontSize + 2,
                            fontWeight: 500,
                            textAlign: 'left',
                            color: mainBlue
                        }}
                    >
                        {personalInformation?.position || ''}
                    </span>
                </div>
            </div>

            {/* Contact information: inline values separated by '|' (no labels) */}
            <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'flex-start',
                gap: 12,
                fontSize: baseFontSize,
                color: mainBlue,
                marginBottom: 8,
                marginTop: 8,
                fontWeight: 500,
                alignItems: 'center'
            }}>
                {
                    [
                        { key: 'address', label: 'Address' },
                        { key: 'phone', label: 'Phone' },
                        { key: 'email', label: 'Email' },
                        { key: 'linkedin', label: 'LinkedIn' },
                        { key: 'github', label: 'GitHub' },
                        { key: 'portfolio', label: 'Portfolio', altKey: 'website' }
                    ].map((f, idx, arr) => {
                        const value = (personalInformation && (personalInformation[f.key] || (f.altKey && personalInformation[f.altKey]))) || '';
                        // Only render items that have a value or allow editing (show placeholder)
                        return (
                            <React.Fragment key={f.key}>
                                <span
                                    contentEditable={true}
                                    suppressContentEditableWarning
                                    spellCheck={false}
                                    onBlur={(e) => handleFieldBlur(f.key === 'portfolio' && f.altKey && !personalInformation?.portfolio ? f.altKey : f.key, e)}
                                    data-placeholder={f.label}
                                    style={{
                                        outline: 'none',
                                        color: mainBlue,
                                        minHeight: '1em',
                                        cursor: 'text',
                                        display: 'inline-block',
                                        padding: '2px 6px'
                                    }}
                                >
                                    {value}
                                </span>
                                {idx < arr.length - 1 && (
                                    <span style={{ color: '#6d7aa0', userSelect: 'none' }}>|</span>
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

PersonalInformation.displayName = 'Temp4PersonalInformation';

export default PersonalInformation;