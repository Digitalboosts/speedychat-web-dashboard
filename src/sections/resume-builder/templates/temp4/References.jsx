import React, {
  forwardRef,
  useRef,
  useState,
  useEffect,
  useCallback,
  useImperativeHandle
} from 'react';
import { useResumeData } from '../../context/ResumeContext';

const References = forwardRef(({ sectionNames, referencesList, sectionStyle, templateId = 'temp4' }, ref) => {
  const { updateReferences, setSelectedSection, setResumeData, selectedSection } = useResumeData();
  const entryRefs = useRef([]);
  
  const initialReferences = referencesList && referencesList.length > 0 
    ? referencesList.filter(reference => 
        reference && (reference.name || reference.position || reference.company || reference.contact)
      )
    : [{ name: '', position: '', company: '', contact: '' }];
  
  const [references, setReferences] = useState(initialReferences);
  const [removed, setRemoved] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const mainBlue = '#23408e';
  const baseFontSize = sectionStyle?.fontSize || 14;

  useEffect(() => {
    const newReferences = referencesList && referencesList.length > 0 
      ? referencesList.filter(reference => 
          reference && (reference.name || reference.position || reference.company || reference.contact)
        )
      : [{ name: '', position: '', company: '', contact: '' }];
    setReferences(newReferences.length ? newReferences : [{ name: '', position: '', company: '', contact: '' }]);
    setRemoved(false);
    setActiveIndex(-1);
  }, [referencesList]);

  const persist = useCallback((nextReferences) => {
    const filteredReferences = nextReferences.filter(reference => 
      reference && (reference.name || reference.position || reference.company || reference.contact)
    );
    updateReferences(filteredReferences);
  }, [updateReferences]);

  const handleFieldBlur = (idx, fieldName) => {
    const el = entryRefs.current[idx]?.querySelector(`[data-field="${fieldName}"]`);
    if (!el) return;
    const text = el.textContent || '';
    setReferences((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], [fieldName]: text };
      persist(next);
      return next;
    });
  };

  const handleEntryClick = (idx, e) => {
    e.stopPropagation();
    setActiveIndex(idx);
    setSelectedSection('references');
  };

  const addEntry = () => {
    if (removed) {
      setRemoved(false);
      const newReferences = [{ name: 'Reference Name', position: 'Position Title', company: 'Company Name', contact: 'Email or Phone' }];
      setReferences(newReferences);
      persist(newReferences);
      setActiveIndex(0);
      return;
    }

    const updatedReferences = [...references];
    updatedReferences.push({ name: 'Reference Name', position: 'Position Title', company: 'Company Name', contact: 'Email or Phone' });
    setReferences(updatedReferences);
    persist(updatedReferences);
    setActiveIndex(updatedReferences.length - 1);
  };

  const deleteEntry = () => {
    if (activeIndex === -1) {
      setResumeData((resumeData) => {
        const { references, ...restData } = resumeData;
        return restData;
      });
      setRemoved(true);
      setSelectedSection(null);
      return;
    }

    if (activeIndex >= 0 && activeIndex < references.length) {
      const updatedReferences = [...references];
      updatedReferences.splice(activeIndex, 1);
      
      if (updatedReferences.length === 0) {
        setResumeData((resumeData) => {
          const { references, ...restData } = resumeData;
          return restData;
        });
        setRemoved(true);
        return;
      }
      
      setReferences(updatedReferences);
      persist(updatedReferences);
      const newIndex = Math.max(0, Math.min(activeIndex, updatedReferences.length - 1));
      setActiveIndex(newIndex);
    }
  };

  const moveUp = () => {
    if (activeIndex <= 0) return;
    
    const updatedReferences = [...references];
    [updatedReferences[activeIndex], updatedReferences[activeIndex - 1]] = 
    [updatedReferences[activeIndex - 1], updatedReferences[activeIndex]];
    
    setReferences(updatedReferences);
    persist(updatedReferences);
    setActiveIndex(activeIndex - 1);
  };

  const moveDown = () => {
    if (activeIndex >= references.length - 1) return;
    
    const updatedReferences = [...references];
    [updatedReferences[activeIndex], updatedReferences[activeIndex + 1]] = 
    [updatedReferences[activeIndex + 1], updatedReferences[activeIndex]];
    
    setReferences(updatedReferences);
    persist(updatedReferences);
    setActiveIndex(activeIndex + 1);
  };

  useImperativeHandle(ref, () => ({
    addEntry,
    deleteEntry,
    moveUp,
    moveDown,
    activeIndex,
    entriesCount: references.length,
    hasEntries: references.length > 0 && !removed,
    canMoveUp: activeIndex > 0 && activeIndex !== -1,
    canMoveDown: activeIndex < references.length - 1 && activeIndex !== -1,
    getToolbarAnchor: () => {
      if (activeIndex >= 0 && entryRefs.current[activeIndex]) {
        return entryRefs.current[activeIndex];
      }
      return null;
    },
    entryRefs: entryRefs.current
  }), [activeIndex, references, removed]);

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  if ((!references || references.length === 0) && selectedSection !== 'references') {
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
        {sectionNames?.references || 'REFERENCES'}
      </div>

      {/* References entries */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 8 }}>
        {references.filter(reference => reference !== null && reference !== undefined).map((reference, idx) => (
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
              padding: '12px',
              transition: 'all 0.12s ease',
              borderRadius: 4,
              backgroundColor: activeIndex === idx ? '#f7fafc' : 'transparent',
              width: '100%',
              boxSizing: 'border-box',
            }}
          >
            {/* Reference Name and Job Title */}
            <div style={{
              display: 'flex',
              alignItems: 'baseline',
              marginBottom: '8px',
              flexWrap: 'wrap',
              gap: '8px',
            }}>
              <span
                data-field="name"
                contentEditable
                suppressContentEditableWarning
                onBlur={() => handleFieldBlur(idx, 'name')}
                style={{
                  fontSize: baseFontSize + 1,
                  fontWeight: 700,
                  color: '#222',
                  fontFamily: 'Inter, Arial, sans-serif',
                  cursor: 'text',
                  outline: 'none',
                  border: 'none',
                  background: 'transparent',
                  padding: '2px 4px',
                  minWidth: '150px',
                }}
                data-placeholder="Reference Name"
              >
                {reference.name}
              </span>
              
              <span style={{ color: '#666', fontSize: baseFontSize }}>-</span>
              
              <span
                data-field="position"
                contentEditable
                suppressContentEditableWarning
                onBlur={() => handleFieldBlur(idx, 'position')}
                style={{
                  fontSize: baseFontSize,
                  fontWeight: 600,
                  color: mainBlue,
                  fontFamily: 'Inter, Arial, sans-serif',
                  cursor: 'text',
                  outline: 'none',
                  border: 'none',
                  background: 'transparent',
                  padding: '2px 4px',
                  minWidth: '120px',
                }}
                data-placeholder="Position Title"
              >
                {reference.position}
              </span>
            </div>
            
            {/* Company */}
            <div style={{ marginBottom: '8px' }}>
              <span
                data-field="company"
                contentEditable
                suppressContentEditableWarning
                onBlur={() => handleFieldBlur(idx, 'company')}
                style={{
                  fontSize: baseFontSize,
                  fontWeight: 500,
                  color: '#666',
                  fontFamily: 'Inter, Arial, sans-serif',
                  cursor: 'text',
                  outline: 'none',
                  border: 'none',
                  background: 'transparent',
                  padding: '2px 4px',
                  minWidth: '120px',
                }}
                data-placeholder="Company Name"
              >
                {reference.company}
              </span>
            </div>
            
            {/* Contact Information */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}>
              <span style={{ fontSize: baseFontSize - 1, color: '#888' }}>Contact:</span>
              <span
                data-field="contact"
                contentEditable
                suppressContentEditableWarning
                onBlur={() => handleFieldBlur(idx, 'contact')}
                style={{
                  fontSize: baseFontSize - 1,
                  color: mainBlue,
                  fontFamily: 'Inter, Arial, sans-serif',
                  cursor: 'text',
                  outline: 'none',
                  border: 'none',
                  background: 'transparent',
                  padding: '2px 4px',
                  minWidth: '150px',
                  textDecoration: reference.contact ? 'underline' : 'none',
                }}
                data-placeholder="Email or Phone"
              >
                {reference.contact}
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

References.displayName = 'Temp4References';

export default References;