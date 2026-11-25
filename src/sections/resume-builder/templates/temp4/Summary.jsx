import React,
  {
    forwardRef,
    useRef,
    useState,
    useEffect,
    useCallback,
    useImperativeHandle
  } from 'react';
import { useResumeData } from '../../context/ResumeContext';
import { toast } from 'sonner';

const Summary = forwardRef(({ sectionNames, summaryText, sectionStyle, templateId = 'temp4', originalData }, ref) => {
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
      toast.error("Maximum of 2 entries allowed for temp5");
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

  if ((!entries || entries.length === 0 || (entries.length === 1 && !entries[0])) && selectedSection !== 'summary') {
    return null;
  }

  const baseFontSize = sectionStyle?.fontSize || 14;
  const sectionHeading = sectionNames?.summary || 'SUMMARY';
  const mainBlue = sectionStyle?.primaryColor || '#23408e';

  const handleEntryClick = (idx, e) => {
    e.stopPropagation();
    setActiveIndex(idx);
    setSelectedSection('summary');
  };

  return (
    <section style={{ position: 'relative', width: '100%', ...sectionStyle, backgroundColor: 'transparent' }}>
      {/* Blue section heading (matches Experience design) */}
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
        {sectionHeading}
      </div>

      {/* Summary entries (list-style like Experience) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 8 }}>
        {entries.map((val, idx) => (
          <div
            key={idx}
            ref={(el) => (entryRefs.current[idx] = el)}
            onClick={(e) => handleEntryClick(idx, e)}
            contentEditable
            suppressContentEditableWarning
            onBlur={() => handleEntryBlur(idx)}
            data-placeholder="Click to add summary description..."
            style={{
              cursor: 'text',
              outline: 'none',
              border: activeIndex === idx ? `2px solid ${mainBlue}` : '2px solid transparent',
                  backgroundColor: activeIndex === idx ? '#f7fafc' : 'transparent',
                  padding: '0',
              borderRadius: 4,
              minHeight: 24,
              fontSize: baseFontSize,
              fontFamily: sectionStyle?.fontFamily || 'Inter, Arial, sans-serif',
              color: sectionStyle?.color || '#222',
              transition: 'all 0.12s ease',
              width: '100%',
              boxSizing: 'border-box',
              textAlign: 'justify'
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

Summary.displayName = 'Temp4Summary';

export default Summary;