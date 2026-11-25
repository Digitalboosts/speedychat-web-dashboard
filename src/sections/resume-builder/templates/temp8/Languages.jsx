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

const Languages = forwardRef(({ sectionNames, languages: languagesList, sectionStyle, templateId = 'temp8' }, ref) => {
    const { updateLanguages, setSelectedSection, setResumeData, selectedSection, updateField, resumeData } = useResumeData();
    
    // Section settings for field visibility
    const sectionSettings = resumeData?.languagesSectionSettings || {
        showLanguage: true,
        showProficiency: true,
    };
    const entryRefs = useRef([]);
    const headingRef = useRef(null);

    const initialLanguages = languagesList && languagesList.length > 0
        ? languagesList.filter(lang =>
            lang && (lang.language || lang.proficiency)
        )
        : [{ language: '', proficiency: '' }];

    const [languages, setLanguages] = useState(initialLanguages);
    const [removed, setRemoved] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);

    useEffect(() => {
        const newLanguages = languagesList && languagesList.length > 0
            ? languagesList.filter(lang =>
                lang && (lang.language || lang.proficiency)
            )
            : [{ language: '', proficiency: '' }];
        setLanguages(newLanguages.length ? newLanguages : [{ language: '', proficiency: '' }]);
        setRemoved(false);
        setActiveIndex(-1);
    }, [languagesList]);

    useEffect(() => {
        if (selectedSection !== 'languages') {
            setActiveIndex(-1);
        }
    }, [selectedSection]);

    const persist = useCallback((nextLanguages) => {
        const filteredLanguages = nextLanguages.filter(lang =>
            lang && (lang.language || lang.proficiency)
        );
        updateLanguages(filteredLanguages);
    }, [updateLanguages]);

    const handleFieldBlur = (idx, fieldName) => {
        const el = entryRefs.current[idx]?.querySelector(`[data-field="${fieldName}"]`);
        if (!el) return;
        const text = el.textContent || '';
        
        // Clear the element if it's empty to show placeholder
        if (!text.trim()) {
            el.innerHTML = '';
        }
        
        setLanguages((prev) => {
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
        setSelectedSection('languages');
    };

    const handleSectionHeadingClick = (e) => {
        e.stopPropagation();
        setActiveIndex(-1);
        setSelectedSection('languages');
    };

    const handleSectionHeadingBlur = (e) => {
        const newHeading = e.target.textContent || e.target.innerHTML;
        const currentSectionNames = resumeData?.sectionName || {};
        const updatedSectionNames = {
            ...currentSectionNames,
            languages: newHeading,
        };
        updateField('sectionName', updatedSectionNames);
    };

    const addEntry = () => {
        if (removed) {
            setRemoved(false);
            const newLanguages = [{ language: '', proficiency: '' }];
            setLanguages(newLanguages);
            persist(newLanguages);
            setActiveIndex(0);
            return;
        }

        const updatedLanguages = [...languages];
        updatedLanguages.push({ language: '', proficiency: '' });
        setLanguages(updatedLanguages);
        persist(updatedLanguages);
        setActiveIndex(updatedLanguages.length - 1);
    };

    const deleteEntry = () => {
        if (activeIndex === -1) {
            setResumeData((resumeData) => {
                const { languages, ...restData } = resumeData;
                return restData;
            });
            setRemoved(true);
            setSelectedSection(null);
            return;
        }

        if (activeIndex >= 0 && activeIndex < languages.length) {
            const updatedLanguages = [...languages];
            updatedLanguages.splice(activeIndex, 1);

            if (updatedLanguages.length === 0) {
                setResumeData((resumeData) => {
                    const { languages, ...restData } = resumeData;
                    return restData;
                });
                setRemoved(true);
                return;
            }

            setLanguages(updatedLanguages);
            persist(updatedLanguages);
            const newIndex = Math.max(0, Math.min(activeIndex, updatedLanguages.length - 1));
            setActiveIndex(newIndex);
        }
    };

    const moveUp = () => {
        if (activeIndex <= 0) return;

        const updatedLanguages = [...languages];
        [updatedLanguages[activeIndex], updatedLanguages[activeIndex - 1]] =
            [updatedLanguages[activeIndex - 1], updatedLanguages[activeIndex]];

        setLanguages(updatedLanguages);
        persist(updatedLanguages);
        setActiveIndex(activeIndex - 1);
    };

    const moveDown = () => {
        if (activeIndex >= languages.length - 1) return;

        const updatedLanguages = [...languages];
        [updatedLanguages[activeIndex], updatedLanguages[activeIndex + 1]] =
            [updatedLanguages[activeIndex + 1], updatedLanguages[activeIndex]];

        setLanguages(updatedLanguages);
        persist(updatedLanguages);
        setActiveIndex(activeIndex + 1);
    };

    useImperativeHandle(ref, () => ({
        addEntry,
        deleteEntry,
        moveUp,
        moveDown,
        activeIndex,
        entriesCount: languages.length,
        hasEntries: languages.length > 0 && !removed,
        canMoveUp: activeIndex > 0 && activeIndex !== -1,
        canMoveDown: activeIndex < languages.length - 1 && activeIndex !== -1,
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
            if (typeof idx !== 'number' || idx < 0 || idx >= languages.length) return '';
            const lang = languages[idx];
            return `${lang.language} (${lang.proficiency})`;
        },
        improveWritingEntry: async (idx, data) => {
            // Languages section doesn't typically need AI writing improvement
            return;
        }
    }), [activeIndex, languages, removed]);

    if (removed) {
        return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
    }

    if ((!languages || languages.length === 0 || (languages.length === 1 && !languages[0]?.language && !languages[0]?.proficiency)) && selectedSection !== 'languages') {
        return null;
    }

    const baseFontSize = sectionStyle?.fontSize || 14;

    return (
        <SectionWrapper
            sectionKey="languages"
            toolbar={{
                add: addEntry,
                delete: deleteEntry,
                moveUp: moveUp,
                moveDown: moveDown,
                settingsOptions: [
                    { key: 'showLanguage', label: 'Language' },
                    { key: 'showProficiency', label: 'Proficiency' },
                ],
                onSettingsChange: (nextSettings) => {
                    updateField('languagesSectionSettings', nextSettings);
                },
                initialSettingsValues: {
                    showLanguage: sectionSettings.showLanguage !== false,
                    showProficiency: sectionSettings.showProficiency !== false,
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
                    data-placeholder="LANGUAGES"
                >{sectionNames?.languages || 'LANGUAGES'}</h3>

                {/* Languages entries */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
                    {languages.filter(lang => lang !== null && lang !== undefined).map((lang, idx) => (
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
                                padding: '4px',
                            }}
                        >
                            {/* Language and Proficiency Line */}
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                flexWrap: 'nowrap',
                            }}>
                                {sectionSettings.showLanguage && (
                                    <span
                                        data-field="language"
                                        contentEditable
                                        suppressContentEditableWarning
                                        onBlur={() => handleFieldBlur(idx, 'language')}
                                        onInput={(e) => handleFieldInput(idx, 'language', e)}
                                        style={{
                                            fontSize: baseFontSize,
                                            fontWeight: 600,
                                            color: '#333',
                                            fontFamily: 'Arial, sans-serif',
                                            cursor: 'text',
                                            outline: 'none',
                                            border: 'none',
                                            background: 'transparent',
                                            padding: '2px 4px',
                                            minWidth: '80px',
                                            flex: '1',
                                        }}
                                        data-placeholder="Language"
                                    >
                                        {lang.language}
                                    </span>
                                )}

                                {sectionSettings.showLanguage && sectionSettings.showProficiency && (
                                    <span style={{ color: '#333', fontSize: baseFontSize }}>•</span>
                                )}

                                {sectionSettings.showProficiency && (
                                    <span
                                        data-field="proficiency"
                                        contentEditable
                                        suppressContentEditableWarning
                                        onBlur={() => handleFieldBlur(idx, 'proficiency')}
                                        onInput={(e) => handleFieldInput(idx, 'proficiency', e)}
                                        style={{
                                            fontSize: baseFontSize,
                                            fontWeight: 400,
                                            color: '#555',
                                            fontFamily: 'Arial, sans-serif',
                                            cursor: 'text',
                                            outline: 'none',
                                            border: 'none',
                                            background: 'transparent',
                                            padding: '2px 4px',
                                            minWidth: '80px',
                                            flex: '1',
                                        }}
                                        data-placeholder="Proficiency Level"
                                    >
                                        {lang.proficiency}
                                    </span>
                                )}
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
        </SectionWrapper>
    );
});

Languages.displayName = 'Temp8Languages';

export default Languages;