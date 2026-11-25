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

const Experience = forwardRef(({ sectionNames, experienceList, sectionStyle, templateId = 'temp8' }, ref) => {
    const { updateExperience, setSelectedSection, setResumeData, selectedSection, updateField, resumeData } = useResumeData();
    
    // Section settings for field visibility
    const sectionSettings = resumeData?.experienceSectionSettings || {
        showPosition: true,
        showCompany: true,
        showLocation: true,
        showDates: true,
        showResponsibilities: true,
    };
    
    const entryRefs = useRef([]);
    const headingRef = useRef(null);

    const initialExperiences = experienceList && experienceList.length > 0
        ? experienceList.map(exp => ({
            ...exp,
            location: exp.location || '',
            startDate: exp.startDate || '',
            endDate: exp.endDate || '',
            isPresent: exp.isPresent || false
        }))
        : [];

    const [experiences, setExperiences] = useState(initialExperiences);
    const [removed, setRemoved] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);

    useEffect(() => {
        if (experienceList && experienceList.length > 0) {
            const newExperiences = experienceList.map(exp => ({
                ...exp,
                location: exp.location || '',
                startDate: exp.startDate || '',
                endDate: exp.endDate || '',
                isPresent: exp.isPresent || false
            }));
            setExperiences(newExperiences);
        } else {
            setExperiences([]);
        }
        setRemoved(false);
        setActiveIndex(-1);
    }, [experienceList]);

    useEffect(() => {
        if (selectedSection !== 'experience') {
            setActiveIndex(-1);
        }
    }, [selectedSection]);

    const persist = useCallback((nextExperiences) => {
        // Always keep the experiences as-is during editing
        // Only filter when we have actual content or when saving final state
        updateExperience(nextExperiences);
    }, [updateExperience]);

    const handleFieldBlur = (idx, fieldName) => {
        const el = entryRefs.current[idx]?.querySelector(`[data-field="${fieldName}"]`);
        if (!el) return;
        const text = el.textContent || '';
        setExperiences((prev) => {
            const next = [...prev];
            next[idx] = { ...next[idx], [fieldName]: text };
            persist(next);
            return next;
        });
    };

    const handleEntryClick = (idx, e) => {
        e.stopPropagation();
        setActiveIndex(idx);
        setSelectedSection('experience');
    };

    const handleSectionHeadingClick = (e) => {
        e.stopPropagation();
        setActiveIndex(-1);
        setSelectedSection('experience');
    };

    const handleSectionHeadingBlur = (e) => {
        const newHeading = e.target.textContent || e.target.innerHTML;
        const currentSectionNames = resumeData?.sectionName || {};
        const updatedSectionNames = {
            ...currentSectionNames,
            experience: newHeading,
        };
        updateField('sectionName', updatedSectionNames);
    };

    const handleDateChange = (index, field, value) => {
        const updatedExperiences = [...experiences];
        updatedExperiences[index] = {
            ...updatedExperiences[index],
            [field]: value,
        };
        setExperiences(updatedExperiences);
        persist(updatedExperiences);
    };

    const handlePresentChange = (index, isPresent) => {
        const updatedExperiences = [...experiences];
        updatedExperiences[index] = {
            ...updatedExperiences[index],
            isPresent: isPresent,
            endDate: isPresent ? 'Present' : '',
        };
        setExperiences(updatedExperiences);
        persist(updatedExperiences);
    };

    const addEntry = () => {
        console.log('Experience addEntry called - current experiences:', experiences.length);
        
        if (removed) {
            console.log('Section was removed, restoring with new entry');
            setRemoved(false);
            const newExperiences = [{ position: '', company: '', location: '', startDate: '', endDate: '', isPresent: false, responsibilities: '' }];
            setExperiences(newExperiences);
            persist(newExperiences);
            setActiveIndex(0);
            setSelectedSection('experience');
            return;
        }

        console.log('Adding new experience entry');
        const newExperience = { position: '', company: '', location: '', startDate: '', endDate: '', isPresent: false, responsibilities: '' };
        const updatedExperiences = [...experiences, newExperience];
        
        console.log('Updated experiences length:', updatedExperiences.length);
        setExperiences(updatedExperiences);
        persist(updatedExperiences);
        setActiveIndex(updatedExperiences.length - 1);
        setSelectedSection('experience');

        setTimeout(() => {
            const newIndex = updatedExperiences.length - 1;
            console.log('Trying to focus on new entry at index:', newIndex);
            if (entryRefs.current[newIndex]) {
                const positionField = entryRefs.current[newIndex].querySelector('[data-field="position"]');
                if (positionField) {
                    positionField.focus();
                    console.log('Focused on position field');
                }
            }
        }, 100);
    };

    const deleteEntry = () => {
        if (activeIndex === -1) {
            setResumeData((resumeData) => {
                const { experience, ...restData } = resumeData;
                return restData;
            });
            setRemoved(true);
            setSelectedSection(null);
            return;
        }

        if (activeIndex >= 0 && activeIndex < experiences.length) {
            const updatedExperiences = [...experiences];
            updatedExperiences.splice(activeIndex, 1);

            if (updatedExperiences.length === 0) {
                setResumeData((resumeData) => {
                    const { experience, ...restData } = resumeData;
                    return restData;
                });
                setRemoved(true);
                return;
            }

            setExperiences(updatedExperiences);
            persist(updatedExperiences);
            const newIndex = Math.max(0, Math.min(activeIndex, updatedExperiences.length - 1));
            setActiveIndex(newIndex);
        }
    };

    const moveUp = () => {
        if (activeIndex <= 0) return;

        const updatedExperiences = [...experiences];
        [updatedExperiences[activeIndex], updatedExperiences[activeIndex - 1]] =
            [updatedExperiences[activeIndex - 1], updatedExperiences[activeIndex]];

        setExperiences(updatedExperiences);
        persist(updatedExperiences);
        setActiveIndex(activeIndex - 1);
    };

    const moveDown = () => {
        if (activeIndex >= experiences.length - 1) return;

        const updatedExperiences = [...experiences];
        [updatedExperiences[activeIndex], updatedExperiences[activeIndex + 1]] =
            [updatedExperiences[activeIndex + 1], updatedExperiences[activeIndex]];

        setExperiences(updatedExperiences);
        persist(updatedExperiences);
        setActiveIndex(activeIndex + 1);
    };

    useImperativeHandle(ref, () => ({
        addEntry,
        deleteEntry,
        moveUp,
        moveDown,
        activeIndex,
        entriesCount: experiences.length,
        hasEntries: true, // Always show toolbar for experience section
        canMoveUp: activeIndex > 0 && activeIndex !== -1,
        canMoveDown: activeIndex < experiences.length - 1 && activeIndex !== -1,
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
            if (typeof idx !== 'number' || idx < 0 || idx >= experiences.length) return '';
            const exp = experiences[idx];
            return `${exp.position} at ${exp.company} (${exp.startDate} - ${exp.endDate})${exp.responsibilities ? `: ${exp.responsibilities}` : ''}`;
        },
        improveWritingEntry: async (idx, data) => {
            if (typeof idx !== 'number' || idx < 0 || idx >= experiences.length) return;
            if (!data || typeof data.text !== 'string') return;

            const updatedExperiences = [...experiences];
            updatedExperiences[idx] = { ...updatedExperiences[idx], responsibilities: data.text };
            setExperiences(updatedExperiences);
            persist(updatedExperiences);
        }
    }), [activeIndex, experiences, removed]);

    if (removed) {
        return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
    }

    const baseFontSize = sectionStyle?.fontSize || 14;
    
    // Show experiences or at least one empty entry for new content
    const displayExperiences = experiences.length > 0 ? experiences : 
        [{ position: '', company: '', location: '', startDate: '', endDate: '', isPresent: false, responsibilities: '' }];
        
    console.log('Rendering Experience - experiences count:', experiences.length, 'display count:', displayExperiences.length);

    return (
        <SectionWrapper
            sectionKey="experience"
            toolbar={{
                add: addEntry,
                delete: deleteEntry,
                moveUp: moveUp,
                moveDown: moveDown,
                settingsOptions: [
                    { key: 'showPosition', label: 'Position' },
                    { key: 'showCompany', label: 'Company' },
                    { key: 'showLocation', label: 'Location' },
                    { key: 'showDates', label: 'Dates' },
                    { key: 'showResponsibilities', label: 'Responsibilities' },
                ],
                onSettingsChange: (nextSettings) => {
                    updateField('experienceSectionSettings', nextSettings);
                },
                initialSettingsValues: {
                    showPosition: sectionSettings.showPosition !== false,
                    showCompany: sectionSettings.showCompany !== false,
                    showLocation: sectionSettings.showLocation !== false,
                    showDates: sectionSettings.showDates !== false,
                    showResponsibilities: sectionSettings.showResponsibilities !== false,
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
            <h3 style={{
                fontSize: 14,
                fontWeight: 700,
                color: '#000',
                textTransform: 'uppercase',
                letterSpacing: 1,
                marginBottom: 15,
                marginTop: 0,
                borderBottom: '2px solid #000',
            }}>
                <span
                    ref={headingRef}
                    contentEditable
                    suppressContentEditableWarning
                    onClick={handleSectionHeadingClick}
                    onBlur={handleSectionHeadingBlur}
                    data-placeholder="WORK EXPERIENCE"
                    style={{ outline: 'none', display: 'inline-block' }}
                >
                    {sectionNames?.experience || 'WORK EXPERIENCE'}
                </span>
            </h3>

            {/* Experience entries */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginTop: 5 }}>
                {displayExperiences.map((exp, idx) => (
                    <div
                        key={`exp-${idx}-${experiences.length}`}
                        ref={el => entryRefs.current[idx] = el}
                        onClick={(e) => handleEntryClick(idx, e)}
                        style={{
                            cursor: 'pointer',
                            outline: 'none',
                            border: activeIndex === idx ? '2px solid #333' : '2px solid transparent',
                            background: 'transparent',
                            margin: 0,
                            // padding: '12px',
                            transition: 'all 0.12s ease',
                            borderRadius: 4,
                            backgroundColor: activeIndex === idx ? '#f8f9fa' : 'transparent',
                            width: '100%',
                            boxSizing: 'border-box',
                        }}
                    >
                        {/* Position and Company Line */}
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'baseline',
                                marginBottom: '8px',
                                flexWrap: 'nowrap',
                                gap: '8px',
                            }}>
                                <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flex: '1 1 auto', maxWidth: '60%' }}>
                                    {sectionSettings.showPosition && (
                                        <span
                                            data-field="position"
                                            contentEditable
                                            suppressContentEditableWarning
                                            onBlur={() => handleFieldBlur(idx, 'position')}
                                            style={{
                                                fontSize: baseFontSize + 2,
                                                fontWeight: 700,
                                                color: '#333',
                                                fontFamily: 'Arial, sans-serif',
                                                cursor: 'text',
                                                outline: 'none',
                                                border: 'none',
                                                background: 'transparent',
                                                padding: '2px 4px',
                                                minWidth: '120px',
                                            }}
                                            data-placeholder="Position Title"
                                        >
                                            {exp.position}
                                        </span>
                                    )}

                                    {sectionSettings.showPosition && sectionSettings.showCompany && (
                                        <span style={{ color: '#666', fontSize: baseFontSize }}>•</span>
                                    )}

                                    {sectionSettings.showCompany && (
                                        <span
                                            data-field="company"
                                            contentEditable
                                            suppressContentEditableWarning
                                            onBlur={() => handleFieldBlur(idx, 'company')}
                                            style={{
                                                fontSize: baseFontSize + 1,
                                                fontWeight: 600,
                                                color: '#555',
                                                fontFamily: 'Arial, sans-serif',
                                                cursor: 'text',
                                                outline: 'none',
                                                border: 'none',
                                                background: 'transparent',
                                                padding: '2px 4px',
                                                minWidth: '100px',
                                            }}
                                            data-placeholder="Company Name"
                                        >
                                            {exp.company}
                                        </span>
                                    )}
                                </div>

                                {/* Date Range with DateRangeDisplay */}
                                {sectionSettings.showDates && (
                                    <div style={{ 
                                        display: 'flex', 
                                        alignItems: 'center', 
                                        gap: '4px', 
                                        flexShrink: 0,
                                        maxWidth: '35%',
                                        minWidth: '120px',
                                    }}>
                                        <DateRangeDisplay
                                            key={`${idx}-${exp.startDate}-${exp.endDate}`}
                                            startDate={exp.startDate || ''}
                                            endDate={exp.endDate || ''}
                                            isPresent={exp.isPresent || false}
                                            onStartDateChange={(value) => handleDateChange(idx, 'startDate', value)}
                                            onEndDateChange={(value) => handleDateChange(idx, 'endDate', value)}
                                            onPresentChange={(isPresent) => handlePresentChange(idx, isPresent)}
                                            fontSize={baseFontSize - 1}
                                            compact={true}
                                        />
                                    </div>
                                )}
                            </div>

                            {/* Location */}
                            {sectionSettings.showLocation && (
                                <div style={{ marginBottom: '8px' }}>
                                    <span
                                        data-field="location"
                                        contentEditable
                                        suppressContentEditableWarning
                                        onBlur={() => handleFieldBlur(idx, 'location')}
                                        style={{
                                            fontSize: baseFontSize,
                                            fontWeight: 500,
                                            color: '#666',
                                            fontStyle: 'italic',
                                            fontFamily: 'Arial, sans-serif',
                                            cursor: 'text',
                                            outline: 'none',
                                            border: 'none',
                                            background: 'transparent',
                                            padding: '2px 4px',
                                            minWidth: '100px',
                                        }}
                                        data-placeholder="Location"
                                    >
                                        {exp.location}
                                    </span>
                                </div>
                            )}

                            {/* Responsibilities */}
                            {sectionSettings.showResponsibilities && (
                                <div
                                    data-field="responsibilities"
                                    contentEditable
                                    suppressContentEditableWarning
                                    onBlur={() => handleFieldBlur(idx, 'responsibilities')}
                                    style={{
                                        fontSize: baseFontSize,
                                        color: '#444',
                                        lineHeight: 1.6,
                                        fontFamily: 'Arial, sans-serif',
                                        cursor: 'text',
                                        outline: 'none',
                                        border: 'none',
                                        background: 'transparent',
                                        padding: '4px',
                                        marginTop: '8px',
                                        minHeight: '20px',
                                        textAlign: 'justify',
                                        display: 'block',
                                    }}
                                    data-placeholder="• Describe your responsibilities and achievements..."
                                >
                                    {exp.responsibilities}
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

Experience.displayName = 'Temp8Experience';

export default Experience;