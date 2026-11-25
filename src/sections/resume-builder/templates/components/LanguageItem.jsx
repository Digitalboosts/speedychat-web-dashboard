import React from 'react';

const LanguageItem = React.forwardRef(({
  language,
  proficiency,
  index,
  config,
  isActive = false,
  isEditing,
  onEdit,
  onUpdate,
  onRemove,
  onClick,
  style = {}
}, ref) => {
  // Fallback config if not provided
  const fallbackConfig = {
    layout: 'standard',
    item: {
      style: {
        padding: '2px 0',
        cursor: 'pointer',
        display: 'inline-block',
        fontSize: '13px',
        fontWeight: 400,
        minWidth: '80px',
        minHeight: '24px',
        verticalAlign: 'bottom',
        transition: 'all 0.2s ease',
      },
      activeStyle: {
        borderBottom: '2px solid #009669',
        background: 'rgba(0,150,105,0.1)',
      },
    },
  };

  const safeConfig = config || fallbackConfig;
  const isActiveEditing = isEditing === `language-${index}`;

  // Render different layouts if needed
  const renderLanguageContent = () => {
    const baseStyle = {
      ...safeConfig.item?.style,
      ...(isActive ? safeConfig.item?.activeStyle : {}),
      ...style,
    };

    // Timeline layout (if used)
    if (safeConfig.layout === 'timeline' && safeConfig.item?.timelineDot) {
      return (
        <div style={{ position: 'relative' }}>
          <div style={safeConfig.item.timelineDot} />
          <span
            ref={ref}
            contentEditable={true}
            suppressContentEditableWarning={true}
            style={baseStyle}
            onClick={(e) => {
              e.stopPropagation();
              onClick?.();
              onEdit?.(`language-${index}`);
            }}
            onBlur={(e) => {
              const newValue = e.target.textContent.trim();
              if (newValue !== language) {
                onUpdate?.('language', newValue);
              }
              onEdit?.(null);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                e.target.blur();
              }
              if (e.key === 'Delete' && e.ctrlKey) {
                e.preventDefault();
                onRemove?.();
              }
            }}
          >
            {language || ''}
          </span>
        </div>
      );
    }

    // Standard and pills layout
    return (
      <span
        ref={ref}
        style={{
          ...safeConfig.item?.style,
          ...(isActive ? safeConfig.item?.activeStyle : {}),
          ...style,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
        }}
        onClick={(e) => {
          e.stopPropagation();
          onClick?.();
          onEdit?.(`language-${index}`);
        }}
      >
        <span
          contentEditable={true}
          suppressContentEditableWarning={true}
          data-placeholder="Language"
          style={{
            outline: 'none',
            background: 'transparent',
            minWidth: 40,
          }}
          onBlur={(e) => {
            const newValue = e.target.textContent.trim();
            if (newValue !== language) {
              onUpdate?.('language', newValue);
            }
            onEdit?.(null);
          }}
        >
          {language || ''}
        </span>
        <span
          contentEditable={true}
          suppressContentEditableWarning={true}
          data-placeholder="Proficiency"
          style={{
            outline: 'none',
            background: 'transparent',
            minWidth: 40,
            color: '#888',
          }}
          onBlur={(e) => {
            const newValue = e.target.textContent.trim();
            if (newValue !== proficiency) {
              onUpdate?.('proficiency', newValue);
            }
            onEdit?.(null);
          }}
        >
          {proficiency || ''}
        </span>
      </span>
    );
  };

  return renderLanguageContent();
});

LanguageItem.displayName = 'LanguageItem';

export default LanguageItem;