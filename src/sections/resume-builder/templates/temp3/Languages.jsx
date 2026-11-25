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
import { toast } from 'sonner';

const Languages = forwardRef(({ sectionNames, languages, sectionStyle, templateId = 'temp3' }, ref) => {
  const { updateLanguages, setSelectedSection, setResumeData, selectedSection } = useResumeData();
  const entryRefs = useRef([]);
  const headingRef = useRef(null);
  
  const [languagesList, setLanguagesList] = useState(languages || []);
  const [removed, setRemoved] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    setLanguagesList(languages || []);
    setRemoved(false);
    setActiveIndex(-1);
  }, [languages]);

  useEffect(() => {
    if (selectedSection !== 'languages') {
      setActiveIndex(-1);
    }
  }, [selectedSection]);

  const persist = useCallback((nextLanguages) => {
    updateLanguages(nextLanguages);
  }, [updateLanguages]);

  const handleFieldBlur = (index, field, e) => {
    const newValue = e.target.textContent || e.target.innerText || '';
    const updatedLanguages = [...languagesList];
    updatedLanguages[index] = {
      ...updatedLanguages[index],
      [field]: newValue,
    };
    setLanguagesList(updatedLanguages);
    persist(updatedLanguages);
  };

  const handleLanguageClick = (idx, e) => {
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
  };

  const addEntry = () => {
    if (removed) {
      setRemoved(false);
      const newLanguage = { name: '', proficiency: '' };
      const newLanguages = [newLanguage];
      setLanguagesList(newLanguages);
      persist(newLanguages);
      setActiveIndex(0);
      return;
    }

    const newLanguage = { name: '', proficiency: '' };
    const updatedLanguages = [...languagesList, newLanguage];
    setLanguagesList(updatedLanguages);
    persist(updatedLanguages);
    setActiveIndex(updatedLanguages.length - 1);

    setTimeout(() => {
      const newIndex = updatedLanguages.length - 1;
      if (entryRefs.current[newIndex]) {
        const nameElement = entryRefs.current[newIndex].querySelector('[data-field="name"]');
        if (nameElement) {
          nameElement.focus();
          const range = document.createRange();
          range.selectNodeContents(nameElement);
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
        const { languages, ...restData } = resumeData;
        return restData;
      });
      setRemoved(true);
      setSelectedSection(null);
      return;
    }

    if (activeIndex >= 0 && activeIndex < languagesList.length) {
      const updatedLanguages = [...languagesList];
      updatedLanguages.splice(activeIndex, 1);
      
      if (updatedLanguages.length === 0) {
        setResumeData((resumeData) => {
          const { languages, ...restData } = resumeData;
          return restData;
        });
        setRemoved(true);
        return;
      }
      
      setLanguagesList(updatedLanguages);
      persist(updatedLanguages);
      const newIndex = Math.max(0, Math.min(activeIndex, updatedLanguages.length - 1));
      setActiveIndex(newIndex);
    }
  };

  const moveUp = () => {
    if (activeIndex <= 0) return;
    
    const updatedLanguages = [...languagesList];
    [updatedLanguages[activeIndex], updatedLanguages[activeIndex - 1]] = 
    [updatedLanguages[activeIndex - 1], updatedLanguages[activeIndex]];
    
    setLanguagesList(updatedLanguages);
    persist(updatedLanguages);
    setActiveIndex(activeIndex - 1);
  };

  const moveDown = () => {
    if (activeIndex >= languagesList.length - 1) return;
    
    const updatedLanguages = [...languagesList];
    [updatedLanguages[activeIndex], updatedLanguages[activeIndex + 1]] = 
    [updatedLanguages[activeIndex + 1], updatedLanguages[activeIndex]];
    
    setLanguagesList(updatedLanguages);
    persist(updatedLanguages);
    setActiveIndex(activeIndex + 1);
  };

  useImperativeHandle(ref, () => ({
    addEntry,
    deleteEntry,
    moveUp,
    moveDown,
    activeIndex,
    entriesCount: languagesList.length,
    hasEntries: languagesList.length > 0 && !removed,
    canMoveUp: activeIndex > 0 && activeIndex !== -1,
    canMoveDown: activeIndex < languagesList.length - 1 && activeIndex !== -1,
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
      if (typeof idx !== 'number' || idx < 0 || idx >= languagesList.length) return '';
      const lang = languagesList[idx];
      return `${lang.name || ''} - ${lang.proficiency || ''}`;
    },
    improveWritingEntry: async (idx, data) => {
      if (typeof idx !== 'number' || idx < 0 || idx >= languagesList.length) return;
      if (!data || typeof data.text !== 'string') return;
      
      const updatedLanguages = [...languagesList];
      updatedLanguages[idx] = { ...updatedLanguages[idx], name: data.text };
      setLanguagesList(updatedLanguages);
      persist(updatedLanguages);
    }
  }), [activeIndex, languagesList, removed]);

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  if ((!languagesList || languagesList.length === 0) && selectedSection !== 'languages') {
    return null;
  }

  const accentGreen = sectionStyle?.primaryColor || '#2ca58d';
  const dividerColor = sectionStyle?.secondaryColor || '#2ca58d';
  const baseFontSize = sectionStyle?.fontSize || 14;

  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        ...sectionStyle,
        backgroundColor: 'transparent',
      }}
    >
      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '24px',
        width: '100%',
      }}>
        <div style={{ 
          width: '18%', 
          flexShrink: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start'
        }}>
          <span
            ref={headingRef}
            contentEditable
            suppressContentEditableWarning
            onBlur={handleSectionHeadingBlur}
            onClick={handleSectionHeadingClick}
            style={{
              color: accentGreen,
              fontWeight: 900,
              fontSize: 18,
              letterSpacing: 0.8,
              textTransform: 'uppercase',
              cursor: 'text',
              outline: 'none',
              border: 'none',
              background: 'transparent',
              padding: 0,
              marginTop: 10,
              marginBottom: 6,
              lineHeight: 1.2,
              width: '100%',
              textAlign: 'left',
              fontFamily: 'Arial, sans-serif',
            }}
            data-placeholder="LANGUAGES"
          >
            {sectionNames?.languages || 'LANGUAGES'}
          </span>
        </div>

        <div style={{ 
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}>
          <div style={{
            width: '100%',
            height: 3,
            background: sectionStyle?.secondaryColor || dividerColor,
            marginBottom: 8,
            borderRadius: 1,
            opacity: 0.9,
          }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {languagesList.map((language, idx) => (
              <div
                key={idx}
                ref={el => entryRefs.current[idx] = el}
                onClick={(e) => handleLanguageClick(idx, e)}
                style={{
                  border: activeIndex === idx ? `2px solid ${accentGreen}` : '2px solid transparent',
                  borderRadius: 6,
                  padding: activeIndex === idx ? '8px' : '0',
                  backgroundColor: activeIndex === idx ? `${accentGreen}08` : 'transparent',
                  transition: 'all 0.2s ease',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                <div
                  data-field="name"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => handleFieldBlur(idx, 'name', e)}
                  style={{
                    fontSize: baseFontSize,
                    fontWeight: 600,
                    color: '#222',
                    fontFamily: sectionStyle?.fontFamily || 'Arial, sans-serif',
                    outline: 'none',
                    border: 'none',
                    background: 'transparent',
                    lineHeight: 1.4,
                    flex: 1,
                  }}
                  data-placeholder="Language"
                >
                  {language.name || ''}
                </div>
                
                <span style={{ color: '#666', fontSize: baseFontSize - 1 }}>•</span>
                
                <div
                  data-field="proficiency"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => handleFieldBlur(idx, 'proficiency', e)}
                  style={{
                    fontSize: baseFontSize - 1,
                    color: accentGreen,
                    fontFamily: sectionStyle?.fontFamily || 'Arial, sans-serif',
                    outline: 'none',
                    border: 'none',
                    background: 'transparent',
                    lineHeight: 1.4,
                    fontWeight: 500,
                  }}
                  data-placeholder="Proficiency Level"
                >
                  {language.proficiency || ''}
                </div>
              </div>
            ))}
          </div>
        </div>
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

Languages.displayName = 'Temp3Languages';

export default Languages;