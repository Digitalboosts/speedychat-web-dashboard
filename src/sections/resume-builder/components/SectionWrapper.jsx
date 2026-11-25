import React, { useState, useCallback, useRef, useEffect } from 'react';
import AIIconWithTooltip from './AIIconWithTooltip';
import { useResumeData } from '../context/ResumeContext';
import { getSectionWrapperStyle } from '../utils/sectionWrapperStyle';
import SectionToolbar from './sectionToolbar';

/**
 * Generic wrapper that:
 *  - Applies selectable styling
 *  - Shows a floating toolbar when active
 *  - Manages simple settings toggles (Switches) per section
 *  - Passes settings values into the child component as `sectionSettings`
 *
 * Props:
 *  sectionKey: unique key for selection
 *  spacing: number (margin below)
 *  toolbar (optional): {
 *    add?, delete?, moveUp?, moveDown?,
 *    settingsOptions?: [{key,label, defaultValue?}],
 *    initialSettingsValues?: { [key]: boolean }
 *  }
 *  children: single React element
 */
import TailoredSummaryModal from '../../../components/aiWriting/AiWritingModal';
import AISuggestionsModal from './AISuggestionsModal';
import { useSelector } from 'react-redux';
import { logger } from 'src/utils/logger';

export default function SectionWrapper({
  // Custom request handler for summary section
  sectionKey,
  spacing = 0,
  toolbar = {},
  children,
  styleOverrides = {},
  childRef: externalChildRef = null,
}) {
  // logger.log("sectionKey:",sectionKey )
  const { user, allMessage, token, isAuth, freeToken } = useSelector((store) => store.AuthReducer);

  const [aiSuggestions, setAISuggestions] = useState(null);

  const handleCustomRequest = async (text, payload) => {
    let entryText = '';
    if (sectionKey === 'summary' && childRef.current && typeof childRef.current.getEntryText === 'function' && activeIndex >= 0) {
      entryText = childRef.current.getEntryText(activeIndex);
    } else {
      const wrapper = document.querySelector('[data-section-key="summary"]');
      if (wrapper) {
        const input = wrapper.querySelector('textarea, input');
        if (input && input.value) {
          entryText = input.value;
        }
      }
    }
    if (!entryText && payload && payload.text) {
      entryText = payload.text;
    }
    const user_prompt = payload.user_prompt;
    if (sectionKey === 'summary' && childRef.current && childRef.current.improveWritingEntry && activeIndex >= 0) {
      try {
        const res = await fetch('http://20.163.239.30:9033/expedichat/v0/generate/resume/recommendations/', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token.access}`,
          },
          body: JSON.stringify({ text: entryText, user_prompt }),
        });
        const data = await res.json();
        logger.log("ai assistant data:", data);
        if (data && Array.isArray(data.msg) && data.msg.length > 0) {
          setAISuggestions(data.msg);
        } else if (data && data.text) {
          await childRef.current.improveWritingEntry(activeIndex, data);
        }
        setShowAITooltip(false);
      } catch (err) {
        logger.error('Custom request error:', err);
      }
    }
  };
  const { selectedSection, setSelectedSection } = useResumeData();
  const isActive = selectedSection === sectionKey;

  const {
    add: onAdd,
    delete: onDelete,
    moveUp: onMoveUp,
    moveDown: onMoveDown,
    settingsOptions = [],
    initialSettingsValues = {},
  } = toolbar;

  const computedDefaults = settingsOptions.reduce((acc, opt) => {
    acc[opt.key] = initialSettingsValues[opt.key] ?? (opt.defaultValue !== undefined ? opt.defaultValue : true);
    return acc;
  }, {});

  const [settingsValues, setSettingsValues] = useState(computedDefaults);
  // Child ref (external if provided)
  const internalRef = useRef(null);
  const childRef = externalChildRef || internalRef;
  const [, forceUpdate] = useState(0);

  // If parent passes onSettingsChange, call it when settings change
  const handleSettingsChange = useCallback((next) => {
    setSettingsValues(next);
    if (toolbar.onSettingsChange) {
      toolbar.onSettingsChange(next);
    }
  }, [toolbar]);

  const wrapperStyle = {
    ...getSectionWrapperStyle(sectionKey, selectedSection, spacing),
    ...styleOverrides,
  };

  const toolbarPresent = !!(onAdd || onDelete || onMoveUp || onMoveDown || settingsOptions.length);

  // Debug log after childRef is initialized
  useEffect(() => {
    if (typeof childRef !== 'undefined' && toolbarPresent && isActive && sectionKey === 'education') {
      logger.log('SectionWrapper: Education toolbar rendered', { childRef, onAdd });
    }
  }, [toolbarPresent, isActive, sectionKey, childRef, onAdd]);


  // Debug log after childRef is initialized
  useEffect(() => {
    if (typeof childRef !== 'undefined' && toolbarPresent && isActive && sectionKey === 'education') {
      logger.log('SectionWrapper: Education toolbar rendered', { childRef, onAdd });
    }
  }, [toolbarPresent, isActive, sectionKey, childRef, onAdd]);

  // Track toolbar position for summary section
  const [toolbarPosition, setToolbarPosition] = useState(null);

  // Get child component's capabilities for arrow visibility
  const childCapabilities = childRef.current || {};
  const canMoveUp = childCapabilities.canMoveUp !== undefined ? childCapabilities.canMoveUp : !!onMoveUp;
  const canMoveDown = childCapabilities.canMoveDown !== undefined ? childCapabilities.canMoveDown : !!onMoveDown;

  // Force re-render when child capabilities might have changed
  const wrapperRef = useRef(null);
  useEffect(() => {
    if (isActive && childRef.current && childRef.current.getToolbarAnchor) {
      // Update toolbar position when active or selection changes
      const updateToolbarPos = () => {
        if (!childRef.current || !childRef.current.getToolbarAnchor) {
          setToolbarPosition(null);
          return;
        }
        const anchor = childRef.current.getToolbarAnchor();
        const wrapper = wrapperRef.current;
        if (anchor && wrapper) {
          const anchorRect = anchor.getBoundingClientRect();
          const wrapperRect = wrapper.getBoundingClientRect();
          setToolbarPosition({
            top: anchorRect.top - wrapperRect.top - (sectionKey === 'skills' ? 10 : 0), // Reduced offset for skills
            left: anchorRect.left - wrapperRect.left + anchorRect.width / 2,
          });
        } else {
          setToolbarPosition(null);
        }
      };
      window.addEventListener('scroll', updateToolbarPos);
      window.addEventListener('resize', updateToolbarPos);
      // Poll for selection changes
      const interval = setInterval(updateToolbarPos, 100);

      // Listen for activeIndex changes (entry selection) if available
      let lastActiveIndex = childRef.current.activeIndex;
      const activeIndexInterval = setInterval(() => {
        if (childRef.current.activeIndex !== undefined && childRef.current.activeIndex !== lastActiveIndex) {
          lastActiveIndex = childRef.current.activeIndex;
          setTimeout(updateToolbarPos, 0);
        }
      }, 50);

      return () => {
        window.removeEventListener('scroll', updateToolbarPos);
        window.removeEventListener('resize', updateToolbarPos);
        clearInterval(interval);
        clearInterval(activeIndexInterval);
      };
    } else {
      setToolbarPosition(null);
    }
  }, [isActive, childRef]);

  // AI icon and tooltip state
  const [showAITooltip, setShowAITooltip] = useState(false);
  const [showTailoredSummaryModal, setShowTailoredSummaryModal] = useState(false);
  const handleAIClick = (e) => {
    e.stopPropagation();
    logger.log('AI icon clicked', showAITooltip);
    // Open tooltip (do not change functionality/UI here)
    setShowAITooltip(true);
  };
  const handleGenerateSummary = () => {
    setShowAITooltip(false);
    setShowTailoredSummaryModal(true);
  };

  // For awards and summary section, use external AIIconWithTooltip
  let activeIndex = childRef?.current?.activeIndex;
  let hasEntries = childRef.current?.hasEntries;
  // Prefer an explicit toolbar anchor exposed by the child (getToolbarAnchor).
  // This covers components that compute their own anchor (awards, projects, etc.).
  let entryNode = null;
  try {
    if (childRef.current && typeof childRef.current.getToolbarAnchor === 'function') {
      entryNode = childRef.current.getToolbarAnchor();
    } else {
      // Fallback to older behavior: use entryRefs based on activeIndex when available
      if (sectionKey === 'awards' || sectionKey === 'experience' || sectionKey === 'projects') {
        entryNode = childRef.current?.entriesCount > 0 && childRef.current?.entriesCount > activeIndex
          ? childRef.current?.entryRefs?.[activeIndex]
          : null;
      } else if (sectionKey === 'summary') {
        entryNode = childRef.current?.entriesCount > 0 && childRef.current?.entriesCount > activeIndex && childRef.current?.entryRefs
          ? childRef.current?.entryRefs[activeIndex]
          : null;
      }
    }
  } catch (err) {
    entryNode = null;
  }
  // Compute anchorPositFion relative to wrapper for precise placement
  let anchorPosition = null;
  if (entryNode && wrapperRef.current) {
    try {
      const anchorRect = entryNode.getBoundingClientRect();
      const wrapperRect = wrapperRef.current.getBoundingClientRect();
      anchorPosition = {
        top: anchorRect.top - wrapperRect.top - (sectionKey === 'summary' ? 13 : 0),
        left: anchorRect.left - wrapperRect.left,
        width: anchorRect.width,
        height: anchorRect.height,
      };
    } catch (err) {
      anchorPosition = null;
    }
  }

  return (
    <div
      ref={wrapperRef}
      style={{
        ...wrapperStyle,
        position: 'relative',
        zIndex: isActive ? 1402 : 1, // bump to 1402 for safety
      }}
      onClick={(e) => {
        e.stopPropagation();
        setSelectedSection(sectionKey);
      }}
    >
      {(sectionKey === 'awards' ||
        sectionKey === 'summary' ||
        sectionKey === 'experience' ||
        sectionKey === 'projects') && isActive && ((hasEntries || showAITooltip)) && (
          <AIIconWithTooltip
            show={true}
            entryNode={entryNode}
            anchorPosition={anchorPosition}
            onClick={handleAIClick}
            showAITooltip={showAITooltip}
            setShowAITooltip={setShowAITooltip}
            sectionKey={sectionKey}
            // allow other sections to open the same tailored-summary modal
            onGenerateSummary={(sectionKey === 'summary' || sectionKey === 'experience' || sectionKey === 'projects' || sectionKey === 'awards') ? handleGenerateSummary : undefined}
            onImproveWriting={(sectionKey === 'summary' || sectionKey === 'experience' || sectionKey === 'projects' || sectionKey === 'awards') ? async () => {
              if (childRef.current?.improveWritingEntry && activeIndex >= 0) {
                await childRef.current.improveWritingEntry(activeIndex);
              }
            } : undefined}
            // Accept either a raw string or an object { user_prompt }
            onCustomRequest={(sectionKey === 'summary' || sectionKey === 'experience' || sectionKey === 'projects' || sectionKey === 'awards') ? (payload) => {
              let entryText = '';
              if (childRef.current?.getEntryText && activeIndex >= 0) {
                entryText = childRef.current.getEntryText(activeIndex);
              }
              const user_prompt = typeof payload === 'string' ? payload : payload?.user_prompt;
              handleCustomRequest(entryText, { user_prompt });
            } : undefined}
          />
        )}
      {showTailoredSummaryModal && (sectionKey === 'summary' || sectionKey === 'experience' || sectionKey === 'projects' || sectionKey === 'awards') && (
        <TailoredSummaryModal
          isAiWritingModalOpen={showTailoredSummaryModal}
          setIsAiWritingModalOpen={setShowTailoredSummaryModal}
        />
      )}
      {aiSuggestions && (sectionKey === 'summary' || sectionKey === 'experience' || sectionKey === 'projects' || sectionKey === 'awards') && (
        <AISuggestionsModal
          suggestions={aiSuggestions}
          onSelect={async (selected) => {
            if (childRef.current?.improveWritingEntry && activeIndex >= 0) {
              await childRef.current.improveWritingEntry(activeIndex, { text: selected });
              setAISuggestions(null);
            }
          }}
          onClose={() => setAISuggestions(null)}
        />
      )}
      {toolbarPresent && isActive && (sectionKey !== 'experience' || settingsOptions.length > 0) && (
        <div style={{
          // Ensure toolbar container matches skills section width
          ...(sectionKey === 'skills' ? {
            width: '100%',
            position: 'relative'
          } : {})
        }}>
          <SectionToolbar
            onAdd={onAdd}
            onDelete={onDelete}
            showUp={canMoveUp && !!onMoveUp}
            showDown={canMoveDown && !!onMoveDown}
            onMoveUp={onMoveUp}
            onMoveDown={onMoveDown}
            sectionKey={sectionKey}
            settings={settingsOptions.length ? {
              options: settingsOptions,
              values: settingsValues,
              onChange: handleSettingsChange,
            } : null}
            position={toolbarPosition}
          />
        </div>
      )}

      {React.isValidElement(children)
        ? React.cloneElement(children, { sectionSettings: settingsValues, ref: childRef })
        : children}
    </div>
  );
}
