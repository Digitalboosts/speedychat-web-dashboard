import React, {
  forwardRef,
  useRef,
  useState,
  useEffect,
  useCallback,
  useImperativeHandle
} from 'react';
import { useResumeData } from '../../context/ResumeContext';

const Skills = forwardRef(({ sectionNames, skillsList, sectionStyle, templateId = 'temp4' }, ref) => {
  const { updateSkills, setSelectedSection, setResumeData, selectedSection } = useResumeData();
  const entryRefs = useRef([]);
  
  const initialSkills = skillsList && skillsList.length > 0 
    ? skillsList.filter(skill => 
        skill && (skill.name || skill.level)
      )
    : [{ name: '', level: '' }];
  
  const [skills, setSkills] = useState(initialSkills);
  const [removed, setRemoved] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const mainBlue = '#23408e';
  const baseFontSize = sectionStyle?.fontSize || 14;

  useEffect(() => {
    const newSkills = skillsList && skillsList.length > 0 
      ? skillsList.filter(skill => 
          skill && (skill.name || skill.level)
        )
      : [{ name: '', level: '' }];
    setSkills(newSkills.length ? newSkills : [{ name: '', level: '' }]);
    setRemoved(false);
    setActiveIndex(-1);
  }, [skillsList]);

  const persist = useCallback((nextSkills) => {
    const filteredSkills = nextSkills.filter(skill => 
      skill && (skill.name || skill.level)
    );
    updateSkills(filteredSkills);
  }, [updateSkills]);

  const handleFieldBlur = (idx, fieldName) => {
    const el = entryRefs.current[idx]?.querySelector(`[data-field="${fieldName}"]`);
    if (!el) return;
    const text = el.textContent || '';
    setSkills((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], [fieldName]: text };
      persist(next);
      return next;
    });
  };

  const handleEntryClick = (idx, e) => {
    e.stopPropagation();
    setActiveIndex(idx);
    setSelectedSection('skills');
  };

  const addEntry = () => {
    if (removed) {
      setRemoved(false);
      const newSkills = [{ name: 'Skill Name', level: 'Proficiency Level' }];
      setSkills(newSkills);
      persist(newSkills);
      setActiveIndex(0);
      return;
    }

    const updatedSkills = [...skills];
    updatedSkills.push({ name: 'Skill Name', level: 'Proficiency Level' });
    setSkills(updatedSkills);
    persist(updatedSkills);
    setActiveIndex(updatedSkills.length - 1);
  };

  const deleteEntry = () => {
    if (activeIndex === -1) {
      setResumeData((resumeData) => {
        const { skills, ...restData } = resumeData;
        return restData;
      });
      setRemoved(true);
      setSelectedSection(null);
      return;
    }

    if (activeIndex >= 0 && activeIndex < skills.length) {
      const updatedSkills = [...skills];
      updatedSkills.splice(activeIndex, 1);
      
      if (updatedSkills.length === 0) {
        setResumeData((resumeData) => {
          const { skills, ...restData } = resumeData;
          return restData;
        });
        setRemoved(true);
        return;
      }
      
      setSkills(updatedSkills);
      persist(updatedSkills);
      const newIndex = Math.max(0, Math.min(activeIndex, updatedSkills.length - 1));
      setActiveIndex(newIndex);
    }
  };

  const moveUp = () => {
    if (activeIndex <= 0) return;
    
    const updatedSkills = [...skills];
    [updatedSkills[activeIndex], updatedSkills[activeIndex - 1]] = 
    [updatedSkills[activeIndex - 1], updatedSkills[activeIndex]];
    
    setSkills(updatedSkills);
    persist(updatedSkills);
    setActiveIndex(activeIndex - 1);
  };

  const moveDown = () => {
    if (activeIndex >= skills.length - 1) return;
    
    const updatedSkills = [...skills];
    [updatedSkills[activeIndex], updatedSkills[activeIndex + 1]] = 
    [updatedSkills[activeIndex + 1], updatedSkills[activeIndex]];
    
    setSkills(updatedSkills);
    persist(updatedSkills);
    setActiveIndex(activeIndex + 1);
  };

  useImperativeHandle(ref, () => ({
    addEntry,
    deleteEntry,
    moveUp,
    moveDown,
    activeIndex,
    entriesCount: skills.length,
    hasEntries: skills.length > 0 && !removed,
    canMoveUp: activeIndex > 0 && activeIndex !== -1,
    canMoveDown: activeIndex < skills.length - 1 && activeIndex !== -1,
    getToolbarAnchor: () => {
      if (activeIndex >= 0 && entryRefs.current[activeIndex]) {
        return entryRefs.current[activeIndex];
      }
      return null;
    },
    entryRefs: entryRefs.current
  }), [activeIndex, skills, removed]);

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  if ((!skills || skills.length === 0) && selectedSection !== 'skills') {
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
        {sectionNames?.skills || 'SKILLS'}
      </div>

      {/* Skills entries */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 8 }}>
        {skills.filter(skill => skill !== null && skill !== undefined).map((skill, idx) => (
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
            {/* Skill Name and Level */}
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
                data-placeholder="Skill Name"
              >
                {skill.name}
              </span>
              
              <span
                data-field="level"
                contentEditable
                suppressContentEditableWarning
                onBlur={() => handleFieldBlur(idx, 'level')}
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
                data-placeholder="Level"
              >
                {skill.level}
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

Skills.displayName = 'Temp4Skills';

export default Skills;