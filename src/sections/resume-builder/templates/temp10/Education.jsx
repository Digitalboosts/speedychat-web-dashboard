import React, {
    forwardRef,
    useRef,
    useState,
    useEffect,
    useCallback,
    useImperativeHandle
} from 'react';
import { useResumeData } from '../../context/ResumeContext';
import { getTemplateConfig, mergeStyles } from '../configs/templateConfigs';
import { Box } from '@mui/material';

const Education = forwardRef(({ sectionNames, educationList, sectionStyle, templateId = 'temp10' }, ref) => {
    const { updateEducation, setSelectedSection, setResumeData, selectedSection } = useResumeData();
    const entryRefs = useRef([]);
    const headingRef = useRef(null);
    const config = getTemplateConfig(templateId, 'education');
    const { header } = config;
    const headerStyle = mergeStyles(header.style, sectionStyle?.headerOverrides || {});

        const initialEducations = educationList && educationList.length > 0
        ? educationList.filter(edu =>
            edu && (edu.degree || edu.major || edu.institution || edu.location || edu.graduationDate || edu.additionalDetails)
        )
        : [{ degree: '', major: '', institution: '', location: '', graduationDate: '', additionalDetails: '' }];

    const [education, setEducation] = useState(initialEducations);
    const [removed, setRemoved] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);

    useEffect(() => {
        const newEducation = educationList && educationList.length > 0
            ? educationList.filter(edu =>
                edu && (edu.degree || edu.major || edu.institution || edu.location || edu.graduationDate || edu.additionalDetails)
            )
            : [{ degree: '', major: '', institution: '', location: '', graduationDate: '', additionalDetails: '' }];
        setEducation(newEducation.length ? newEducation : [{ degree: '', major: '', institution: '', location: '', graduationDate: '', additionalDetails: '' }]);
        setRemoved(false);
        setActiveIndex(-1);
    }, [educationList]);

    useEffect(() => {
        if (selectedSection !== 'education') {
            setActiveIndex(-1);
        }
    }, [selectedSection]);

    const persist = useCallback((nextEducation) => {
        const filteredEducation = nextEducation.filter(edu =>
            edu && (edu.degree || edu.major || edu.institution || edu.location || edu.graduationDate || edu.additionalDetails)
        );
        updateEducation(filteredEducation);
    }, [updateEducation]);

    const handleFieldBlur = (idx, fieldName) => {
        const el = entryRefs.current[idx]?.querySelector(`[data-field="${fieldName}"]`);
        if (!el) return;
        const text = el.textContent || '';
        setEducation((prev) => {
            const next = [...prev];
            next[idx] = { ...next[idx], [fieldName]: text };
            persist(next);
            return next;
        });
    };

    const handleEntryClick = (idx, e) => {
        e.stopPropagation();
        setActiveIndex(idx);
        setSelectedSection('education');
    };

    const handleSectionHeadingClick = (e) => {
        e.stopPropagation();
        setActiveIndex(-1);
        setSelectedSection('education');
    };

    const handleSectionHeadingBlur = (e) => {
        const newHeading = e.target.textContent || e.target.innerHTML;
    };

    const addEntry = () => {
        if (removed) {
            setRemoved(false);
            const newEducation = [{ degree: 'Degree Name', major: '', institution: 'Institution Name', location: '', graduationDate: 'Graduation Date', additionalDetails: '' }];
            setEducation(newEducation);
            persist(newEducation);
            setActiveIndex(0);
            return;
        }

        const updatedEducation = [...education];
        updatedEducation.push({ degree: 'Degree Name', major: '', institution: 'Institution Name', location: '', graduationDate: 'Graduation Date', additionalDetails: '' });
        setEducation(updatedEducation);
        persist(updatedEducation);
        setActiveIndex(updatedEducation.length - 1);

        setTimeout(() => {
            const newIndex = updatedEducation.length - 1;
            if (entryRefs.current[newIndex]) {
                const degreeField = entryRefs.current[newIndex].querySelector('[data-field="degree"]');
                if (degreeField) {
                    degreeField.focus();
                    const range = document.createRange();
                    range.selectNodeContents(degreeField);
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
                const { education, ...restData } = resumeData;
                return restData;
            });
            setRemoved(true);
            setSelectedSection(null);
            return;
        }

        if (activeIndex >= 0 && activeIndex < education.length) {
            const updatedEducation = [...education];
            updatedEducation.splice(activeIndex, 1);

            if (updatedEducation.length === 0) {
                setResumeData((resumeData) => {
                    const { education, ...restData } = resumeData;
                    return restData;
                });
                setRemoved(true);
                return;
            }

            setEducation(updatedEducation);
            persist(updatedEducation);
            const newIndex = Math.max(0, Math.min(activeIndex, updatedEducation.length - 1));
            setActiveIndex(newIndex);
        }
    };

    const moveUp = () => {
        if (activeIndex <= 0) return;

        const updatedEducation = [...education];
        [updatedEducation[activeIndex], updatedEducation[activeIndex - 1]] =
            [updatedEducation[activeIndex - 1], updatedEducation[activeIndex]];

        setEducation(updatedEducation);
        persist(updatedEducation);
        setActiveIndex(activeIndex - 1);
    };

    const moveDown = () => {
        if (activeIndex >= education.length - 1) return;

        const updatedEducation = [...education];
        [updatedEducation[activeIndex], updatedEducation[activeIndex + 1]] =
            [updatedEducation[activeIndex + 1], updatedEducation[activeIndex]];

        setEducation(updatedEducation);
        persist(updatedEducation);
        setActiveIndex(activeIndex + 1);
    };

    useImperativeHandle(ref, () => ({
        addEntry,
        deleteEntry,
        moveUp,
        moveDown,
        activeIndex,
        entriesCount: education.length,
        hasEntries: education.length > 0 && !removed,
        canMoveUp: activeIndex > 0 && activeIndex !== -1,
        canMoveDown: activeIndex < education.length - 1 && activeIndex !== -1,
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
            if (typeof idx !== 'number' || idx < 0 || idx >= education.length) return '';
            const edu = education[idx];
            return `${edu.degree} from ${edu.institution} (${edu.graduationDate})${edu.additionalDetails ? `: ${edu.additionalDetails}` : ''}`;
        },
        improveWritingEntry: async (idx, data) => {
            if (typeof idx !== 'number' || idx < 0 || idx >= education.length) return;
            if (!data || typeof data.text !== 'string') return;

            const updatedEducation = [...education];
            updatedEducation[idx] = { ...updatedEducation[idx], additionalDetails: data.text };
            setEducation(updatedEducation);
            persist(updatedEducation);
        }
    }), [activeIndex, education, removed]);

    if (removed) {
        return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
    }

    if ((!education || education.length === 0 || (education.length === 1 && !education[0]?.degree && !education[0]?.institution)) && selectedSection !== 'education') {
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
                marginBottom: 30
            }}
        >
            <div
                ref={headingRef}
                contentEditable
                suppressContentEditableWarning
                onBlur={handleSectionHeadingBlur}
                onClick={handleSectionHeadingClick}
                style={headerStyle}
                data-placeholder="EDUCATION"
            >
                {sectionNames?.education || 'EDUCATION'}
            </div>
            {config.header?.line && (
              <div style={mergeStyles(config.header.line.style, sectionStyle?.headerLineOverrides || {})} />
            )}

            {/* Education entries */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 16 }}>
                {education.filter(edu => edu !== null && edu !== undefined).map((edu, idx) => (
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
                            padding: '12px',
                            transition: 'all 0.12s ease',
                            borderRadius: 4,
                            backgroundColor: activeIndex === idx ? '#f8f9fa' : 'transparent',
                            width: '100%',
                            boxSizing: 'border-box',
                        }}
                    >
                        {/* Degree and Institution Line */}
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'baseline',
                            marginBottom: '4px',
                            flexWrap: 'wrap',
                            gap: '8px',
                        }}>
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flex: '1 1 auto' }}>
                                <span
                                    data-field="degree"
                                    contentEditable
                                    suppressContentEditableWarning
                                    onBlur={() => handleFieldBlur(idx, 'degree')}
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
                                        minWidth: '150px',
                                    }}
                                    data-placeholder="Degree Name"
                                >
                                    {edu.degree}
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
                                    {edu.startDate}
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
                                    {edu.endDate}
                                </span>
                            </div>
                        </div>

                        {/* Institution */}
                        <div style={{ marginBottom: '8px' }}>
                            <span
                                data-field="institution"
                                contentEditable
                                suppressContentEditableWarning
                                onBlur={() => handleFieldBlur(idx, 'institution')}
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
                                data-placeholder="Institution Name"
                            >
                                {edu.institution}
                            </span>
                        </div>

                        {/* Description */}
                        {(edu.description || activeIndex === idx) && (
                            <div
                                data-field="description"
                                contentEditable
                                suppressContentEditableWarning
                                onBlur={() => handleFieldBlur(idx, 'description')}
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
                                }}
                                data-placeholder="• Relevant coursework, thesis, or achievements..."
                            >
                                {edu.description}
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
    );
});

Education.displayName = 'Temp10Education';

export default Education;