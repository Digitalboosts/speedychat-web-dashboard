import React, {
    forwardRef,
    useRef,
    useState,
    useEffect,
    useCallback,
    useImperativeHandle
} from 'react';
import { useResumeData } from '../../context/ResumeContext';
import SectionWrapper from '../../components/SectionWrapper';
import DateRangeDisplay from 'src/components/DatePicker/DateRangeDisplay';
import { Box } from '@mui/material';

const Education = forwardRef(({ sectionNames, educationList, sectionStyle, templateId = 'temp7' }, ref) => {
    const { updateEducation, updateField, setSelectedSection, setResumeData, selectedSection, resumeData } = useResumeData();
    const entryRefs = useRef([]);
    const headingRef = useRef(null);

    // Get section settings from context
    const sectionSettings = resumeData?.educationSectionSettings || {
        showDegree: true,
        showInstitution: true,
        showLocation: true,
        showGraduationDate: true,
        showAdditionalDetails: true,
    };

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

    const handleFieldBlur = (index, field, e) => {
        const newValue = e.target.textContent || e.target.innerText || '';
        const updatedEducations = [...education];
        updatedEducations[index] = {
            ...updatedEducations[index],
            [field]: newValue,
        };
        setEducation(updatedEducations);
        persist(updatedEducations);
    };

    const handleDateChange = (index, field, value) => {
        const updatedEducations = [...education];
        updatedEducations[index] = {
            ...updatedEducations[index],
            [field]: value,
        };
        setEducation(updatedEducations);
        persist(updatedEducations);
    };

    const handlePresentChange = (index, isPresent) => {
        const updatedEducations = [...education];
        updatedEducations[index] = {
            ...updatedEducations[index],
            endDate: isPresent ? 'Present' : '',
            isPresent: isPresent,
        };
        setEducation(updatedEducations);
        persist(updatedEducations);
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
        const currentSectionNames = resumeData?.sectionName || {};
        const updatedSectionNames = {
            ...currentSectionNames,
            education: newHeading,
        };
        updateField('sectionName', updatedSectionNames);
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
        // If activeIndex is -1 (heading selected) or only one entry exists, delete entire section
        if (activeIndex === -1 || education.length === 1) {
            setResumeData((resumeData) => {
                const { education, ...restData } = resumeData;
                return restData;
            });
            setRemoved(true);
            setSelectedSection(null); // Clear selection when section is deleted
            return;
        }

        if (!education.length) return;
        const updatedEducations = education.filter((_, i) => i !== activeIndex);
        setEducation(updatedEducations);
        persist(updatedEducations);
        setActiveIndex(Math.max(0, activeIndex - (activeIndex === education.length - 1 ? 1 : 0)));
    };

    const moveUp = () => {
        if (activeIndex <= 0) return;
        const newIndex = activeIndex - 1;
        const updatedEducations = [...education];
        [updatedEducations[activeIndex - 1], updatedEducations[activeIndex]] = [
            updatedEducations[activeIndex],
            updatedEducations[activeIndex - 1],
        ];
        setEducation(updatedEducations);
        persist(updatedEducations);
        setActiveIndex(newIndex);
    };

    const moveDown = () => {
        if (activeIndex >= education.length - 1) return;
        const newIndex = activeIndex + 1;
        const updatedEducations = [...education];
        [updatedEducations[activeIndex + 1], updatedEducations[activeIndex]] = [
            updatedEducations[activeIndex],
            updatedEducations[activeIndex + 1],
        ];
        setEducation(updatedEducations);
        persist(updatedEducations);
        setActiveIndex(newIndex);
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
            if (activeIndex === -1) return headingRef.current;
            return entryRefs.current[activeIndex] || null;
        },
        entryRefs: entryRefs.current,
        getEntryText: (idx) => {
            if (typeof idx !== 'number' || idx < 0 || idx >= education.length) return '';
            const node = entryRefs.current[idx];
            if (!node) return '';
            return node.textContent || '';
        },
        improveWritingEntry: async (idx, data) => {
            if (typeof idx !== 'number' || idx < 0 || idx >= education.length) return;
            if (!data || typeof data.text !== 'string') return;
            const updated = [...education];
            updated[idx] = { ...updated[idx], additionalDetails: data.text };
            setEducation(updated);
            persist(updated);
        }
    }), [activeIndex, education, removed]);

    if (removed) {
        return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
    }

    if ((!education || education.length === 0 || (education.length === 1 && !education[0]?.degree && !education[0]?.institution)) && selectedSection !== 'education') {
        return null;
    }

    const baseFontSize = sectionStyle?.fontSize || 14;

    // Calculate effective settings - show all fields if any entry is completely empty
    const allFieldsEmpty = education.some(edu =>
        !edu.degree?.trim() &&
        !edu.institution?.trim() &&
        !edu.location?.trim() &&
        !edu.startDate?.trim() &&
        !edu.endDate?.trim() &&
        !edu.additionalDetails?.trim()
    );
    
    const effectiveSectionSettings = allFieldsEmpty
        ? {
            showDegree: true,
            showInstitution: true,
            showLocation: true,
            showGraduationDate: true,
            showAdditionalDetails: true,
        }
        : sectionSettings;

    return (
        <SectionWrapper
            key={`education-${JSON.stringify(sectionSettings)}`}
            sectionKey="education"
            toolbar={{
                add: addEntry,
                delete: deleteEntry,
                moveUp: moveUp,
                moveDown: moveDown,
                settingsOptions: [
                    { key: 'showDegree', label: 'Degree' },
                    { key: 'showInstitution', label: 'Institution' },
                    { key: 'showLocation', label: 'Location' },
                    { key: 'showGraduationDate', label: 'Graduation Date' },
                    { key: 'showAdditionalDetails', label: 'Additional Details' },
                ],
                onSettingsChange: (nextSettings) => {
                    updateField('educationSectionSettings', nextSettings);
                },
                initialSettingsValues: {
                    showDegree: sectionSettings.showDegree !== false,
                    showInstitution: sectionSettings.showInstitution !== false,
                    showLocation: sectionSettings.showLocation !== false,
                    showGraduationDate: sectionSettings.showGraduationDate !== false,
                    showAdditionalDetails: sectionSettings.showAdditionalDetails !== false,
                },
            }}
            childRef={ref}
        >
            <section
                data-section="education"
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
                            data-placeholder="ACADEMIC HISTORY"
                            style={{ outline: 'none', display: 'inline-block' }}
                        >
                            {sectionNames?.education || 'ACADEMIC HISTORY'}
                        </span>
                    </h3>
                    <div style={{ flex: 1, height: 2, backgroundColor: '#2B8A8A', opacity: 0.95 }} />
                </div>

                {/* Education entries */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 5 }}>
                    {education.filter(edu => edu !== null && edu !== undefined).map((edu, idx) => (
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
                                transition: 'all 0.12s ease',
                                borderRadius: 4,
                                width: '100%',
                                boxSizing: 'border-box',
                            }}
                        >
                            {/* Degree and Date Line */}
                            {(effectiveSectionSettings.showDegree !== false || effectiveSectionSettings.showGraduationDate !== false) && (
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'baseline',
                                    marginBottom: '8px',
                                    flexWrap: 'wrap',
                                    gap: '8px',
                                }}>
                                    {effectiveSectionSettings.showDegree !== false && (
                                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flex: '1 1 auto' }}>
                                            <span
                                                contentEditable
                                                suppressContentEditableWarning
                                                onBlur={(e) => handleFieldBlur(idx, 'degree', e)}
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
                                                {edu.degree ? (edu.major ? `${edu.degree} in ${edu.major}` : edu.degree) : edu.major || ''}
                                            </span>
                                        </div>
                                    )}

                                    {/* Date Range */}
                                    {effectiveSectionSettings.showGraduationDate !== false && (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
                                            <DateRangeDisplay
                                                startDate={edu.startDate}
                                                endDate={edu.graduationDate || edu.endDate}
                                                onStartDateChange={(value) => handleDateChange(idx, 'startDate', value)}
                                                onEndDateChange={(value) => handleDateChange(idx, 'graduationDate', value)}
                                                onPresentChange={(isPresent) => handlePresentChange(idx, isPresent)}
                                                isPresent={edu.isPresent}
                                                style={{
                                                    fontSize: baseFontSize - 1,
                                                    color: '#777',
                                                    fontFamily: 'Arial, sans-serif',
                                                }}
                                            />
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Institution and Location */}
                            {(effectiveSectionSettings.showInstitution !== false || effectiveSectionSettings.showLocation !== false) && (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 8 }}>
                                    {effectiveSectionSettings.showInstitution !== false && (
                                        <div
                                            contentEditable
                                            suppressContentEditableWarning
                                            onBlur={(e) => handleFieldBlur(idx, 'institution', e)}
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
                                            {edu.institution || ''}
                                        </div>
                                    )}
                                    
                                    {effectiveSectionSettings.showLocation !== false && (edu.location || effectiveSectionSettings.showInstitution !== false) && (
                                        <>
                                            {effectiveSectionSettings.showInstitution !== false && (
                                                <span style={{ color: '#666', fontSize: baseFontSize - 1 }}>•</span>
                                            )}
                                            <div
                                                contentEditable
                                                suppressContentEditableWarning
                                                onBlur={(e) => handleFieldBlur(idx, 'location', e)}
                                                style={{
                                                    fontSize: baseFontSize - 1,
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
                                                {edu.location || ''}
                                            </div>
                                        </>
                                    )}
                                </div>
                            )}

                            {/* Additional Details */}
                            {effectiveSectionSettings.showAdditionalDetails !== false && (
                                <div
                                    contentEditable
                                    suppressContentEditableWarning
                                    onBlur={(e) => handleFieldBlur(idx, 'additionalDetails', e)}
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
                                    {edu.additionalDetails || edu.description || ''}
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

Education.displayName = 'Temp7Education';

export default Education;