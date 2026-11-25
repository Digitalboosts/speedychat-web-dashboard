import React, {
  forwardRef,
  useRef,
  useState,
  useEffect,
  useCallback,
  useImperativeHandle
} from 'react';
import { useResumeData } from '../../context/ResumeContext';

const Languages = forwardRef(({ sectionNames, languagesList, sectionStyle, templateId = 'temp4' }, ref) => {
  const { updateLanguages, setSelectedSection, setResumeData, selectedSection } = useResumeData();
  const entryRefs = useRef([]);
  
  const initialLanguages = languagesList && languagesList.length > 0 
    ? languagesList.filter(lang => 
        lang && (lang.name || lang.proficiency)
      )
    : [{ name: '', proficiency: '' }];
  
  const [languages, setLanguages] = useState(initialLanguages);
  const [removed, setRemoved] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const mainBlue = '#23408e';
  const baseFontSize = sectionStyle?.fontSize || 14;

  useEffect(() => {
    const newLanguages = languagesList && languagesList.length > 0 
      ? languagesList.filter(lang => 
          lang && (lang.name || lang.proficiency)
        )
      : [{ name: '', proficiency: '' }];
    setLanguages(newLanguages.length ? newLanguages : [{ name: '', proficiency: '' }]);
    setRemoved(false);
    setActiveIndex(-1);
  }, [languagesList]);

  const persist = useCallback((nextLanguages) => {
    const filteredLanguages = nextLanguages.filter(lang => 
      lang && (lang.name || lang.proficiency)
    );
    updateLanguages(filteredLanguages);
  }, [updateLanguages]);

  const handleFieldBlur = (idx, fieldName) => {
    const el = entryRefs.current[idx]?.querySelector(`[data-field="${fieldName}"]`);
    if (!el) return;
    const text = el.textContent || '';
    setLanguages((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], [fieldName]: text };
      persist(next);
      return next;
    });
  };

  const handleEntryClick = (idx, e) => {
    e.stopPropagation();
    setActiveIndex(idx);
    setSelectedSection('languages');
  };

  const addEntry = () => {
    if (removed) {
      setRemoved(false);
      const newLanguages = [{ name: 'Language Name', proficiency: 'Proficiency Level' }];
      setLanguages(newLanguages);
      persist(newLanguages);
      setActiveIndex(0);
      return;
    }

    const updatedLanguages = [...languages];
    updatedLanguages.push({ name: 'Language Name', proficiency: 'Proficiency Level' });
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
      if (activeIndex >= 0 && entryRefs.current[activeIndex]) {
        return entryRefs.current[activeIndex];
      }
      return null;
    },
    entryRefs: entryRefs.current
  }), [activeIndex, languages, removed]);

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  if ((!languages || languages.length === 0) && selectedSection !== 'languages') {
    return null;
  }

  return (
    <section style={{ position: 'relative', width: '100%', ...sectionStyle, backgroundColor: 'transparent' }}>
      {/* Blue section heading */}
      <div style={{
        background: mainBlue,
        color: '#fff',
        fontWeight: 700,
        fontSize: 16,
        padding: '6px 16px',
        borderRadius: 4,
        marginTop: 24,
        marginBottom: 12,
        letterSpacing: 0.5,
        textTransform: 'uppercase',
        width: 'fit-content',
        boxShadow: '0 1px 4px rgba(35,64,142,0.08)',
      }}>
        {sectionNames?.languages || 'LANGUAGES'}
      </div>

      {/* Languages entries */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 8 }}>
        {languages.filter(lang => lang !== null && lang !== undefined).map((lang, idx) => (
          <div
            key={idx}
            ref={el => entryRefs.current[idx] = el}
            onClick={(e) => handleEntryClick(idx, e)}
            style={{
              cursor: 'pointer',
              outline: 'none',
              border: activeIndex === idx ? '2px solid ' + mainBlue : '2px solid transparent',
              background: 'transparent',
              margin: 0,
              padding: '8px 12px',
              transition: 'all 0.12s ease',
              borderRadius: 4,
              backgroundColor: activeIndex === idx ? '#f7fafc' : 'transparent',
              width: '100%',
              boxSizing: 'border-box',
            }}
          >
            {/* Language Name and Proficiency */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px',
            }}>
              <span
                data-field="name"
                contentEditable
                suppressContentEditableWarning
                onBlur={() => handleFieldBlur(idx, 'name')}
                style={{
                  fontSize: baseFontSize,
                  fontWeight: 600,
                  color: '#222',
                  fontFamily: 'Inter, Arial, sans-serif',
                  cursor: 'text',
                  outline: 'none',
                  border: 'none',
                  background: 'transparent',
                  padding: '2px 4px',
                  minWidth: '120px',
                  flex: '1 1 auto',
                }}
                data-placeholder="Language Name"
              >
                {lang.name}
              </span>
              
              <span
                data-field="proficiency"
                contentEditable
                suppressContentEditableWarning
                onBlur={() => handleFieldBlur(idx, 'proficiency')}
                style={{
                  fontSize: baseFontSize - 1,
                  fontWeight: 500,
                  color: mainBlue,
                  fontFamily: 'Inter, Arial, sans-serif',
                  cursor: 'text',
                  outline: 'none',
                  border: 'none',
                  background: 'transparent',
                  padding: '2px 8px',
                  borderRadius: 12,
                  backgroundColor: 'rgba(35,64,142,0.1)',
                  minWidth: '80px',
                  textAlign: 'center',
                  flexShrink: 0,
                }}
                data-placeholder="Proficiency"
              >
                {lang.proficiency}
              </span>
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

Languages.displayName = 'Temp4Languages';

export default Languages;