import React, { useEffect, useRef } from 'react';

/**
 * Generic SkillItem Component
 * Adapts its rendering based on configuration passed to it
 */
const SkillItem = ({
  keyword,
  config,
  isActive,
  isEditing,
  sectionStyle,
  onFocus,
  onInput,
  onBlur,
  onClick,
  entryRef,
  flatIndex,
  templateId
}) => {
  const editableRef = useRef(null);
  
  // Update DOM content only when not actively editing
  useEffect(() => {
    if (!editableRef.current) return;
    
    // Only update if this element is NOT currently focused (not being edited)
    if (document.activeElement !== editableRef.current) {
      if (editableRef.current.innerHTML !== (keyword || '')) {
        editableRef.current.innerHTML = keyword || '';
      }
    }
  }, [keyword]);



  const getItemStyle = () => {
    let baseStyle = { ...config.style };

    // Apply template-specific font settings
    if (sectionStyle?.fontSize) baseStyle.fontSize = sectionStyle.fontSize;
    if (sectionStyle?.fontFamily) baseStyle.fontFamily = sectionStyle.fontFamily;
    if (sectionStyle?.color) baseStyle.color = sectionStyle.color;

    // Apply active state styles
    if (isActive && config.activeStyle) {
      baseStyle = { ...baseStyle, ...config.activeStyle };
    }

    // Template-specific active state handling
    if (isActive) {
      switch (config.type) {
        case 'chip':
          baseStyle.borderBottom = `2px solid ${sectionStyle?.primaryColor || '#009669'}`;
          break;
        case 'list-item':
          baseStyle.borderColor = sectionStyle?.primaryColor || '#009669';
          break;
        case 'bullet-item':
          // Bullet items just get background highlight when active
          break;
        case 'sidebar-item':
          // Sidebar items get subtle background highlight when active
          baseStyle.backgroundColor = config.activeStyle?.backgroundColor || 'rgba(255, 255, 255, 0.1)';
          baseStyle.outline = config.activeStyle?.outline || '1px dashed rgba(255, 255, 255, 0.3)';
          baseStyle.borderRadius = config.activeStyle?.borderRadius || '2px';
          break;
      }
    } else if (config.type === 'chip') {
      baseStyle.borderBottom = `1px solid ${sectionStyle?.color || '#fff'}`;
    }

    return baseStyle;
  };

  const getSpanStyle = () => {
    let spanStyle = {
      cursor: 'text',
      outline: 'none',
      background: 'transparent',
      border: 'none',
      display: 'block',
    };

    // Template-specific span styling
    switch (config.type) {
      case 'chip':
        spanStyle.color = isEditing ? '#000' : (sectionStyle?.color || '#fff');
        break;
      case 'plain':
      case 'list-item':
      case 'bullet-item':
      case 'sidebar-item':
        spanStyle.color = sectionStyle?.color || '#222';
        break;
    }

    return spanStyle;
  };

  if (templateId === 'europass') {
    return (
      <span
        ref={entryRef}
        onClick={onClick}
        style={{
          cursor: 'pointer',
          outline: 'none',
          border: 'none',
          backgroundColor: isActive ? 'rgba(0, 61, 122, 0.05)' : 'transparent',
          fontSize: '13px',
          minWidth: 30,
          display: 'inline-block',
        }}
        data-skill-item="europass"
      >
        <span
          ref={editableRef}
          contentEditable
          suppressContentEditableWarning
          data-placeholder={(!keyword || keyword.trim() === '') ? "Enter skill" : undefined}
          onFocus={onFocus}
          onInput={onInput}
          onBlur={onBlur}
          style={{
            outline: 'none',
            border: 'none',
            backgroundColor: 'transparent',
            minWidth: 30,
            display: 'inline-block',
          }}
          spellCheck={false}
        />
        <style>{`
          [data-placeholder]:empty:before { 
            content: attr(data-placeholder); 
            color: #888; 
            pointer-events: none; 
          }
        `}</style>
      </span>
    );
  }

  return (
    <>
      {config.type === 'sidebar-item' ? (
        <li
          ref={entryRef}
          onClick={onClick}
          style={getItemStyle()}
          data-skill-item={config.type}
        >
          <span
            ref={editableRef}
            contentEditable={true}
            suppressContentEditableWarning={true}
            spellCheck={false}
            onFocus={onFocus}
            onInput={onInput}
            onBlur={onBlur}
            style={getSpanStyle()}
            data-placeholder={keyword ? undefined : 'Skill'}
          />
        </li>
      ) : (
        <div
          ref={entryRef}
          onClick={onClick}
          style={getItemStyle()}
          data-skill-item={config.type}
        >
          {/* Render bullet for bullet-item type */}
          {config.type === 'bullet-item' && config.bullet && (
            <span style={config.bullet.style}>
              {config.bullet.content}
            </span>
          )}
          <span
            ref={editableRef}
            contentEditable={true}
            suppressContentEditableWarning={true}
            spellCheck={false}
            onFocus={onFocus}
            onInput={onInput}
            onBlur={onBlur}
            style={getSpanStyle()}
            data-placeholder={keyword ? undefined : 'Skill'}
          />
        </div>
      )}
    </>
  );
};

export default SkillItem;