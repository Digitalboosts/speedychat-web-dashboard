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

const Experience = forwardRef(({ sectionNames, experienceList, sectionStyle, templateId = 'temp7' }, ref) => {
    const { updateExperience, updateField, setSelectedSection, setResumeData, selectedSection, resumeData } = useResumeData();
    const entryRefs = useRef([]);
    const headingRef = useRef(null);

    const initialExperiences = experienceList && experienceList.length > 0
        ? experienceList.filter(exp =>
            exp && (exp.position || exp.company || exp.startDate || exp.endDate || exp.responsibilities)
        )
        : [{ position: '', company: '', startDate: '', endDate: '', isPresent: false, responsibilities: '' }];

    const [experiences, setExperiences] = useState(initialExperiences);
    const [removed, setRemoved] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);

    // Section settings for field visibility
    const sectionSettings = resumeData?.experienceSectionSettings || {};

    // Handle settings toggle from SectionWrapper toolbar
    const handleToggleSetting = (nextSettings) => {
        updateField('experienceSectionSettings', nextSettings);
    };

    useEffect(() => {
        const newExperiences = experienceList && experienceList.length > 0
            ? experienceList.filter(exp =>
                exp && (exp.position || exp.company || exp.startDate || exp.endDate || exp.responsibilities)
            )
            : [{ position: '', company: '', startDate: '', endDate: '', isPresent: false, responsibilities: '' }];
        setExperiences(newExperiences.length ? newExperiences : [{ position: '', company: '', startDate: '', endDate: '', isPresent: false, responsibilities: '' }]);
        setRemoved(false);
        setActiveIndex(-1);
    }, [experienceList]);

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
        // Update section name in resumeData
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
            const newExperiences = [{ 
                position: '', 
                company: '', 
                location: '',
                startDate: '', 
                endDate: '', 
                isPresent: false, 
                responsibilities: '',
                achievements: ''
            }];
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

        setTimeout(() => {
            const newIndex = updatedExperiences.length - 1;
            if (entryRefs.current[newIndex]) {
                const titleField = entryRefs.current[newIndex].querySelector('[data-field="position"]');
                if (titleField) {
                    titleField.focus();
                    const range = document.createRange();
                    range.selectNodeContents(titleField);
                    const selection = window.getSelection();
                    selection.removeAllRanges();
                    selection.addRange(range);
                }
            }
        }, 100);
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
        const newIndex = activeIndex - 1;
        const updatedExperiences = [...experiences];
        [updatedExperiences[activeIndex - 1], updatedExperiences[activeIndex]] = [
            updatedExperiences[activeIndex],
            updatedExperiences[activeIndex - 1],
        ];
        setExperiences(updatedExperiences);
        persist(updatedExperiences);
        setActiveIndex(newIndex);
    };

    const moveDown = () => {
        if (activeIndex >= experiences.length - 1) return;
        const newIndex = activeIndex + 1;
        const updatedExperiences = [...experiences];
        [updatedExperiences[activeIndex + 1], updatedExperiences[activeIndex]] = [
            updatedExperiences[activeIndex],
            updatedExperiences[activeIndex + 1],
        ];
        setExperiences(updatedExperiences);
        persist(updatedExperiences);
        setActiveIndex(newIndex);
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
        // Return the plain text of an entry for AI operations
        getEntryText: (idx) => {
            if (typeof idx !== 'number' || idx < 0 || idx >= experiences.length) return '';
            const node = entryRefs.current[idx];
            if (!node) return '';
            return node.textContent || '';
        },
        // Allow AI to replace the content of an entry (data: { text })
        improveWritingEntry: async (idx, data) => {
            if (typeof idx !== 'number' || idx < 0 || idx >= experiences.length) return;
            if (!data || typeof data.text !== 'string') return;
            const updated = [...experiences];
            // Put the AI text into the responsibilities field (non-destructive)
            updated[idx] = { ...updated[idx], responsibilities: data.text };
            setExperiences(updated);
            persist(updated);
        }
    }), [activeIndex, experiences, removed]);

    if (removed) {
        return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
    }

    if ((!experiences || experiences.length === 0 || (experiences.length === 1 && !experiences[0]?.position && !experiences[0]?.company)) && selectedSection !== 'experience') {
        return null;
    }

    const baseFontSize = sectionStyle?.fontSize || 14;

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
                    ...sectionStyle,
                    backgroundColor: 'transparent',
                    marginBottom: 30
                }}
            >
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 16,
                        marginBottom: 12,
                        marginTop: 0,
                        width: '100%'
                    }}
                >
                    <h3
                        style={{
                            fontSize: 20,
                            fontWeight: 700,
                            color: '#2B8A8A',
                            textTransform: 'none',
                            margin: 0,
                            padding: 0,
                        }}
                    >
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
                    <div style={{ flex: 1, height: 2, backgroundColor: '#2B8A8A', opacity: 0.95 }} />
                </div>

            {/* Experience entries */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 5 }}>
                {experiences.filter(exp => exp !== null && exp !== undefined).map((exp, idx) => (
                    <div
                        key={idx}
                        ref={el => entryRefs.current[idx] = el}
                        onClick={(e) => handleEntryClick(idx, e)}
                        style={{
                            cursor: 'pointer',
                            outline: 'none',
                            border: activeIndex === idx ? '2px solid #2B8A8A' : '2px solid transparent',
                            background: activeIndex === idx ? 'rgba(43, 138, 138, 0.05)' : 'transparent',
                            margin: 0,
                            // no inner padding to match Summary style
                            transition: 'all 0.12s ease',
                            borderRadius: 4,
                            width: '100%',
                            boxSizing: 'border-box',
                            // backgroundColor handled above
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
                                {(sectionSettings.showPosition !== false) && (
                                    <>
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
                                                minWidth: '150px',
                                            }}
                                            data-placeholder="Position Title"
                                        >
                                            {exp.position}
                                        </span>
                                        {(sectionSettings.showCompany !== false) && <span style={{ color: '#666', fontSize: baseFontSize }}>•</span>}
                                    </>
                                )}

                                {(sectionSettings.showCompany !== false) && (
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
                                            minWidth: '120px',
                                        }}
                                        data-placeholder="Company Name"
                                    >
                                        {exp.company}
                                    </span>
                                )}

                                {(sectionSettings.showLocation !== false) && exp.location && (
                                    <>
                                        <span style={{ color: '#666', fontSize: baseFontSize }}>•</span>
                                        <span
                                            data-field="location"
                                            contentEditable
                                            suppressContentEditableWarning
                                            onBlur={() => handleFieldBlur(idx, 'location')}
                                            style={{
                                                fontSize: baseFontSize,
                                                color: '#666',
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
                                    </>
                                )}
                            </div>

                            {/* Date Range */}
                            {(sectionSettings.showDates !== false) && (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
                                    <DateRangeDisplay
                                        startDate={exp.startDate}
                                        endDate={exp.endDate}
                                        isPresent={exp.isPresent}
                                        onDateChange={(field, value) => handleDateChange(idx, field, value)}
                                        onPresentChange={(isPresent) => handlePresentChange(idx, isPresent)}
                                        style={{
                                            fontSize: baseFontSize - 1,
                                            color: '#777',
                                            fontFamily: 'Arial, sans-serif',
                                        }}
                                        inputStyle={{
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
                                    />
                                </div>
                            )}
                        </div>

                        {/* Responsibilities */}
                        {(sectionSettings.showResponsibilities !== false) && (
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
                                }}
                                data-placeholder="• Describe your responsibilities and achievements..."
                            >
                                {exp.responsibilities}
                            </div>
                        )}

                        {/* Achievements */}
                        {(sectionSettings.showAchievements !== false) && exp.achievements && (
                            <div
                                data-field="achievements"
                                contentEditable
                                suppressContentEditableWarning
                                onBlur={() => handleFieldBlur(idx, 'achievements')}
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
                                data-placeholder="• Key achievements and accomplishments..."
                            >
                                {exp.achievements}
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

Experience.displayName = 'Temp7Experience';

export default Experience;