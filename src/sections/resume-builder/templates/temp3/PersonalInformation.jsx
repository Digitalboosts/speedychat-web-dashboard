import React, { forwardRef } from 'react';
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

    // Extract style props with defaults
    const nameStyle = sectionStyle?.nameStyle || {
        fontFamily: 'Arial, sans-serif',
        fontSize: 36,
        fontWeight: 900,
        color: '#000',
        letterSpacing: 1,
        textAlign: 'center',
        marginBottom: 6
    };

    const jobTitleStyle = sectionStyle?.jobTitleStyle || {
        fontFamily: 'Arial, sans-serif',
        fontSize: 18,
        color: '#000',
        fontWeight: 400,
        textAlign: 'center',
        marginBottom: 16
    };
    logger.log("personalinformation:", personalInformation)
    return (
        <div style={{ textAlign: 'left', marginBottom: 20, fontFamily: 'Arial, sans-serif', color: sectionStyle?.color || '#000' }}>
            {/* Name and position stacked, left-aligned */}
            <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>

                <div style={{ display: 'flex', gap: 8, alignItems: 'baseline', flex: '0 0 70%', width: '70%' }}>
                    <span
                        contentEditable={true}
                        suppressContentEditableWarning
                        spellCheck={false}
                        onBlur={(e) => handleFieldBlur('firstName', e)}
                        data-placeholder="First Name"
                        style={{
                            outline: 'none',
                            minHeight: '1em',
                            ...nameStyle,
                            fontFamily: 'Arial, sans-serif',
                            fontSize: 36,
                            fontWeight: 900,
                            textAlign: 'left'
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
                            ...nameStyle,
                            fontFamily: 'Arial, sans-serif',
                            fontSize: 36,
                            fontWeight: 900,
                            textAlign: 'left'
                        }}
                    >
                        {personalInformation?.lastName || ''}
                    </span>
                </div>

                {/* Job Title */}
                <div style={{ flex: '0 0 40%', width: '30%' }}>
                    <span
                        contentEditable={true}
                        suppressContentEditableWarning
                        spellCheck={false}
                        onBlur={(e) => handleFieldBlur('position', e)}
                        data-placeholder="Position / Job Title"
                        style={{
                            outline: 'none',
                            minHeight: '1em',
                            ...jobTitleStyle,
                            fontFamily: 'Arial, sans-serif',
                            fontSize: 18,
                            textAlign: 'left'
                        }}
                    >
                        {personalInformation?.position || ''}
                    </span>
                </div>
            </div>
            {/* Contact row: left label fixed (20%), right area is a 2-column grid that fills left->right, top->down */}
            <div style={{ marginTop: 14 }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    fontSize: (sectionStyle?.fontSize || 12) - 1,
                    color: '#666',
                    marginBottom: 0,
                    fontWeight: 400,
                    width: '100%',
                    boxSizing: 'border-box',
                    gap: 12
                }}>
                    <div style={{ flex: '0 0 20%', width: '20%', textAlign: 'left' }}>
                        <div style={{ fontWeight: 700, color: '#000', marginBottom: 6 }}>CONTACT</div>
                    </div>

                    {/* Right area: two-column grid for contact fields */}
                    <div style={{ flex: '1 1 80%', width: '80%' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                                {
                                    // Define order of contact fields and support alternate casing/keys
                                    [
                                        { key: 'phone', label: 'Phone' },
                                        { key: 'email', label: 'Email' },
                                        { key: 'address', label: 'Address' },
                                        { key: 'linkedin', label: 'LinkedIn' },
                                        { key: 'GitHub', label: 'GitHub' },
                                        { key: 'Portfolio', label: 'Portfolio', altKey: 'portfolio' }
                                    ].map((f) => {
                                        const value = (personalInformation && (personalInformation[f.key] || (f.altKey && personalInformation[f.altKey]))) || '';
                                        return (
                                            <div key={f.key} style={{ textAlign: 'left', minHeight: 20 }}>
                                                <div style={{ fontWeight: 900, display: 'inline-block', marginRight: 6 }}>{f.label}:</div>
                                                <span
                                                    contentEditable={true}
                                                    suppressContentEditableWarning
                                                    spellCheck={false}
                                                    onBlur={(e) => handleFieldBlur(f.key === 'Portfolio' && f.altKey ? f.altKey : f.key, e)}
                                                    data-placeholder={f.label}
                                                    style={{
                                                        outline: 'none',
                                                        color: '#333',
                                                        minHeight: '1em',
                                                        display: 'inline-block'
                                                    }}
                                                >
                                                    {value}
                                                </span>
                                            </div>
                                        );
                                    })
                                }
                        </div>
                    </div>
                </div>
            </div>

            {/* Hidden file input for image upload */}
        </div>
    );
});

PersonalInformation.displayName = 'PersonalInformation';

export default PersonalInformation;