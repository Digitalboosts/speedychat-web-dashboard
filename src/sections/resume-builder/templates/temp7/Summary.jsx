import React, {
  forwardRef,
  useRef,
  useState,
  useEffect,
  useCallback,
  useImperativeHandle
} from 'react';
import { useResumeData } from '../../context/ResumeContext';
import { toast } from 'sonner';

const Summary = forwardRef(({ sectionNames, summaryText, sectionStyle, templateId = 'temp7', originalData }, ref) => {
  const { updateSummary, setSelectedSection, setResumeData, selectedSection } = useResumeData();
  const entryRefs = useRef([]);
  const headingRef = useRef(null);
  const initialEntries = (summaryText || '').split('\n').map((s) => s.trim());
  const [entries, setEntries] = useState(initialEntries.length ? initialEntries : ['']);
  const [removed, setRemoved] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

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
      toast.error("Maximum of 2 entries allowed for temp7");
    }
  };

  const deleteEntry = () => {
    if (activeIndex === -1 || entries.length === 1) {
      setResumeData((resumeData) => {
        const { summary, ...restData } = resumeData;
        return restData;
      });
      setRemoved(true);
      setSelectedSection(null);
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
  };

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
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  const handleSectionHeadingClick = (e) => {
    e.stopPropagation();
    setActiveIndex(-1);
    setSelectedSection('summary');
  };

  const handleSectionHeadingBlur = (e) => {
    const newHeading = e.target.textContent || e.target.innerHTML;
  };

  if ((!entries || entries.length === 0 || (entries.length === 1 && !entries[0])) && selectedSection !== 'summary') {
    return null;
  }

  const baseFontSize = sectionStyle?.fontSize || 14;

  return (
    <section
      style={{
        marginBottom: 30
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          marginBottom: 12,
          marginTop: 0,
          width: '100%'
        }}
      >
        <h3
          style={{
            fontSize: 20,
            fontWeight: 700,
            color: '#2B8A8A',
            textTransform: 'none',
            margin: 0,
            padding: 0,
          }}
        >
          <span
            ref={headingRef}
            contentEditable
            suppressContentEditableWarning
            onClick={handleSectionHeadingClick}
            onBlur={handleSectionHeadingBlur}
            data-placeholder="Profile Summary"
            style={{ outline: 'none', display: 'inline-block' }}
          >
            {sectionNames?.summary || 'Profile Summary'}
          </span>
        </h3>
        <div style={{ flex: 1, height: 2, backgroundColor: '#2B8A8A', opacity: 0.95 }} />
      </div>

      {/* Summary content */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 5 }}>
        {entries.map((val, idx) => (
          <div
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
              if (!e.currentTarget.textContent.trim() || e.currentTarget.innerHTML === '<br>') {
                e.currentTarget.innerHTML = '';
              }
              handleEntryBlur(idx);
            }}
            onInput={e => {
              if (!e.currentTarget.textContent.trim() || e.currentTarget.innerHTML === '<br>') {
                e.currentTarget.innerHTML = '';
              }
            }}
            data-placeholder="Click to add professional summary..."
            style={{
              outline: 'none',
              lineHeight: 1.6,
              fontSize: baseFontSize,
              fontFamily: 'Arial, sans-serif',
              color: '#444',
            //   padding: '8px 12px',
              border: activeIndex === idx
                ? '2px solid #333'
                : '2px solid transparent',
              borderRadius: 4,
              minHeight: 24,
              background: activeIndex === idx 
                ? '#f8f9fa' 
                : 'transparent',
              cursor: 'text',
              position: 'relative',
              transition: 'all 0.2s ease',
              width: '100%',
              boxSizing: 'border-box',
              wordWrap: 'break-word',
              overflowWrap: 'break-word',
              textAlign: 'justify',
            }}
          >
            {val || ''}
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

Summary.displayName = 'Temp7Summary';

export default Summary;