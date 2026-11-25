import React, {
  forwardRef,
  useRef,
  useState,
  useEffect,
  useCallback,
  useImperativeHandle
} from 'react';
import { useResumeData } from '../../context/ResumeContext';

const Skills = forwardRef(({ sectionNames, skillsList, sectionStyle, templateId = 'temp5' }, ref) => {
  const { updateSkills, setSelectedSection, setResumeData, selectedSection } = useResumeData();
  const entryRefs = useRef([]);
  const headingRef = useRef(null);
  
  const initialSkills = skillsList && skillsList.length > 0 
    ? skillsList.filter(skill => skill && typeof skill === 'string' && skill.trim() !== '')
    : [''];
  
  const [skills, setSkills] = useState(initialSkills);
  const [removed, setRemoved] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    const newSkills = skillsList && skillsList.length > 0 
      ? skillsList.filter(skill => skill && typeof skill === 'string' && skill.trim() !== '')
      : [''];
    setSkills(newSkills.length ? newSkills : ['']);
    setRemoved(false);
    setActiveIndex(-1);
  }, [skillsList]);

  useEffect(() => {
    if (selectedSection !== 'skills') {
      setActiveIndex(-1);
    }
  }, [selectedSection]);

  const persist = useCallback((nextSkills) => {
    const filteredSkills = nextSkills.filter(skill => skill && typeof skill === 'string' && skill.trim() !== '');
    updateSkills(filteredSkills);
  }, [updateSkills]);

  const handleSkillBlur = (idx) => {
    const el = entryRefs.current[idx];
    if (!el) return;
    const text = el.textContent || '';
    setSkills((prev) => {
      const next = [...prev];
      next[idx] = text;
      persist(next);
      return next;
    });
  };

  const handleSkillClick = (idx, e) => {
    e.stopPropagation();
    setActiveIndex(idx);
    setSelectedSection('skills');
  };

  const handleSectionHeadingClick = (e) => {
    e.stopPropagation();
    setActiveIndex(-1);
    setSelectedSection('skills');
  };

  const handleSectionHeadingBlur = (e) => {
    const newHeading = e.target.textContent || e.target.innerHTML;
  };

  const addEntry = () => {
    if (removed) {
      setRemoved(false);
      const newSkills = ['New Skill'];
      setSkills(newSkills);
      persist(newSkills);
      setActiveIndex(0);
      return;
    }

    const updatedSkills = [...skills];
    updatedSkills.push('New Skill');
    setSkills(updatedSkills);
    persist(updatedSkills);
    setActiveIndex(updatedSkills.length - 1);

    setTimeout(() => {
      const newIndex = updatedSkills.length - 1;
      if (entryRefs.current[newIndex]) {
        entryRefs.current[newIndex].focus();
        const range = document.createRange();
        range.selectNodeContents(entryRefs.current[newIndex]);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
    }, 100);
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
      if (activeIndex === -1) {
        return headingRef.current;
      } else if (activeIndex >= 0 && entryRefs.current[activeIndex]) {
        return entryRefs.current[activeIndex];
      }
      return null;
    },
    entryRefs: entryRefs.current,
    getEntryText: (idx) => {
      if (typeof idx !== 'number' || idx < 0 || idx >= skills.length) return '';
      return skills[idx] || '';
    },
    improveWritingEntry: async (idx, data) => {
      if (typeof idx !== 'number' || idx < 0 || idx >= skills.length) return;
      if (!data || typeof data.text !== 'string') return;
      
      const updatedSkills = [...skills];
      updatedSkills[idx] = data.text;
      setSkills(updatedSkills);
      persist(updatedSkills);
    }
  }), [activeIndex, skills, removed]);

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  if ((!skills || skills.length === 0 || (skills.length === 1 && !skills[0])) && selectedSection !== 'skills') {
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
        marginBottom: 24,
      }}
    >
      {/* Professional heading with underline */}
      <div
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
          padding: '0 0 8px 0',
          fontFamily: 'Arial, sans-serif',
        }}
        data-placeholder="AREA OF EXPERTISE"
      >
        {sectionNames?.skills || 'AREA OF EXPERTISE'}
      </div>

      {/* Skills in horizontal layout */}
      <div style={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        gap: '16px 24px', 
        marginTop: 16,
        alignItems: 'flex-start',
      }}>
        {skills.filter(skill => skill !== null && skill !== undefined).map((skill, idx) => (
          <div
            key={idx}
            ref={el => entryRefs.current[idx] = el}
            contentEditable
            suppressContentEditableWarning
            onBlur={() => handleSkillBlur(idx)}
            onClick={(e) => handleSkillClick(idx, e)}
            style={{
              fontSize: baseFontSize,
              color: '#444',
              lineHeight: 1.4,
              fontFamily: 'Arial, sans-serif',
              cursor: 'text',
              outline: 'none',
              border: activeIndex === idx ? '2px solid #333' : '2px solid transparent',
              background: 'transparent',
              margin: 0,
              minHeight: '20px',
              padding: '6px 8px',
              transition: 'all 0.12s ease',
              borderRadius: 4,
              backgroundColor: activeIndex === idx ? '#f8f9fa' : 'transparent',
              minWidth: '80px',
              textAlign: 'left',
              flexShrink: 0,
            }}
            data-placeholder="Add skill..."
          >
            {skill}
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

Skills.displayName = 'Temp5Skills';

export default Skills;