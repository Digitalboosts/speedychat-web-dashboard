import React, { useState, useRef, useImperativeHandle, forwardRef, useEffect } from 'react';
import { useResumeData } from '../../context/ResumeContext';
import SectionHeading from 'src/components/SectionHeading';
import SkillItem from '../components/SkillItem';
import { getTemplateConfig, mergeStyles } from '../configs/templateConfigs';
import { logger } from 'src/utils/logger';

const Skills = forwardRef(
  (
    {
      skillsList,
      sectionStyle,
      sectionNames = {},
      heading = 'SKILLS',
      originalData,
      onChange,
      onHeadingChange,
      templateId = 'temp1', // New prop for template identification
    },
    ref
  ) => {

    const {
      updateSkills,
      updateField,
      resumeData,
      setSelectedSection,
      setResumeData,
      selectedSection,
    } = useResumeData();

    // Get template configuration
    const config = getTemplateConfig(templateId, 'skills');
    const [activeIndex, setActiveIndex] = useState(-1); // -1 means heading selected
    const [editingField, setEditingField] = useState(null); // Track which field is being edited
    const [removed, setRemoved] = useState(false);
    const [skills, setSkills] = useState(skillsList || []);
    const [isLocalUpdate, setIsLocalUpdate] = useState(false);
    const headingRef = useRef(null);
    const entryRefs = useRef([]);

    // Sync state when skillsList prop changes (avoid aggressive re-syncing)
    useEffect(() => {
      if (!isLocalUpdate) {
        logger.log('📊 Skills useEffect - skillsList from context:', skillsList);
        logger.log('📊 Skills useEffect - selectedSection:', selectedSection);
        logger.log('📊 Skills useEffect - originalData:', originalData);

        // For europass template, use original data to preserve empty skills
        let sourceSkills = skillsList;
        if (templateId === 'europass' && originalData?.skills) {
          sourceSkills = originalData.skills;
          logger.log('📊 Using originalData.skills for europass:', sourceSkills);
        }

        if (sourceSkills && Array.isArray(sourceSkills)) {
          // Clean up any empty string keywords (but keep empty strings for europass template)
          const cleanedSkills = sourceSkills.map(skill => ({
            ...skill,
            keywords: skill.keywords ? skill.keywords.filter(keyword => 
              templateId === 'europass' ? (keyword !== null && keyword !== undefined) : (keyword && keyword.trim() !== '')
            ) : []
          }));
          setSkills(cleanedSkills);
          logger.log('📊 Cleaned skills set:', cleanedSkills);
        } else {
          // For europass template, initialize with default empty skill
          if (templateId === 'europass') {
            const defaultSkill = [{ name: 'Skills', keywords: [''] }];
            setSkills(defaultSkill);
            logger.log('📊 Europass: No skills found, setting default empty skill:', defaultSkill);
          } else {
            setSkills([]);
            logger.log('📊 No skills found, setting empty array');
          }
        }
        setRemoved(false);
        setActiveIndex(-1);
      } else {
        setIsLocalUpdate(false);
      }
    }, [skillsList, isLocalUpdate, templateId, originalData]);

    // Clear activeIndex when section is deselected
    useEffect(() => {
      if (selectedSection !== 'skills') {
        setActiveIndex(-1);
        setEditingField(null); // Also clear editing state when section is deselected
      }
    }, [selectedSection]);

    // Add global click handler to clear editing state when clicking outside
    useEffect(() => {
      const handleGlobalClick = (e) => {
        // Check if the click is outside the Skills section
        if (editingField && !e.target.closest('[data-section="skills"]')) {
          setEditingField(null);
        }
      };

      document.addEventListener('click', handleGlobalClick);
      return () => document.removeEventListener('click', handleGlobalClick);
    }, [editingField]);

    // Use dynamic heading from sectionNames, fallback to provided heading or default
    const sectionHeading = sectionNames.skills || heading;



    // Render header based on template configuration
    const renderHeader = () => {
      const { header } = config;
      const headerStyle = mergeStyles(header.style, sectionStyle?.headerOverrides || {});

      if (templateId === 'europass') {
        return (
          <div style={{ marginBottom: 8 }}>
            <div
              ref={headingRef}
              contentEditable
              suppressContentEditableWarning
              onBlur={handleSectionHeadingBlur}
              onClick={handleSectionHeadingClick}
              style={{
                color: '#2957a4',
                fontSize: 16,
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: 0.5,
                marginBottom: 2,
                border: 'none',
                outline: 'none',
                background: 'none',
                padding: 0,
                textAlign: 'left',
                width: '100%',
              }}
              data-placeholder="SKILLS"
            >
              {sectionNames.skills || heading || 'SKILLS'}
            </div>
            <div
              style={{
                width: '100%',
                height: 2,
                background: '#2957a4',
                marginTop: 2,
                borderRadius: 1,
              }}
            />
          </div>
        );
      }

      // For temp2, render as blue pill style (same as summary)
      if (templateId === 'temp2') {
        Object.assign(headerStyle, {
          background: sectionStyle?.primaryColor || '#70bfff', // pill background
          color: sectionStyle?.secondaryColor || '#222',             // black text
          borderRadius: 20,
          padding: '6px 24px',
          fontWeight: 500,
          fontSize: sectionStyle?.headingFontSize || 16,
          width: '100%',
          display: 'block',
          textAlign: 'left',
          marginBottom: 12,
          letterSpacing: 0.5,
          border: 'none',
          boxSizing: 'border-box',
          textTransform: 'uppercase',
        });
        // Remove underline if present
        delete headerStyle.borderBottom;
        delete headerStyle.paddingBottom;
        delete headerStyle.marginBottom;
        return (
          <div
            ref={headingRef}
            style={headerStyle}
            data-placeholder="SKILLS"
          >
            {sectionHeading}
          </div>
        );
      }

      // Other templates: pill, sectionHeading, underlined, default
      switch (header.type) {
        case 'pill':
          if (sectionStyle?.pillHeaderBg) headerStyle.background = sectionStyle.pillHeaderBg;
          if (sectionStyle?.pillHeaderColor) headerStyle.color = sectionStyle.pillHeaderColor;
          if (sectionStyle?.pillHeaderBorderRadius) headerStyle.borderRadius = sectionStyle.pillHeaderBorderRadius;
          if (sectionStyle?.pillHeaderPadding) headerStyle.padding = sectionStyle.pillHeaderPadding;
          return (
            <div
              ref={headingRef}
              onClick={handleSectionHeadingClick}
              onBlur={handleSectionHeadingBlur}
              contentEditable
              suppressContentEditableWarning
              style={headerStyle}
            >
              {sectionHeading}
            </div>
          );

        case 'sectionHeading':
          if (sectionStyle?.color) headerStyle.color = sectionStyle.color;
          return (
            <SectionHeading
              ref={headingRef}
              value={sectionHeading}
              placeholder="SKILLS"
              style={mergeStyles(
                config.header.style,
                {
                  color: sectionStyle?.primaryColor || config.header.style.color || '#222',
                  fontSize: sectionStyle?.headingFontSize || config.header.style.fontSize || 16,
                  ...(sectionStyle?.underline
                    ? {
                      borderBottom: `2px solid ${sectionStyle?.underlineColor || sectionStyle?.secondaryColor || '#23395d'}`,
                      width: '100%',
                      display: 'block',
                      paddingBottom: '6px',
                      marginBottom: '18px',
                    }
                    : {}),
                }
              )}
              onClick={handleSectionHeadingClick}
              onBlur={handleSectionHeadingBlur}
            />
          );

        case 'underlined':
          headerStyle.borderBottom = `2px solid ${sectionStyle?.primaryColor || '#222'}`;
          headerStyle.width = '100%';
          headerStyle.display = 'block';
          headerStyle.paddingBottom = '6px';
          headerStyle.marginBottom = '18px';
          if (sectionStyle?.color) headerStyle.color = sectionStyle.color;
          return (
            <h2
              ref={headingRef}
              onClick={handleSectionHeadingClick}
              onBlur={handleSectionHeadingBlur}
              contentEditable
              suppressContentEditableWarning
              style={{ ...headerStyle, outline: 'none' }}
            >
              {sectionHeading}
            </h2>
          );

        default:
          return (
            <SectionHeading
              ref={headingRef}
              value={sectionHeading}
              placeholder="SKILLS"
              onClick={handleSectionHeadingClick}
              onBlur={handleSectionHeadingBlur}
            />
          );
      }
    };

    const persist = (nextSkills) => {
      setIsLocalUpdate(true);
      updateSkills(nextSkills);
    };

    const handleSectionHeadingBlur = (e) => {
      const newHeading = e.target.textContent || e.target.innerHTML;
      const currentSectionNames = resumeData?.sectionName || {};
      const updatedSectionNames = {
        ...currentSectionNames,
        skills: newHeading,
      };
      updateField('sectionName', updatedSectionNames);
    };

    const handleSectionHeadingClick = (e) => {
      e.stopPropagation();
      setActiveIndex(-1); // Clear skill selection when clicking heading
      setSelectedSection('skills');
    };

    const handleSkillNameBlur = (skillIndex, e) => {
      const newValue = e.target.textContent;
      const updatedSkills = [...skills];
      updatedSkills[skillIndex] = { ...updatedSkills[skillIndex], name: newValue };
      setSkills(updatedSkills);
      persist(updatedSkills);
    };

    const handleKeywordBlur = (skillIndex, keywordIndex, e) => {
      const newValue = e.target.textContent || e.target.innerText || '';
      const updatedSkills = [...skills];

      // Ensure the category and keywords array exist
      if (!updatedSkills[skillIndex]) return;
      if (!updatedSkills[skillIndex].keywords) updatedSkills[skillIndex].keywords = [];

      const updatedKeywords = [...updatedSkills[skillIndex].keywords];
      updatedKeywords[keywordIndex] = newValue;
      updatedSkills[skillIndex] = { ...updatedSkills[skillIndex], keywords: updatedKeywords };

      setSkills(updatedSkills);
      persist(updatedSkills);
      setEditingField(null); // Clear editing state when field loses focus
    };

    const handleKeywordFocus = (skillIndex, keywordIndex, e) => {
      setEditingField(`${skillIndex}-${keywordIndex}`); // Set editing state when field gains focus
    };

    const handleKeywordInput = (skillIndex, keywordIndex, e) => {
      // Real-time update without blur
      const newValue = e.target.textContent || e.target.innerText || '';
      const updatedSkills = [...skills];

      if (!updatedSkills[skillIndex]) return;
      if (!updatedSkills[skillIndex].keywords) updatedSkills[skillIndex].keywords = [];

      const updatedKeywords = [...updatedSkills[skillIndex].keywords];
      updatedKeywords[keywordIndex] = newValue;
      updatedSkills[skillIndex] = { ...updatedSkills[skillIndex], keywords: updatedKeywords };

      setSkills(updatedSkills);

      // Clear the element if it's empty to show placeholder immediately
      if (!newValue.trim()) {
        e.target.innerHTML = '';
      }
    };

    // Toolbar functions for SectionWrapper compatibility
    const addEntry = () => {
      logger.log('🔥 addEntry called - Current skills:', skills);
      logger.log('🔥 addEntry called - Current selectedSection:', selectedSection);
      logger.log('🔥 addEntry called - Current activeIndex:', activeIndex);

      if (removed) {
        setRemoved(false);
        const newSkills = [{ name: 'Skills', keywords: [templateId === 'europass' ? '' : 'New Skill'] }];
        setSkills(newSkills);
        persist(newSkills);
        setActiveIndex(0);
        logger.log('🔥 Restored from removed state:', newSkills);
        return;
      }

      const updatedSkills = [...skills];

      if (updatedSkills.length === 0) {
        // Create first category if none exist
        logger.log('🔥 Creating first category');
        updatedSkills.push({ name: 'Skills', keywords: [templateId === 'europass' ? '' : 'New Skill'] });
        setActiveIndex(0);
      } else {
        // Add to LAST category by default
        const lastCategory = updatedSkills[updatedSkills.length - 1];
        if (!lastCategory.keywords) {
          lastCategory.keywords = [];
        }
        logger.log('🔥 Adding new keyword to LAST category:', lastCategory.name);
        lastCategory.keywords.push(templateId === 'europass' ? '' : 'New Skill');

        // Calculate new activeIndex (total keywords - 1)
        const totalKeywords = updatedSkills.reduce((acc, cat) => acc + (cat.keywords ? cat.keywords.length : 0), 0);
        setActiveIndex(totalKeywords - 1);
      }

      logger.log('🔥 Updated skills before persist:', updatedSkills);
      setSkills(updatedSkills);
      persist(updatedSkills);
      setSelectedSection('skills'); // Ensure skills section is selected

      // Focus on the new skill after a short delay
      setTimeout(() => {
        const totalKeywords = updatedSkills.reduce((acc, cat) => acc + (cat.keywords ? cat.keywords.length : 0), 0);
        const newIndex = totalKeywords - 1;
        logger.log('🔥 Setting focus on new skill index:', newIndex);
        if (entryRefs.current[newIndex]) {
          const editableElement = entryRefs.current[newIndex].querySelector('span[contenteditable]');
          if (editableElement) {
            editableElement.focus();
            // Select all text
            const range = document.createRange();
            range.selectNodeContents(editableElement);
            const selection = window.getSelection();
            selection.removeAllRanges();
            selection.addRange(range);
          }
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
        setSelectedSection(null); // Clear selection when section is deleted
        return;
      }

      // Delete specific keyword by flat index
      const updatedSkills = [...skills];
      let flatIndex = 0;
      let found = false;

      for (let catIndex = 0; catIndex < updatedSkills.length; catIndex++) {
        for (let keyIndex = 0; keyIndex < updatedSkills[catIndex].keywords.length; keyIndex++) {
          if (flatIndex === activeIndex) {
            updatedSkills[catIndex].keywords.splice(keyIndex, 1);
            // Remove category if no keywords left
            if (updatedSkills[catIndex].keywords.length === 0) {
              updatedSkills.splice(catIndex, 1);
            }
            found = true;
            break;
          }
          flatIndex++;
        }
        if (found) break;
      }

      // If no skills left, handle based on template
      if (updatedSkills.length === 0 || updatedSkills.every((cat) => cat.keywords.length === 0)) {
        if (templateId === 'europass') {
          // For europass, maintain at least one empty skill
          const defaultSkills = [{ name: 'Skills', keywords: [''] }];
          setSkills(defaultSkills);
          persist(defaultSkills);
          setActiveIndex(0);
          return;
        } else {
          // For other templates, delete entire section
          setResumeData((resumeData) => {
            const { skills, ...restData } = resumeData;
            return restData;
          });
          setRemoved(true);
          return;
        }
      }

      setSkills(updatedSkills);
      persist(updatedSkills);

      // Calculate total keywords count for new activeIndex
      const totalKeywords = updatedSkills.reduce((acc, cat) => acc + (cat.keywords ? cat.keywords.length : 0), 0);
      const newIndex = Math.max(0, Math.min(activeIndex, totalKeywords - 1));
      setActiveIndex(newIndex);
    };


    const moveUp = () => {
      if (activeIndex <= 0) return;

      // Find the keyword at activeIndex and the one before it
      const updatedSkills = [...skills];
      let flatIndex = 0;
      let currentCat = -1,
        currentKey = -1;
      let prevCat = -1,
        prevKey = -1;

      // Find current position
      for (let catIndex = 0; catIndex < updatedSkills.length; catIndex++) {
        for (let keyIndex = 0; keyIndex < updatedSkills[catIndex].keywords.length; keyIndex++) {
          if (flatIndex === activeIndex) {
            currentCat = catIndex;
            currentKey = keyIndex;
          }
          if (flatIndex === activeIndex - 1) {
            prevCat = catIndex;
            prevKey = keyIndex;
          }
          flatIndex++;
        }
      }

      if (currentCat !== -1 && prevCat !== -1) {
        // Swap the keywords
        const temp = updatedSkills[currentCat].keywords[currentKey];
        updatedSkills[currentCat].keywords[currentKey] = updatedSkills[prevCat].keywords[prevKey];
        updatedSkills[prevCat].keywords[prevKey] = temp;

        setSkills(updatedSkills);
        persist(updatedSkills);
        setActiveIndex(activeIndex - 1);
      }
    };

    const moveDown = () => {
      // Calculate total keywords
      const totalKeywords = skills.reduce((acc, cat) => acc + (cat.keywords ? cat.keywords.length : 0), 0);
      if (activeIndex >= totalKeywords - 1) return;

      // Find the keyword at activeIndex and the one after it
      const updatedSkills = [...skills];
      let flatIndex = 0;
      let currentCat = -1,
        currentKey = -1;
      let nextCat = -1,
        nextKey = -1;

      // Find current and next positions
      for (let catIndex = 0; catIndex < updatedSkills.length; catIndex++) {
        for (let keyIndex = 0; keyIndex < updatedSkills[catIndex].keywords.length; keyIndex++) {
          if (flatIndex === activeIndex) {
            currentCat = catIndex;
            currentKey = keyIndex;
          }
          if (flatIndex === activeIndex + 1) {
            nextCat = catIndex;
            nextKey = keyIndex;
          }
          flatIndex++;
        }
      }

      if (currentCat !== -1 && nextCat !== -1) {
        // Swap the keywords
        const temp = updatedSkills[currentCat].keywords[currentKey];
        updatedSkills[currentCat].keywords[currentKey] = updatedSkills[nextCat].keywords[nextKey];
        updatedSkills[nextCat].keywords[nextKey] = temp;

        setSkills(updatedSkills);
        persist(updatedSkills);
        setActiveIndex(activeIndex + 1);
      }
    };

    // Imperative API for SectionWrapper
    useImperativeHandle(ref, () => {
      const totalKeywords = skills.reduce((acc, cat) => acc + (cat.keywords ? cat.keywords.length : 0), 0);
      return {
        addEntry,
        deleteEntry,
        moveUp,
        moveDown,
        activeIndex,
        entriesCount: totalKeywords,
        hasEntries: totalKeywords > 0 && !removed,
        canMoveUp: activeIndex > 0 && activeIndex !== -1,
        canMoveDown: activeIndex < totalKeywords - 1 && activeIndex !== -1,
        getToolbarAnchor: () => {
          if (activeIndex === -1) {
            return headingRef.current;
          } else if (activeIndex >= 0 && entryRefs.current[activeIndex]) {
            return entryRefs.current[activeIndex];
          }
          return null;
        },
        entryRefs: entryRefs.current,
        // Return the plain text of the skill for AI operations
        getEntryText: (idx) => {
          if (typeof idx !== 'number' || idx < 0) return '';
          // Find the skill by flat index
          let flatIndex = 0;
          for (let catIndex = 0; catIndex < skills.length; catIndex++) {
            for (let keyIndex = 0; keyIndex < skills[catIndex].keywords.length; keyIndex++) {
              if (flatIndex === idx) {
                return skills[catIndex].keywords[keyIndex] || '';
              }
              flatIndex++;
            }
          }
          return '';
        },
        // Allow AI to update skill entries
        improveWritingEntry: async (idx, data) => {
          if (typeof idx !== 'number' || idx < 0) return;
          if (!data || typeof data.text !== 'string') return;

          // Find the skill by flat index and update it
          let flatIndex = 0;
          const updatedSkills = [...skills];
          for (let catIndex = 0; catIndex < updatedSkills.length; catIndex++) {
            for (let keyIndex = 0; keyIndex < updatedSkills[catIndex].keywords.length; keyIndex++) {
              if (flatIndex === idx) {
                updatedSkills[catIndex].keywords[keyIndex] = data.text;
                setSkills(updatedSkills);
                persist(updatedSkills);
                return;
              }
              flatIndex++;
            }
          }
        },
      };
    }, [activeIndex, skills, removed]);

    // Render skills container based on template configuration
    const renderSkillsContainer = () => {
      // If no skills exist, show empty state message (except for europass which has default empty skill)
      if (!skills || skills.length === 0) {
        if (templateId === 'europass') {
          // This shouldn't happen for europass since we initialize with default empty skill
          return null;
        }
        const { emptyState } = config;
        return (
          <div style={mergeStyles(emptyState?.style, sectionStyle?.emptyStateOverrides || {})}>
            {emptyState?.message || 'No skills added.'}
          </div>
        );
      }

      // Flatten all keywords from all categories
      const allKeywords = [];
      let flatIndex = 0;
      skills.forEach((skillCategory, skillIndex) => {
        if (skillCategory.keywords && skillCategory.keywords.length > 0) {
          skillCategory.keywords.forEach((keyword, keywordIndex) => {
            // For europass template, include empty strings as they represent editable placeholders
            if (templateId === 'europass' || (keyword && keyword.trim() !== '')) {
              allKeywords.push({
                keyword,
                flatIndex,
                skillIndex,
                keywordIndex,
              });
              flatIndex++;
            }
          });
        }
      });

      // ...inside renderSkillsContainer in Skills.jsx...
      if (templateId === 'europass') {
        return (
          <div
            style={{
              width: '100%',
              color: '#222',
              fontSize: 13,
              fontWeight: 400,
              textAlign: 'left',
              lineHeight: 2,
              minHeight: 24,
              background: 'transparent',
              display: 'block',
              whiteSpace: 'normal',
              wordBreak: 'break-word',
            }}
          >
            {allKeywords.map(({ keyword, flatIndex: currentFlatIndex, skillIndex, keywordIndex }, idx) => (
              <React.Fragment key={`${skillIndex}-${keywordIndex}-${currentFlatIndex}`}>
                <SkillItem
                  keyword={keyword}
                  config={config.item}
                  isActive={activeIndex === currentFlatIndex}
                  isEditing={editingField === `${skillIndex}-${keywordIndex}`}
                  sectionStyle={sectionStyle}
                  onFocus={(e) => handleKeywordFocus(skillIndex, keywordIndex, e)}
                  onInput={(e) => handleKeywordInput(skillIndex, keywordIndex, e)}
                  onBlur={(e) => handleKeywordBlur(skillIndex, keywordIndex, e)}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex(currentFlatIndex);
                    setSelectedSection('skills');
                  }}
                  entryRef={el => entryRefs.current[currentFlatIndex] = el}
                  flatIndex={currentFlatIndex}
                  templateId={templateId}
                />
                {idx < allKeywords.length - 1 && (
                  <span style={{ margin: '0 6px', color: '#222', fontWeight: 400 }}>|</span>
                )}
              </React.Fragment>
            ))}
          </div>
        );
      }

      // Temp2: pill style, comma-separated, left-aligned, black text, full width
      if (templateId === 'temp2') {
        return (
          <div style={{
            width: '100%',
            color: '#222',
            fontSize: 15,
            fontWeight: 400,
            marginTop: 0,
            marginBottom: 0,
            background: 'transparent',
            display: 'block',
            textAlign: 'left',
          }}>
            {allKeywords.map(({ keyword }, idx) => (
              <span key={idx} style={{ marginRight: 0 }}>
                {keyword}
                {idx < allKeywords.length - 1 ? ', ' : ''}
              </span>
            ))}
          </div>
        );
      }

      // Sidebar layout for temp5
      const isSidebarLayout = config.layout === 'sidebar-list' || templateId === 'temp5';
      if (isSidebarLayout) {
        return (
          <ul style={{ margin: 0, paddingLeft: 18, color: '#fff', fontSize: 15, lineHeight: 1.7 }}>
            {allKeywords.map(({ keyword, flatIndex: currentFlatIndex, skillIndex, keywordIndex }) => (
              <SkillItem
                key={`${skillIndex}-${keywordIndex}-${currentFlatIndex}`}
                keyword={keyword}
                config={config.item}
                isActive={activeIndex === currentFlatIndex}
                isEditing={editingField === `${skillIndex}-${keywordIndex}`}
                sectionStyle={sectionStyle}
                onFocus={(e) => handleKeywordFocus(skillIndex, keywordIndex, e)}
                onInput={(e) => handleKeywordInput(skillIndex, keywordIndex, e)}
                onBlur={(e) => handleKeywordBlur(skillIndex, keywordIndex, e)}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex(currentFlatIndex);
                  setSelectedSection('skills');
                }}
                entryRef={el => entryRefs.current[currentFlatIndex] = el}
                flatIndex={currentFlatIndex}
                templateId={templateId}
              />
            ))}
          </ul>
        );
      }

      // Temp3: grid layout
      const isTemp3Layout = config.header?.position === 'left';
      if (isTemp3Layout) {
        const skillsGridStyle = mergeStyles(config.skillsGrid || {}, sectionStyle?.skillsGridOverrides || {});
        return (
          <div style={skillsGridStyle}>
            {allKeywords.map(({ keyword, flatIndex: currentFlatIndex, skillIndex, keywordIndex }) => (
              <SkillItem
                key={`${skillIndex}-${keywordIndex}-${currentFlatIndex}`}
                keyword={keyword}
                config={config.item}
                isActive={activeIndex === currentFlatIndex}
                isEditing={editingField === `${skillIndex}-${keywordIndex}`}
                sectionStyle={sectionStyle}
                onFocus={(e) => handleKeywordFocus(skillIndex, keywordIndex, e)}
                onInput={(e) => handleKeywordInput(skillIndex, keywordIndex, e)}
                onBlur={(e) => handleKeywordBlur(skillIndex, keywordIndex, e)}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex(currentFlatIndex);
                  setSelectedSection('skills');
                }}
                entryRef={el => entryRefs.current[currentFlatIndex] = el}
                flatIndex={currentFlatIndex}
              />
            ))}
          </div>
        );
      }

      // Default layout for other templates
      const { container } = config;
      const containerStyle = mergeStyles(container, sectionStyle?.containerOverrides || {});
      if (sectionStyle?.fontSize) containerStyle.fontSize = sectionStyle.fontSize;
      if (sectionStyle?.fontFamily) containerStyle.fontFamily = sectionStyle.fontFamily;
      if (sectionStyle?.color) containerStyle.color = sectionStyle.color;
      if (config.layout === 'grid' && sectionStyle?.columns) {
        containerStyle.gridTemplateColumns = `repeat(${sectionStyle.columns}, 1fr)`;
      }

      return (
        <div style={containerStyle}>
          {allKeywords.map(({ keyword, flatIndex: currentFlatIndex, skillIndex, keywordIndex }) => (
            <SkillItem
              key={`${skillIndex}-${keywordIndex}-${currentFlatIndex}`}
              keyword={keyword}
              config={config.item}
              isActive={activeIndex === currentFlatIndex}
              isEditing={editingField === `${skillIndex}-${keywordIndex}`}
              sectionStyle={sectionStyle}
              onFocus={(e) => handleKeywordFocus(skillIndex, keywordIndex, e)}
              onInput={(e) => handleKeywordInput(skillIndex, keywordIndex, e)}
              onBlur={(e) => handleKeywordBlur(skillIndex, keywordIndex, e)}
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex(currentFlatIndex);
                setSelectedSection('skills');
              }}
              entryRef={el => entryRefs.current[currentFlatIndex] = el}
              flatIndex={currentFlatIndex}
            />
          ))}
        </div>
      );
    };

    if (removed) {
      return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
    }

    // Always show the section if it's selected (skills), even if no skills exist yet
    // For europass template, always show since we have default empty skill
    if ((!skills || skills.length === 0) && selectedSection !== 'skills' && templateId !== 'europass') {
      return null;
    }

    // Check layout types
    const isTemp3Layout = config.header?.position === 'left';
    const isTemp4Layout = config.header?.position === 'inline';
    const isSidebarLayout = config.layout === 'sidebar-list' || templateId === 'temp5';
    const hasTopLine = config.topLine?.show;
    const hasHeaderLine = config.headerLine?.show;

    return (
      <section
        data-section="skills"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 'none',
          ...sectionStyle,
          backgroundColor: sectionStyle?.backgroundColor || 'transparent',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Top horizontal line for temp3 */}
        {hasTopLine && (
          <div style={config.topLine.style}></div>
        )}

        {/* Header with inline line for temp4 */}
        {isTemp4Layout && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '16px',
          }}>
            {renderHeader()}
            {hasHeaderLine && (
              <div style={config.headerLine.style}></div>
            )}
          </div>
        )}

        {/* Skills content */}
        <div style={{
          display: 'flex',
          flexDirection: (isTemp3Layout && !isTemp4Layout) ? 'row' : 'column',
          alignItems: (isTemp3Layout && !isTemp4Layout) ? 'flex-start' : 'stretch',
          gap: (isTemp3Layout && !isTemp4Layout) ? '32px' : '0',
        }}>
          {isSidebarLayout ? (
            <>
              {/* Sidebar layout for temp5 */}
              <div style={config.container}>
                {renderHeader()}
                {renderSkillsContainer()}
              </div>
            </>
          ) : isTemp3Layout && !isTemp4Layout ? (
            <>
              {/* Header on the left for temp3 */}
              <div style={{ flexShrink: 0 }}>
                {renderHeader()}
              </div>
              {/* Skills container on the right for temp3 */}
              <div style={{ flex: 1 }}>
                {renderSkillsContainer()}
              </div>
            </>
          ) : isTemp4Layout ? (
            <>
              {/* Just skills container for temp4 (header already rendered above) */}
              {renderSkillsContainer()}
            </>
          ) : (
            <>
              {/* Default stacked layout for other templates */}
              {renderHeader()}
              {renderSkillsContainer()}
            </>
          )}
        </div>

        {/* Template-specific styles */}
        <style>{`
          [data-placeholder]:empty:before { 
            content: attr(data-placeholder); 
            color: #888; 
            pointer-events: none; 
          }
          ${config.item.hoverEffects ? `
          [data-section="skills"] [data-skill-item]:hover {
            transform: translateY(-1px);
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          }
          ` : ''}
          [data-section="skills"] span[contenteditable]:focus {
            background: rgba(255,255,255,0.1) !important;
            border-radius: 4px;
          }
        `}</style>
      </section>
    );
  }
);

export default Skills;
