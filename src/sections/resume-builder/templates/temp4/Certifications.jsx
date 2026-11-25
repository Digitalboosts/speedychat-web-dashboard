import React, {
  forwardRef,
  useRef,
  useState,
  useEffect,
  useCallback,
  useImperativeHandle
} from 'react';
import { useResumeData } from '../../context/ResumeContext';

const Certifications = forwardRef(({ sectionNames, certificationsList, sectionStyle, templateId = 'temp4' }, ref) => {
  const { updateCertifications, setSelectedSection, setResumeData, selectedSection } = useResumeData();
  const entryRefs = useRef([]);
  
  const initialCertifications = certificationsList && certificationsList.length > 0 
    ? certificationsList.filter(cert => 
        cert && (cert.name || cert.issuer || cert.date || cert.description)
      )
    : [{ name: '', issuer: '', date: '', description: '' }];
  
  const [certifications, setCertifications] = useState(initialCertifications);
  const [removed, setRemoved] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const mainBlue = '#23408e';
  const baseFontSize = sectionStyle?.fontSize || 14;

  useEffect(() => {
    const newCertifications = certificationsList && certificationsList.length > 0 
      ? certificationsList.filter(cert => 
          cert && (cert.name || cert.issuer || cert.date || cert.description)
        )
      : [{ name: '', issuer: '', date: '', description: '' }];
    setCertifications(newCertifications.length ? newCertifications : [{ name: '', issuer: '', date: '', description: '' }]);
    setRemoved(false);
    setActiveIndex(-1);
  }, [certificationsList]);

  const persist = useCallback((nextCertifications) => {
    const filteredCertifications = nextCertifications.filter(cert => 
      cert && (cert.name || cert.issuer || cert.date || cert.description)
    );
    updateCertifications(filteredCertifications);
  }, [updateCertifications]);

  const handleFieldBlur = (idx, fieldName) => {
    const el = entryRefs.current[idx]?.querySelector(`[data-field="${fieldName}"]`);
    if (!el) return;
    const text = el.textContent || '';
    setCertifications((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], [fieldName]: text };
      persist(next);
      return next;
    });
  };

  const handleEntryClick = (idx, e) => {
    e.stopPropagation();
    setActiveIndex(idx);
    setSelectedSection('certifications');
  };

  const addEntry = () => {
    if (removed) {
      setRemoved(false);
      const newCertifications = [{ name: 'Certification Name', issuer: 'Issuing Organization', date: 'Date', description: '' }];
      setCertifications(newCertifications);
      persist(newCertifications);
      setActiveIndex(0);
      return;
    }

    const updatedCertifications = [...certifications];
    updatedCertifications.push({ name: 'Certification Name', issuer: 'Issuing Organization', date: 'Date', description: '' });
    setCertifications(updatedCertifications);
    persist(updatedCertifications);
    setActiveIndex(updatedCertifications.length - 1);
  };

  const deleteEntry = () => {
    if (activeIndex === -1) {
      setResumeData((resumeData) => {
        const { certifications, ...restData } = resumeData;
        return restData;
      });
      setRemoved(true);
      setSelectedSection(null);
      return;
    }

    if (activeIndex >= 0 && activeIndex < certifications.length) {
      const updatedCertifications = [...certifications];
      updatedCertifications.splice(activeIndex, 1);
      
      if (updatedCertifications.length === 0) {
        setResumeData((resumeData) => {
          const { certifications, ...restData } = resumeData;
          return restData;
        });
        setRemoved(true);
        return;
      }
      
      setCertifications(updatedCertifications);
      persist(updatedCertifications);
      const newIndex = Math.max(0, Math.min(activeIndex, updatedCertifications.length - 1));
      setActiveIndex(newIndex);
    }
  };

  const moveUp = () => {
    if (activeIndex <= 0) return;
    
    const updatedCertifications = [...certifications];
    [updatedCertifications[activeIndex], updatedCertifications[activeIndex - 1]] = 
    [updatedCertifications[activeIndex - 1], updatedCertifications[activeIndex]];
    
    setCertifications(updatedCertifications);
    persist(updatedCertifications);
    setActiveIndex(activeIndex - 1);
  };

  const moveDown = () => {
    if (activeIndex >= certifications.length - 1) return;
    
    const updatedCertifications = [...certifications];
    [updatedCertifications[activeIndex], updatedCertifications[activeIndex + 1]] = 
    [updatedCertifications[activeIndex + 1], updatedCertifications[activeIndex]];
    
    setCertifications(updatedCertifications);
    persist(updatedCertifications);
    setActiveIndex(activeIndex + 1);
  };

  useImperativeHandle(ref, () => ({
    addEntry,
    deleteEntry,
    moveUp,
    moveDown,
    activeIndex,
    entriesCount: certifications.length,
    hasEntries: certifications.length > 0 && !removed,
    canMoveUp: activeIndex > 0 && activeIndex !== -1,
    canMoveDown: activeIndex < certifications.length - 1 && activeIndex !== -1,
    getToolbarAnchor: () => {
      if (activeIndex >= 0 && entryRefs.current[activeIndex]) {
        return entryRefs.current[activeIndex];
      }
      return null;
    },
    entryRefs: entryRefs.current
  }), [activeIndex, certifications, removed]);

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  if ((!certifications || certifications.length === 0) && selectedSection !== 'certifications') {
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
        {sectionNames?.certifications || 'CERTIFICATIONS'}
      </div>

      {/* Certifications entries */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 8 }}>
        {certifications.filter(cert => cert !== null && cert !== undefined).map((cert, idx) => (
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
            {/* Certification Name and Date */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              marginBottom: '8px',
              flexWrap: 'wrap',
              gap: '8px',
            }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', flex: '1 1 auto' }}>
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
                  data-placeholder="Certification Name"
                >
                  {cert.name}
                </span>
                
                <span style={{ color: '#666', fontSize: baseFontSize }}>by</span>
                
                <span
                  data-field="issuer"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={() => handleFieldBlur(idx, 'issuer')}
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
                  data-placeholder="Issuing Organization"
                >
                  {cert.issuer}
                </span>
              </div>
              
              {/* Date */}
              <span
                data-field="date"
                contentEditable
                suppressContentEditableWarning
                onBlur={() => handleFieldBlur(idx, 'date')}
                style={{
                  fontSize: baseFontSize - 1,
                  color: '#666',
                  fontFamily: 'Inter, Arial, sans-serif',
                  cursor: 'text',
                  outline: 'none',
                  border: 'none',
                  background: 'transparent',
                  padding: '2px 4px',
                  minWidth: '80px',
                  textAlign: 'center',
                  flexShrink: 0,
                }}
                data-placeholder="Date"
              >
                {cert.date}
              </span>
            </div>
            
            {/* Description */}
            {cert.description && (
              <div
                data-field="description"
                contentEditable
                suppressContentEditableWarning
                onBlur={() => handleFieldBlur(idx, 'description')}
                style={{
                  fontSize: baseFontSize,
                  color: '#222',
                  lineHeight: 1.6,
                  fontFamily: 'Inter, Arial, sans-serif',
                  cursor: 'text',
                  outline: 'none',
                  border: 'none',
                  background: 'transparent',
                  padding: '4px',
                  marginTop: '8px',
                  minHeight: '20px',
                  textAlign: 'justify',
                }}
                data-placeholder="• Description of the certification or skills acquired..."
              >
                {cert.description}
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

Certifications.displayName = 'Temp4Certifications';

export default Certifications;