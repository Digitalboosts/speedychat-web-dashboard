import React, {
    forwardRef,
    useRef,
    useState,
    useEffect,
    useCallback,
    useImperativeHandle
} from 'react';
import { useResumeData } from '../../context/ResumeContext';
import { Box } from '@mui/material';
import SectionWrapper from '../../components/SectionWrapper';
import DateRangeDisplay from 'src/components/DatePicker/DateRangeDisplay';

const Certifications = forwardRef(({ sectionNames, certificationsList, sectionStyle, templateId = 'temp8' }, ref) => {
    const { updateCertifications, setSelectedSection, setResumeData, selectedSection, updateField, resumeData } = useResumeData();
    
    // Section settings for field visibility
    const sectionSettings = resumeData?.certificationsSectionSettings || {
        showName: true,
        showAuthority: true,
        showDate: true,
        showDescription: true,
    };
    const entryRefs = useRef([]);
    const headingRef = useRef(null);
    const initialCertifications = certificationsList && certificationsList.length > 0
        ? certificationsList.map(cert => ({
            ...cert,
            startDate: cert.startDate || '',
            endDate: cert.endDate || '',
            isPresent: cert.isPresent || false
        })).filter(cert =>
            cert && (cert.name || cert.authority || cert.date || cert.description || cert.startDate || cert.endDate)
        )
        : [{ name: '', authority: '', date: '', startDate: '', endDate: '', isPresent: false, description: '' }];

    const [certifications, setCertifications] = useState(initialCertifications);
    const [removed, setRemoved] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);

    useEffect(() => {
        const newCertifications = certificationsList && certificationsList.length > 0
            ? certificationsList.map(cert => ({
                ...cert,
                startDate: cert.startDate || '',
                endDate: cert.endDate || '',
                isPresent: cert.isPresent || false
            })).filter(cert =>
                cert && (cert.name || cert.authority || cert.date || cert.description || cert.startDate || cert.endDate)
            )
            : [{ name: '', authority: '', date: '', startDate: '', endDate: '', isPresent: false, description: '' }];
        setCertifications(newCertifications.length ? newCertifications : [{ name: '', authority: '', date: '', startDate: '', endDate: '', isPresent: false, description: '' }]);
        setRemoved(false);
        setActiveIndex(-1);
    }, [certificationsList]);

    useEffect(() => {
        if (selectedSection !== 'certifications') {
            setActiveIndex(-1);
        }
    }, [selectedSection]);

    const persist = useCallback((nextCertifications) => {
        const filteredCertifications = nextCertifications.filter(cert =>
            cert && (cert.name || cert.authority || cert.date || cert.description || cert.startDate || cert.endDate)
        );
        updateCertifications(filteredCertifications);
    }, [updateCertifications]);

    const handleFieldBlur = (idx, fieldName) => {
        const el = entryRefs.current[idx]?.querySelector(`[data-field="${fieldName}"]`);
        if (!el) return;
        const text = el.textContent || '';
        
        // Clear the element if it's empty to show placeholder
        if (!text.trim()) {
            el.innerHTML = '';
        }
        
        setCertifications((prev) => {
            const next = [...prev];
            next[idx] = { ...next[idx], [fieldName]: text.trim() };
            persist(next);
            return next;
        });
    };

    const handleFieldInput = (idx, fieldName, e) => {
        const text = e.target.textContent || '';
        
        // Clear the element if it's empty to show placeholder immediately
        if (!text.trim()) {
            e.target.innerHTML = '';
        }
        // Don't update state during input to avoid cursor jumping
        // State will be updated on blur
    };

    const handleEntryClick = (idx, e) => {
        e.stopPropagation();
        setActiveIndex(idx);
        setSelectedSection('certifications');
    };

    const handleSectionHeadingClick = (e) => {
        e.stopPropagation();
        setActiveIndex(-1);
        setSelectedSection('certifications');
    };

    const handleSectionHeadingBlur = (e) => {
        const newHeading = e.target.textContent || e.target.innerHTML;
        const currentSectionNames = resumeData?.sectionName || {};
        const updatedSectionNames = {
            ...currentSectionNames,
            certifications: newHeading,
        };
        updateField('sectionName', updatedSectionNames);
    };

    const handleDateChange = (index, field, value) => {
        const updatedCertifications = [...certifications];
        updatedCertifications[index] = {
            ...updatedCertifications[index],
            [field]: value,
        };
        setCertifications(updatedCertifications);
        
        // Update both local persistence and global context
        const filteredCertifications = updatedCertifications.filter(cert =>
            cert && (cert.name || cert.authority || cert.date || cert.description || cert.startDate || cert.endDate)
        );
        updateCertifications(filteredCertifications);
    };

    const handlePresentChange = (index, isPresent) => {
        const updatedCertifications = [...certifications];
        updatedCertifications[index] = {
            ...updatedCertifications[index],
            isPresent: isPresent,
            endDate: isPresent ? 'Present' : '',
        };
        setCertifications(updatedCertifications);
        
        // Update both local persistence and global context
        const filteredCertifications = updatedCertifications.filter(cert =>
            cert && (cert.name || cert.authority || cert.date || cert.description || cert.startDate || cert.endDate)
        );
        updateCertifications(filteredCertifications);
    };

    const addEntry = () => {
        if (removed) {
            setRemoved(false);
            const newCertifications = [{ name: '', authority: '', date: '', startDate: '', endDate: '', isPresent: false, description: '' }];
            setCertifications(newCertifications);
            persist(newCertifications);
            setActiveIndex(0);
            return;
        }

        const updatedCertifications = [...certifications];
        updatedCertifications.push({ name: '', authority: '', date: '', startDate: '', endDate: '', isPresent: false, description: '' });
        setCertifications(updatedCertifications);
        persist(updatedCertifications);
        setActiveIndex(updatedCertifications.length - 1);
    };

    const deleteEntry = () => {
        if (activeIndex === -1) {
            setResumeData((resumeData) => {
                const { certifications, ...restData } = resumeData;
                return restData;
            });
            setRemoved(true);
            setSelectedSection(null);
            return;
        }

        if (activeIndex >= 0 && activeIndex < certifications.length) {
            const updatedCertifications = [...certifications];
            updatedCertifications.splice(activeIndex, 1);

            if (updatedCertifications.length === 0) {
                setResumeData((resumeData) => {
                    const { certifications, ...restData } = resumeData;
                    return restData;
                });
                setRemoved(true);
                return;
            }

            setCertifications(updatedCertifications);
            persist(updatedCertifications);
            const newIndex = Math.max(0, Math.min(activeIndex, updatedCertifications.length - 1));
            setActiveIndex(newIndex);
        }
    };

    const moveUp = () => {
        if (activeIndex <= 0) return;

        const updatedCertifications = [...certifications];
        [updatedCertifications[activeIndex], updatedCertifications[activeIndex - 1]] =
            [updatedCertifications[activeIndex - 1], updatedCertifications[activeIndex]];

        setCertifications(updatedCertifications);
        persist(updatedCertifications);
        setActiveIndex(activeIndex - 1);
    };

    const moveDown = () => {
        if (activeIndex >= certifications.length - 1) return;

        const updatedCertifications = [...certifications];
        [updatedCertifications[activeIndex], updatedCertifications[activeIndex + 1]] =
            [updatedCertifications[activeIndex + 1], updatedCertifications[activeIndex]];

        setCertifications(updatedCertifications);
        persist(updatedCertifications);
        setActiveIndex(activeIndex + 1);
    };

    useImperativeHandle(ref, () => ({
        addEntry,
        deleteEntry,
        moveUp,
        moveDown,
        activeIndex,
        entriesCount: certifications.length,
        hasEntries: certifications.length > 0 && !removed,
        canMoveUp: activeIndex > 0 && activeIndex !== -1,
        canMoveDown: activeIndex < certifications.length - 1 && activeIndex !== -1,
        getToolbarAnchor: () => {
            if (activeIndex === -1) {
                return headingRef.current;
            } else if (activeIndex >= 0 && entryRefs.current[activeIndex]) {
                return entryRefs.current[activeIndex];
            }
            return null;
        },
        entryRefs: entryRefs.current,
        getEntryText: (idx) => {
            if (typeof idx !== 'number' || idx < 0 || idx >= certifications.length) return '';
            const cert = certifications[idx];
            return `${cert.name} from ${cert.authority} (${cert.date})${cert.description ? `: ${cert.description}` : ''}`;
        },
        improveWritingEntry: async (idx, data) => {
            if (typeof idx !== 'number' || idx < 0 || idx >= certifications.length) return;
            if (!data || typeof data.text !== 'string') return;

            const updatedCertifications = [...certifications];
            updatedCertifications[idx] = { ...updatedCertifications[idx], description: data.text };
            setCertifications(updatedCertifications);
            persist(updatedCertifications);
        }
    }), [activeIndex, certifications, removed]);

    if (removed) {
        return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
    }

    if ((!certifications || certifications.length === 0 || (certifications.length === 1 && !certifications[0]?.name && !certifications[0]?.authority)) && selectedSection !== 'certifications') {
        return null;
    }

    const baseFontSize = sectionStyle?.fontSize || 14;

    return (
        <SectionWrapper
            sectionKey="certifications"
            toolbar={{
                add: addEntry,
                delete: deleteEntry,
                moveUp: moveUp,
                moveDown: moveDown,
                settingsOptions: [
                    { key: 'showName', label: 'Certification Name' },
                    { key: 'showAuthority', label: 'Authority' },
                    { key: 'showDate', label: 'Date' },
                    { key: 'showDescription', label: 'Description' },
                ],
                onSettingsChange: (nextSettings) => {
                    updateField('certificationsSectionSettings', nextSettings);
                },
                initialSettingsValues: {
                    showName: sectionSettings.showName !== false,
                    showAuthority: sectionSettings.showAuthority !== false,
                    showDate: sectionSettings.showDate !== false,
                    showDescription: sectionSettings.showDescription !== false,
                },
            }}
            childRef={ref}
            styleOverrides={sectionStyle}
        >
            <section
                style={{
                    position: 'relative',
                    width: '100%',
                    ...sectionStyle,
                    backgroundColor: 'transparent',
                }}
            >
                <h3 
                    ref={headingRef}
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={handleSectionHeadingBlur}
                    onClick={handleSectionHeadingClick}
                    style={{
                        fontSize: 14,
                        fontWeight: 700,
                        color: '#000',
                        textTransform: 'uppercase',
                        letterSpacing: 1,
                        marginBottom: 15,
                        marginTop: 0,
                        outline: 'none',
                        cursor: 'text',
                    }}
                    data-placeholder="CERTIFICATIONS"
                >{sectionNames?.certifications || 'CERTIFICATIONS'}</h3>

                {/* Certifications entries */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 16 }}>
                    {certifications.filter(cert => cert !== null && cert !== undefined).map((cert, idx) => (
                        <div
                            key={idx}
                            ref={el => entryRefs.current[idx] = el}
                            onClick={(e) => handleEntryClick(idx, e)}
                            style={{
                                cursor: 'pointer',
                                outline: 'none',
                                border: activeIndex === idx ? '2px solid #333' : '2px solid transparent',
                                background: 'transparent',
                                margin: 0,
                                transition: 'all 0.12s ease',
                                borderRadius: 4,
                                backgroundColor: activeIndex === idx ? '#f8f9fa' : 'transparent',
                                width: '100%',
                                boxSizing: 'border-box',
                            }}
                        >
                            {/* Certification Name and Authority Line */}
                            <div style={{
                                display: 'flex',
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                alignItems: 'baseline',
                                marginBottom: '4px',
                                flexWrap: 'nowrap',
                                gap: '8px',
                            }}>
                                {sectionSettings.showName && (
                                    <span
                                        data-field="name"
                                        contentEditable
                                        suppressContentEditableWarning
                                        onBlur={() => handleFieldBlur(idx, 'name')}
                                        onInput={(e) => handleFieldInput(idx, 'name', e)}
                                        style={{
                                            fontSize: baseFontSize + 1,
                                            fontWeight: 600,
                                            color: '#333',
                                            fontFamily: 'Arial, sans-serif',
                                            cursor: 'text',
                                            outline: 'none',
                                            border: 'none',
                                            background: 'transparent',
                                            padding: '2px 4px',
                                            minWidth: '100px',
                                            maxWidth: '60%',
                                            flex: '1 1 0',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                            whiteSpace: 'nowrap',
                                        }}
                                        data-placeholder="Certification Name"
                                    >
                                        {cert.name}
                                    </span>
                                )}

                                {/* Date Range with DateRangeDisplay */}
                                {sectionSettings.showDate && (
                                    <div style={{ 
                                        display: 'flex', 
                                        alignItems: 'center', 
                                        gap: '4px', 
                                        flexShrink: 0,
                                        maxWidth: '35%',
                                        minWidth: '120px',
                                    }}>
                                        <DateRangeDisplay
                                            key={`${idx}-${cert.startDate}-${cert.endDate}`}
                                            startDate={cert.startDate || ''}
                                            endDate={cert.endDate || ''}
                                            isPresent={cert.isPresent || false}
                                            onStartDateChange={(value) => handleDateChange(idx, 'startDate', value)}
                                            onEndDateChange={(value) => handleDateChange(idx, 'endDate', value)}
                                            onPresentChange={(isPresent) => handlePresentChange(idx, isPresent)}
                                            fontSize={baseFontSize - 1}
                                            compact={true}
                                        />
                                    </div>
                                )}
                            </div>

                            {/* Authority */}
                            {sectionSettings.showAuthority && (
                                <div style={{ marginBottom: '8px' }}>
                                    <span
                                        data-field="authority"
                                        contentEditable
                                        suppressContentEditableWarning
                                        onBlur={() => handleFieldBlur(idx, 'authority')}
                                        onInput={(e) => handleFieldInput(idx, 'authority', e)}
                                        style={{
                                            fontSize: baseFontSize,
                                            fontWeight: 500,
                                            color: '#555',
                                            fontFamily: 'Arial, sans-serif',
                                            cursor: 'text',
                                            outline: 'none',
                                            border: 'none',
                                            background: 'transparent',
                                            padding: '2px 4px',
                                            minWidth: '120px',
                                        }}
                                        data-placeholder="Issuing Authority"
                                    >
                                        {cert.authority}
                                    </span>
                                </div>
                            )}

                            {/* Description */}
                            {sectionSettings.showDescription && (
                                <div
                                    data-field="description"
                                    contentEditable
                                    suppressContentEditableWarning
                                    onBlur={() => handleFieldBlur(idx, 'description')}
                                    onInput={(e) => handleFieldInput(idx, 'description', e)}
                                    style={{
                                        fontSize: baseFontSize - 1,
                                        color: '#666',
                                        lineHeight: 1.6,
                                        fontFamily: 'Arial, sans-serif',
                                        cursor: 'text',
                                        outline: 'none',
                                        border: 'none',
                                        background: 'transparent',
                                        padding: '4px',
                                        marginTop: '4px',
                                        minHeight: '20px',
                                        textAlign: 'justify',
                                        display: 'block',
                                    }}
                                    data-placeholder="• Key skills gained or certification details..."
                                >
                                    {cert.description}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <style>{`
                    [data-placeholder]:empty:before { 
                      content: attr(data-placeholder); 
                      color: #888; 
                      pointer-events: none; 
                      font-style: italic;
                    }
                `}</style>
            </section>
        </SectionWrapper>
    );
});

Certifications.displayName = 'Temp8Certifications';

export default Certifications;