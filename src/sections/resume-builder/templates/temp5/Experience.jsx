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

const Experience = forwardRef(({ sectionNames, experienceList, sectionStyle, templateId = 'temp5' }, ref) => {
    const { updateExperience, setSelectedSection, setResumeData, selectedSection } = useResumeData();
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
    };

    const addEntry = () => {
        if (removed) {
            setRemoved(false);
            const newExperiences = [{ position: 'Position Title', company: 'Company Name', startDate: 'Start Date', endDate: 'End Date', isPresent: false, responsibilities: '' }];
            setExperiences(newExperiences);
            persist(newExperiences);
            setActiveIndex(0);
            return;
        }

        const updatedExperiences = [...experiences];
        updatedExperiences.push({ position: 'Position Title', company: 'Company Name', startDate: 'Start Date', endDate: 'End Date', isPresent: false, responsibilities: '' });
        setExperiences(updatedExperiences);
        persist(updatedExperiences);
        setActiveIndex(updatedExperiences.length - 1);

        setTimeout(() => {
            const newIndex = updatedExperiences.length - 1;
            if (entryRefs.current[newIndex]) {
                const titleField = entryRefs.current[newIndex].querySelector('[data-field="jobTitle"]');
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
        return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
    }

    if ((!experiences || experiences.length === 0 || (experiences.length === 1 && !experiences[0]?.position && !experiences[0]?.company)) && selectedSection !== 'experience') {
        return null;
    }

    const baseFontSize = sectionStyle?.fontSize || 14;

    return (
        <section
            style={{
                position: 'relative',
                width: '100%',
                ...sectionStyle,
                backgroundColor: 'transparent',
                // marginBottom: 24,
            }}
        >
            {/* Professional heading with underline */}
            {/* <div
        ref={headingRef}
        contentEditable
        suppressContentEditableWarning
        onBlur={handleSectionHeadingBlur}
        onClick={handleSectionHeadingClick}
        style={{
          fontSize: 18,
          fontWeight: 700,
          color: '#333',
          textTransform: 'uppercase',
          letterSpacing: 1,
          marginBottom: 8,
          paddingBottom: 8,
          borderBottom: '2px solid #333',
          cursor: 'text',
          outline: 'none',
          border: 'none',
          background: 'transparent',
        //   padding: '0 0 8px 0',
          fontFamily: 'Arial, sans-serif',
        }}
        data-placeholder="PROFESSIONAL EXPERIENCE"
      >
        {sectionNames?.experience || 'PROFESSIONAL EXPERIENCE'}
      </div> */}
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
                {sectionNames?.experience || 'PROFESSIONAL EXPERIENCE'}
            </Box>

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

                                <span style={{ color: '#666', fontSize: baseFontSize }}>•</span>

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
                            </div>

                            {/* Date Range */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
                                <span
                                    data-field="startDate"
                                    contentEditable
                                    suppressContentEditableWarning
                                    onBlur={() => handleFieldBlur(idx, 'startDate')}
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
                                    onBlur={() => handleFieldBlur(idx, 'endDate')}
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
                        </div>

                        {/* Responsibilities */}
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
    );
});

Experience.displayName = 'Temp5Experience';

export default Experience;