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

const Skills = forwardRef(({ sectionNames, skillsList, sectionStyle, templateId = 'temp3' }, ref) => {
  const { updateSkills, setSelectedSection, setResumeData, selectedSection } = useResumeData();
  const entryRefs = useRef([]);
  const headingRef = useRef(null);
  
  // Convert skillsList to flat array of keywords for temp3
  const initialSkills = skillsList && skillsList.length > 0 
    ? skillsList.flatMap(category => category.keywords || []).filter(skill => skill && skill.trim() !== '')
    : [''];
  
  const [skills, setSkills] = useState(initialSkills);
  const [removed, setRemoved] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1); // -1 means heading selected

  useEffect(() => {
    const newSkills = skillsList && skillsList.length > 0 
      ? skillsList.flatMap(category => category.keywords || []).filter(skill => skill && skill.trim() !== '')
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
    // Convert flat skills array back to skillsList format
    const filteredSkills = nextSkills.filter(skill => skill && skill.trim() !== '');
    const skillsData = filteredSkills.length > 0 
      ? [{ name: 'Skills', keywords: filteredSkills }]
      : [];
    updateSkills(skillsData);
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
    // Update section names (this would need to be implemented in context if needed)
  };

  // Toolbar functions for SectionWrapper compatibility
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

    // Focus on the new skill after a short delay
    setTimeout(() => {
      const newIndex = updatedSkills.length - 1;
      if (entryRefs.current[newIndex]) {
        entryRefs.current[newIndex].focus();
        // Select all text
        const range = document.createRange();
        range.selectNodeContents(entryRefs.current[newIndex]);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
    }, 100);
  };

  const deleteEntry = () => {
    // If activeIndex is -1 (heading selected), delete entire section
    if (activeIndex === -1) {
      setResumeData((resumeData) => {
        const { skills, ...restData } = resumeData;
        return restData;
      });
      setRemoved(true);
      setSelectedSection(null);
      return;
    }

    // Delete specific skill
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

  // Imperative API for SectionWrapper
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

  // Don't show empty skills unless section is selected
  if ((!skills || skills.length === 0 || (skills.length === 1 && !skills[0])) && selectedSection !== 'skills') {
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
      {/* Two-column layout: heading left, content right */}
      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '24px',
        width: '100%',
      }}>
        {/* Left side: Section heading */}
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
            data-placeholder="SKILLS"
          >
            {sectionNames?.skills || 'SKILLS'}
          </span>
          
        </div>

        {/* Right side: Skills content */}
        <div style={{ 
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}>
          {/* Horizontal rule at top of skills area */}
          <div style={{
            width: '100%',
            height: 3,
            background: sectionStyle?.secondaryColor || dividerColor,
            // marginBottom: 12,
            borderRadius: 1,
            opacity: 0.9,
          }} />

          {/* Grid of skills: responsive 4 columns, auto-adjusting */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '12px',
            alignItems: 'start',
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
                  fontFamily: sectionStyle?.fontFamily || 'Inter, Arial, sans-serif',
                  cursor: 'text',
                  outline: 'none',
                  border: 'none',
                  background: 'transparent',
                  margin: 0,
                  minHeight: '28px',
                //   padding: '6px 8px',
                  transition: 'all 0.12s ease',
                  borderRadius: activeIndex === idx ? '6px' : 4,
                  backgroundColor: activeIndex === idx ? 'rgba(44, 165, 141, 0.08)' : 'transparent',
                  width: '100%',
                  boxSizing: 'border-box',
                  wordWrap: 'break-word',
                  overflowWrap: 'break-word',
                  textAlign: 'left',
                }}
                data-placeholder="Enter skill..."
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Placeholder styling */}
      <style>{`
        [data-placeholder]:empty:before { 
          content: attr(data-placeholder); 
          color: #888; 
          pointer-events: none; 
        }
      `}</style>
    </section>
  );
});

Skills.displayName = 'Temp3Skills';

export default Skills;