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

const Education = forwardRef(({ sectionNames, educationList, sectionStyle, templateId = 'temp8' }, ref) => {
    const { updateEducation, setSelectedSection, setResumeData, selectedSection, updateField, resumeData } = useResumeData();
    
    // Section settings for field visibility
    const sectionSettings = resumeData?.educationSectionSettings || {
        showDegree: true,
        showInstitution: true,
        showLocation: true,
        showGraduationDate: true,
        showAdditionalDetails: true,
    };
    const entryRefs = useRef([]);
    const headingRef = useRef(null);

        const initialEducations = educationList && educationList.length > 0
        ? educationList.filter(edu =>
            edu && (edu.degree || edu.major || edu.institution || edu.location || edu.graduationDate || edu.additionalDetails || edu.startDate || edu.endDate)
        )
        : [{ degree: '', major: '', institution: '', location: '', startDate: '', endDate: '', isPresent: false, graduationDate: '', additionalDetails: '' }];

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
        
        // Clear the element if it's empty to show placeholder
        if (!text.trim()) {
            el.innerHTML = '';
        }
        
        setEducation((prev) => {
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

    const handleDateChange = (index, field, value) => {
        const updatedEducations = [...education];
        updatedEducations[index] = {
            ...updatedEducations[index],
            [field]: value,
        };
        setEducation(updatedEducations);
        persist(updatedEducations);
        
        // Update the global resume data context
        updateField('education', updatedEducations);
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
        
        // Update the global resume data context
        updateField('education', updatedEducations);
    };

    const addEntry = () => {
        if (removed) {
            setRemoved(false);
            const newEducation = [{ degree: '', major: '', institution: '', location: '', startDate: '', endDate: '', isPresent: false, graduationDate: '', additionalDetails: '' }];
            setEducation(newEducation);
            persist(newEducation);
            setActiveIndex(0);
            return;
        }

        const updatedEducation = [...education];
        updatedEducation.push({ degree: '', major: '', institution: '', location: '', startDate: '', endDate: '', isPresent: false, graduationDate: '', additionalDetails: '' });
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
        <SectionWrapper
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
            styleOverrides={sectionStyle}
        >
            <section
                style={{
                    position: 'relative',
                    width: '100%',
                    ...sectionStyle,
                    backgroundColor: 'transparent',
                    // marginBottom: 30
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
                    data-placeholder="EDUCATION"
                >{sectionNames?.education || 'EDUCATION'}</h3>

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
                            // padding: '12px',
                            transition: 'all 0.12s ease',
                            borderRadius: 4,
                            backgroundColor: activeIndex === idx ? '#f8f9fa' : 'transparent',
                            width: '100%',
                            boxSizing: 'border-box',
                        }}
                    >
                        {/* Degree and Date Line */}
                        <div style={{
                            display: 'flex',
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'baseline',
                            marginBottom: '4px',
                            flexWrap: 'nowrap',
                            gap: '8px',
                        }}>
                            {sectionSettings.showDegree && (
                                <span
                                    data-field="degree"
                                    contentEditable
                                    suppressContentEditableWarning
                                    onBlur={() => handleFieldBlur(idx, 'degree')}
                                    onInput={(e) => handleFieldInput(idx, 'degree', e)}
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
                                    data-placeholder="Degree Name"
                                >
                                    {edu.degree}
                                </span>
                            )}

                            {/* Date Range with DateRangeDisplay */}
                            {sectionSettings.showGraduationDate && (
                                <div style={{ 
                                    display: 'flex', 
                                    alignItems: 'center', 
                                    gap: '4px', 
                                    flexShrink: 0,
                                    maxWidth: '35%',
                                    minWidth: '120px',
                                }}>
                                    <DateRangeDisplay
                                        startDate={edu.startDate || edu.graduationDate}
                                        endDate={edu.endDate || edu.graduationDate}
                                        isPresent={edu.isPresent}
                                        onStartDateChange={(value) => handleDateChange(idx, 'startDate', value)}
                                        onEndDateChange={(value) => handleDateChange(idx, 'endDate', value)}
                                        onPresentChange={(isPresent) => handlePresentChange(idx, isPresent)}
                                        style={{
                                            fontSize: baseFontSize - 1,
                                            color: '#777',
                                            fontFamily: 'Arial, sans-serif',
                                        }}
                                        compact={true}
                                    />
                                </div>
                            )}
                        </div>

                        {/* Institution */}
                        {sectionSettings.showInstitution && (
                            <div style={{ marginBottom: '8px' }}>
                                <span
                                    data-field="institution"
                                    contentEditable
                                    suppressContentEditableWarning
                                    onBlur={() => handleFieldBlur(idx, 'institution')}
                                    onInput={(e) => handleFieldInput(idx, 'institution', e)}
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
                        )}

                        {/* Location */}
                        {sectionSettings.showLocation && (
                            <div style={{ marginBottom: '8px' }}>
                                <span
                                    data-field="location"
                                    contentEditable
                                    suppressContentEditableWarning
                                    onBlur={() => handleFieldBlur(idx, 'location')}
                                    onInput={(e) => handleFieldInput(idx, 'location', e)}
                                    style={{
                                        fontSize: baseFontSize - 1,
                                        fontStyle: 'italic',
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
                                    {edu.location}
                                </span>
                            </div>
                        )}

                        {/* Description */}
                        {sectionSettings.showAdditionalDetails && (
                            <div
                                data-field="additionalDetails"
                                contentEditable
                                suppressContentEditableWarning
                                onBlur={() => handleFieldBlur(idx, 'additionalDetails')}
                                onInput={(e) => handleFieldInput(idx, 'additionalDetails', e)}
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
                                data-placeholder="• Relevant coursework, thesis, or achievements..."
                            >
                                {edu.additionalDetails}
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

Education.displayName = 'Temp8Education';

export default Education;