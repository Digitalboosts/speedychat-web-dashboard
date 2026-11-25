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
import { getTemplateConfig, mergeStyles } from '../configs/templateConfigs';
import SectionWrapper from '../../components/SectionWrapper';

const Experience = forwardRef(({ 
    sectionNames = {}, 
    experienceList, 
    sectionStyle, 
    templateId = 'temp10', 
    heading, 
    originalData 
}, ref) => {
    const { updateExperience, updateField, resumeData, setSelectedSection, setResumeData, selectedSection } = useResumeData();
    const experienceData = resumeData?.experience || experienceList || [];
    const entryRefs = useRef([]);
    const headingRef = useRef(null);
    
    // Get template configuration
    const config = getTemplateConfig(templateId, 'experience');

    // Section settings for field toggles
    const sectionSettings = resumeData?.experienceSectionSettings || {};
    
    const initialExperiences = experienceData && experienceData.length > 0
        ? experienceData.filter(exp =>
            exp && (exp.position || exp.company || exp.startDate || exp.endDate || exp.responsibilities)
        )
        : [];

    const [experiences, setExperiences] = useState(initialExperiences);
    const [removed, setRemoved] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);

    // Handle settings toggle
    const handleToggleSetting = (nextSettings) => {
        updateField('experienceSectionSettings', nextSettings);
    };

    useEffect(() => {
        // Only update if the arrays are different (by reference or length)
        if (
            experienceData !== experiences &&
            (experienceData.length !== experiences.length ||
                !experienceData.every((exp, idx) => exp === experiences[idx]))
        ) {
            setExperiences(experienceData || []);
            setRemoved(false);
            setActiveIndex(-1);
        }
    }, [experienceData]);

    useEffect(() => {
        if (selectedSection !== 'experience') {
            setActiveIndex(-1);
        }
    }, [selectedSection]);

    const persist = useCallback((nextExperiences) => {
        const filteredExperiences = nextExperiences.filter(exp =>
            exp && (exp.position || exp.company || exp.startDate || exp.endDate || exp.responsibilities)
        );
        updateExperience(filteredExperiences);
    }, [updateExperience]);

    const handleFieldBlur = (index, field, e) => {
        const newValue = e.target.textContent || e.target.innerText || '';
        const updatedExperiences = [...experiences];
        updatedExperiences[index] = {
            ...updatedExperiences[index],
            [field]: newValue,
        };
        setExperiences(updatedExperiences);
        persist(updatedExperiences);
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
            endDate: isPresent ? 'Present' : '',
            isPresent: isPresent,
        };
        setExperiences(updatedExperiences);
        persist(updatedExperiences);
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
        // Get the complete sectionName object from current resumeData to preserve all keys
        const currentSectionNames = resumeData?.sectionName || {};
        const updatedSectionNames = {
            ...currentSectionNames,
            experience: newHeading,
        };
        updateField('sectionName', updatedSectionNames);
    };

    const addEntry = () => {
        if (removed) {
            setRemoved(false);
            const newExperiences = [
                {
                    position: '',
                    company: '',
                    location: '',
                    startDate: '',
                    endDate: '',
                    isPresent: false,
                    responsibilities: '',
                    achievements: '',
                },
            ];
            setExperiences(newExperiences);
            persist(newExperiences);
            setActiveIndex(0);
            return;
        }

        const newExperience = {
            position: '',
            company: '',
            location: '',
            startDate: '',
            endDate: '',
            isPresent: false,
            responsibilities: '',
            achievements: '',
        };
        const updatedExperiences = [...experiences, newExperience];
        setExperiences(updatedExperiences);
        persist(updatedExperiences);
        setActiveIndex(updatedExperiences.length - 1);
    };

    const deleteEntry = () => {
        // If activeIndex is -1 (heading selected) or only one entry exists, delete entire section
        if (activeIndex === -1 || experiences.length === 1) {
            setResumeData((resumeData) => {
                const { experience, ...restData } = resumeData;
                return restData;
            });
            setRemoved(true);
            setSelectedSection(null); // Clear selection when section is deleted
            return;
        }

        if (!experiences.length) return;
        const updatedExperiences = experiences.filter((_, i) => i !== activeIndex);
        setExperiences(updatedExperiences);
        persist(updatedExperiences);
        setActiveIndex(Math.max(0, activeIndex - (activeIndex === experiences.length - 1 ? 1 : 0)));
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
        hasEntries: experiences.length > 0 && !removed,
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
        return null;
    }

    if (!experiences || experiences.length === 0) {
        return null;
    }

    const baseFontSize = sectionStyle?.fontSize || 14;
    
    // Use dynamic heading from sectionNames, fallback to provided heading or default
    const sectionHeading = sectionNames?.experience || heading || 'WORK EXPERIENCE';
    
    // Create header style same as Summary component
    const headerStyle = mergeStyles(config.header.style, sectionStyle?.headerOverrides || {});

    return (
        <SectionWrapper
            key={`experience-${JSON.stringify(sectionSettings)}`}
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
                    { key: 'showAchievements', label: 'Achievements' },
                ],
                onSettingsChange: handleToggleSetting,
                initialSettingsValues: {
                    showPosition: sectionSettings.showPosition !== false,
                    showCompany: sectionSettings.showCompany !== false,
                    showLocation: sectionSettings.showLocation !== false,
                    showDates: sectionSettings.showDates !== false,
                    showResponsibilities: sectionSettings.showResponsibilities !== false,
                    showAchievements: sectionSettings.showAchievements !== false,
                },
            }}
            childRef={ref}
        >
            <section
                data-section="experience"
                style={{
                    position: 'relative',
                    width: '100%',
                    maxWidth: 'none',
                    ...sectionStyle,
                    backgroundColor: sectionStyle?.backgroundColor || 'transparent',
                }}
            >
                <div
                    ref={headingRef}
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={handleSectionHeadingBlur}
                    onClick={handleSectionHeadingClick}
                    style={headerStyle}
                    data-placeholder="WORK EXPERIENCE"
                >
                    {sectionHeading}
                </div>

            {/* Experience entries */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginTop: 5 }}>
                {experiences.filter(exp => exp !== null && exp !== undefined).map((exp, idx) => (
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
                            // padding: '12px',
                            transition: 'all 0.12s ease',
                            borderRadius: 4,
                            backgroundColor: activeIndex === idx ? '#f8f9fa' : 'transparent',
                            width: '100%',
                            boxSizing: 'border-box',
                        }}
                    >
                        {/* Job Title and Company Line */}
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'baseline',
                            marginBottom: '8px',
                            flexWrap: 'wrap',
                            gap: '8px',
                        }}>
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flex: '1 1 auto' }}>
                                {sectionSettings.showPosition !== false && (
                                    <span
                                        data-field="position"
                                        contentEditable
                                        suppressContentEditableWarning
                                        onBlur={(e) => handleFieldBlur(idx, 'position', e)}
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
                                            minWidth: '150px',
                                        }}
                                        data-placeholder="Position Title"
                                    >
                                        {exp.position}
                                    </span>
                                )}

                                {sectionSettings.showPosition !== false && sectionSettings.showCompany !== false && (
                                    <span style={{ color: '#666', fontSize: baseFontSize }}>•</span>
                                )}

                                {sectionSettings.showCompany !== false && (
                                    <span
                                        data-field="company"
                                        contentEditable
                                        suppressContentEditableWarning
                                        onBlur={(e) => handleFieldBlur(idx, 'company', e)}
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
                                            minWidth: '120px',
                                        }}
                                        data-placeholder="Company Name"
                                    >
                                        {exp.company}
                                    </span>
                                )}
                            </div>

                            {/* Date Range */}
                            {sectionSettings.showDates !== false && (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
                                    <span
                                        data-field="startDate"
                                        contentEditable
                                        suppressContentEditableWarning
                                        onBlur={(e) => handleFieldBlur(idx, 'startDate', e)}
                                        style={{
                                            fontSize: baseFontSize - 1,
                                            color: '#777',
                                            fontFamily: 'Arial, sans-serif',
                                            cursor: 'text',
                                            outline: 'none',
                                            border: 'none',
                                            background: 'transparent',
                                            padding: '2px 4px',
                                            minWidth: '60px',
                                            textAlign: 'center',
                                        }}
                                        data-placeholder="Start"
                                    >
                                        {exp.startDate}
                                    </span>

                                    <span style={{ color: '#666', fontSize: baseFontSize - 1 }}>-</span>

                                    <span
                                        data-field="endDate"
                                        contentEditable
                                        suppressContentEditableWarning
                                        onBlur={(e) => handleFieldBlur(idx, 'endDate', e)}
                                        style={{
                                            fontSize: baseFontSize - 1,
                                            color: '#777',
                                            fontFamily: 'Arial, sans-serif',
                                            cursor: 'text',
                                            outline: 'none',
                                            border: 'none',
                                            background: 'transparent',
                                            padding: '2px 4px',
                                            minWidth: '60px',
                                            textAlign: 'center',
                                        }}
                                        data-placeholder="End"
                                    >
                                        {exp.endDate}
                                    </span>
                                </div>
                            )}
                        </div>

                        {/* Responsibilities */}
                        {sectionSettings.showResponsibilities !== false && (
                            <div
                                data-field="responsibilities"
                                contentEditable
                                suppressContentEditableWarning
                                onBlur={(e) => handleFieldBlur(idx, 'responsibilities', e)}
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
                                }}
                                data-placeholder="• Describe your responsibilities and achievements..."
                            >
                                {exp.responsibilities}
                            </div>
                        )}
                    </div>
                ))}
            </div>

                {/* Template-specific styles */}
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

Experience.displayName = 'Temp10Experience';

export default Experience;