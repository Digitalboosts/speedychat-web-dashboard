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
import SectionHeading from 'src/components/SectionHeading';
import { toast } from 'sonner';
import { getTemplateConfig, mergeStyles } from '../configs/templateConfigs';

const Summary = forwardRef(({ sectionNames, summaryText, sectionStyle, templateId = 'temp1' }, ref) => {
  const { updateSummary, setSelectedSection, setResumeData, selectedSection } = useResumeData();
  const entryRefs = useRef([]);
  const headingRef = useRef(null);
  const initialEntries = (summaryText || '').split('\n').map((s) => s.trim());
  const [entries, setEntries] = useState(initialEntries.length ? initialEntries : ['']);
  const [removed, setRemoved] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1); // -1 means heading selected

  // Get template configuration
  const config = getTemplateConfig(templateId, 'summary');

  useEffect(() => {
    const newInitialEntries = (summaryText || '').split('\n').map((s) => s.trim());
    const newEntries = newInitialEntries.length ? newInitialEntries : [''];
    setEntries(newEntries);
    setRemoved(false);
    setActiveIndex(-1);
  }, [summaryText]);

  useEffect(() => {
    if (selectedSection !== 'summary') {
      setActiveIndex(-1);
    }
  }, [selectedSection]);

  const persist = useCallback((nextEntries) => {
    const normalized = nextEntries.map((e) => e.replace(/\s+$/, ''));
    updateSummary(normalized.join('\n'));
  }, [updateSummary]);

  const handleEntryBlur = (idx) => {
    const el = entryRefs.current[idx];
    if (!el) return;
    const text = el.textContent || '';
    setEntries((prev) => {
      const next = [...prev];
      next[idx] = text;
      persist(next);
      return next;
    });
  };

  const addEntry = () => {
    if (removed) {
      setRemoved(false);
      setEntries(['']);
      persist(['']);
      setActiveIndex(0);
      setTimeout(() => {
        const el = entryRefs.current[0];
        if (el) el.focus();
      }, 0);
      return;
    }
    if (entries.length < 2) {
      setEntries((prev) => {
        const next = [...prev, ''];
        persist(next);
        return next;
      });
      setActiveIndex(entries.length);
      setTimeout(() => {
        const el = entryRefs.current[entries.length];
        if (el) el.focus();
      }, 0);
    } else {
      toast.error("Maximum of 2 entries allowed");
    }
  };

  const deleteEntry = () => {
    if (activeIndex === -1 || entries.length === 1) {
      setResumeData((resumeData) => {
        const { summary, ...restData } = resumeData;
        return restData;
      });
      setRemoved(true);
      setSelectedSection(null); // Clear selection when section is deleted
      return;
    }
    setEntries((prev) => {
      const next = prev.filter((_, i) => i !== activeIndex);
      const newIndex = Math.max(0, activeIndex - (activeIndex === prev.length - 1 ? 1 : 0));
      setActiveIndex(newIndex);
      persist(next);
      return next;
    });
  };

  const moveUp = () => {
    if (activeIndex <= 0) return;
    const newIndex = activeIndex - 1;
    setEntries((prev) => {
      const updated = [...prev];
      [updated[activeIndex - 1], updated[activeIndex]] = [
        updated[activeIndex],
        updated[activeIndex - 1],
      ];
      persist(updated);
      return updated;
    });
    setActiveIndex(newIndex);
    setTimeout(() => {
      const el = entryRefs.current[newIndex];
      if (el) el.focus();
    }, 0);
  };

  const moveDown = () => {
    if (activeIndex >= entries.length - 1) return;
    const newIndex = activeIndex + 1;
    setEntries((prev) => {
      const updated = [...prev];
      [updated[activeIndex + 1], updated[activeIndex]] = [
        updated[activeIndex],
        updated[activeIndex + 1],
      ];
      persist(updated);
      return updated;
    });
    setActiveIndex(newIndex);
    setTimeout(() => {
      setSelectedSection('summary');
      const el = entryRefs.current[newIndex];
      if (el) {
        el.focus();
        el.click();
      }
    }, 10);
  };

  // Add improveWritingEntry to ref
  const improveWritingEntry = async (idx, data) => {
    if (typeof idx === 'number' && idx >= 0 && idx < entries.length && data && data.text) {
      setEntries((prev) => {
        const next = [...prev];
        next[idx] = data.text;
        persist(next);
        return next;
      });
    }
  };

  useImperativeHandle(ref, () => ({
    addEntry,
    deleteEntry,
    moveUp,
    moveDown,
    entriesCount: entries.length,
    activeIndex,
    hasEntries: entries.length > 0 && !removed,
    canMoveUp: activeIndex > 0 && activeIndex !== -1,
    canMoveDown: activeIndex < entries.length - 1 && activeIndex !== -1,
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
      if (typeof idx === 'number' && idx >= 0 && idx < entries.length) {
        return entries[idx];
      }
      return '';
    },
    improveWritingEntry,
  }), [entries, activeIndex, removed]);

  if (removed) {
    return null;
  }

  const handleSectionHeadingClick = (e) => {
    e.stopPropagation();
    setActiveIndex(-1);
    setSelectedSection('summary');
  };

  const handleSectionHeadingBlur = (e) => {
    const newHeading = e.target.textContent || e.target.innerHTML;
    // Update heading in sectionNames
    const currentSectionNames = useResumeData().resumeData?.sectionName || {};
    useResumeData().updateField('sectionName', { ...currentSectionNames, summary: newHeading });
  };

  // Use dynamic heading from sectionNames, fallback to provided heading or default
  const sectionHeading = sectionNames.summary || heading || 'SUMMARY';
  // Render header based on template configuration
  const renderHeader = () => {
    const { header } = config;
    const headerStyle = mergeStyles(header.style, sectionStyle?.headerOverrides || {});
    const sectionHeading = (sectionNames.summary || heading || 'SUMMARY');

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
            data-placeholder="PROFESSIONAL SUMMARY"
          >
            {sectionHeading}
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

    if (templateId === 'temp1') {
      Object.assign(headerStyle, {
        color: sectionStyle?.primaryColor || '#222',
        fontSize: sectionStyle?.headingFontSize || 16,
        borderBottom: `2px solid ${sectionStyle?.secondaryColor || '#5e7588'}`,
        width: '100%',
        display: 'block',
        // paddingBottom: '6px',
        // marginBottom: '18px',
        background: 'none',
        borderRadius: 0,
        textTransform: 'uppercase',
      });
      return (
        <SectionHeading
          ref={headingRef}
          value={sectionHeading}
          placeholder="SUMMARY"
          style={headerStyle}
          onClick={handleSectionHeadingClick}
          onBlur={handleSectionHeadingBlur}
        />
      );
    }

    if (templateId === 'temp2') {
      Object.assign(headerStyle, {
        background: sectionStyle?.primaryColor || '#70bfff',
        color: sectionStyle?.secondaryColor || '#222',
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
      delete headerStyle.borderBottom;
      delete headerStyle.paddingBottom;
      delete headerStyle.marginBottom;
      return (
        <div
          ref={headingRef}
          contentEditable
          suppressContentEditableWarning
          onBlur={handleSectionHeadingBlur}
          onClick={handleSectionHeadingClick}
          style={headerStyle}
          data-placeholder="SUMMARY"
        >
          {sectionHeading}
        </div>
      );
    }

    // If you add more templates in future, handle them here
    return null;
  };

  return (
    <SectionWrapper
      sectionKey="summary"
      toolbar={{
        add: addEntry,
        delete: deleteEntry,
        moveUp: moveUp,
        moveDown: moveDown,
      }}
      childRef={ref}
      styleOverrides={sectionStyle}
    >
      {/* <SectionHeading
        ref={headingRef}
        value={sectionNames?.summary || 'Summary'}
        placeholder="Summary"
        style={{
          color: sectionStyle?.primaryColor || 'red',
          fontSize: sectionStyle?.headingFontSize || 16,
          // fontSize: sectionStyle?.headingFontSize || 22,
        }}
        onClick={(e) => {
          e.stopPropagation();
          setActiveIndex(-1);
          setSelectedSection('summary');
        }}
        onBlur={e => {
          const newHeading = e.target.textContent || e.target.innerHTML;
          // Update heading in sectionNames
          const currentSectionNames = useResumeData().resumeData?.sectionName || {};
          useResumeData().updateField('sectionName', { ...currentSectionNames, summary: newHeading });
        }}
      /> */}
      {/* Experience header */}
      {renderHeader()}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {entries.map((val, idx) => (
          <p
            key={idx}
            ref={(el) => (entryRefs.current[idx] = el)}
            contentEditable
            suppressContentEditableWarning
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex(idx);
              setSelectedSection('summary');
            }}
            onBlur={e => {
              // If empty or only <br>, clear innerHTML so placeholder shows
              if (!e.currentTarget.textContent.trim() || e.currentTarget.innerHTML === '<br>') {
                e.currentTarget.innerHTML = '';
              }
              handleEntryBlur(idx);
            }}
            onInput={e => {
              // Remove <br> or whitespace so placeholder shows
              if (!e.currentTarget.textContent.trim() || e.currentTarget.innerHTML === '<br>') {
                e.currentTarget.innerHTML = '';
              }
            }}
            data-placeholder="Click to add summary description..."
            style={{
              marginBottom: 0,
              marginTop: 8,
              outline: 'none',
              // margin: 0,
              lineHeight: 1.2,
              // padding: '2px 4px',
              border:
                activeIndex === idx
                  ? `1px solid ${sectionStyle?.primaryColor || '#009669'}`
                  : '1px solid transparent',
              borderRadius: 4,
              minHeight: 18,
              background: activeIndex === idx ? 'rgba(0,150,105,0.06)' : 'transparent',
              cursor: 'text',
              position: 'relative',
            }}
          >
            {val || ''}
          </p>
        ))}
      </div>
      <style>{`
        [data-placeholder]:empty:before { content: attr(data-placeholder); color: #888; pointer-events: none; }
      `}</style>
    </SectionWrapper>
  );
});

export default Summary;
