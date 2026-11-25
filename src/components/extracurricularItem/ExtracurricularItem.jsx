import React from 'react';
import PropTypes from 'prop-types';

const ExtracurricularItem = ({
  item = { activity: '' },
  config,
  isSelected = false,
  onClick = () => { },
  onContentChange = () => { },
  index = 0,
  templateId = 'temp1',
}) => {
  const itemConfig = config?.item || {};
  const fieldsConfig = itemConfig?.fields || {};
  const layoutType = config?.layout || 'standard';

  // Get container styles with active state
  const getContainerStyle = () => {
    let style = { ...itemConfig.style };
    if (isSelected && itemConfig.activeStyle) {
      style = { ...style, ...itemConfig.activeStyle };
    }
    return style;
  };

  // Get field-specific style from config
  const getFieldStyle = (fieldName) => {
    const fieldConfig = config.fields?.[fieldName];
    if (!fieldConfig) return {};

    let fieldStyle = { ...fieldConfig.style };

    // Always override with sectionStyle.fontSize if present
    if (itemConfig?.sectionStyle?.fontSize) {
      fieldStyle.fontSize = itemConfig.sectionStyle.fontSize;
    }
    if (itemConfig?.sectionStyle?.fontFamily) {
      fieldStyle.fontFamily = itemConfig.sectionStyle.fontFamily;
    }

    return fieldStyle;
  };

  // Render timeline dot for timeline layouts
  const renderTimelineDot = () => {
    if (layoutType !== 'timeline' || !config?.timeline?.dot?.show) return null;
    return <div style={config.timeline.dot.style} />;
  };

  // Render individual field (contentEditable for consistency with ExperienceItem)
  const renderField = (fieldName, value, placeholder, multiline = false) => {
    if (fieldsConfig[fieldName]?.show === false) return null;
    return (
      <div
        contentEditable
        suppressContentEditableWarning
        onBlur={e => onContentChange(fieldName, e.target.textContent)}
        onInput={e => {
          if (!e.currentTarget.textContent.trim()) {
            e.currentTarget.innerHTML = '';
          }
        }}
        data-placeholder={placeholder}
        style={{
          outline: 'none',
          minHeight: multiline ? 20 : 'auto',
          ...getFieldStyle(fieldName),
        }}
      >
        {value}
      </div>
    );
  };

  // Handle click
  const handleClick = (e) => {
    e.preventDefault();
    onClick();
  };

  // --- Europass Design ---
  if (templateId === 'europass') {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          fontSize: 15,
          color: '#222',
          marginBottom: 0,
          lineHeight: 1.7,
          background: isSelected ? 'rgba(41,87,164,0.07)' : 'transparent',
        }}
        onClick={handleClick}
        data-extracurricular-item="europass"
      >
        <span style={{
          color: '#222',
          fontWeight: 'bold',
          fontSize: 18,
          marginRight: 8,
          lineHeight: '1.7',
          userSelect: 'none',
        }}>•</span>
        <span
          contentEditable
          suppressContentEditableWarning
          onBlur={e => onContentChange('activity', e.target.textContent)}
          onInput={e => {
            if (!e.currentTarget.textContent.trim()) {
              e.currentTarget.innerHTML = '';
            }
          }}
          data-placeholder="Click to edit activity..."
          style={{
            outline: 'none',
            minHeight: 20,
            flex: 1,
            background: 'transparent',
            border: 'none',
            fontSize: 15,
            color: '#222',
            textAlign: 'left',
          }}
        >
          {item.activity}
        </span>
        <style>{`
          [data-placeholder]:empty:before { 
            content: attr(data-placeholder); 
            color: #888; 
            pointer-events: none; 
          }
        `}</style>
      </div>
    );
  }

  // --- Default/Other Templates ---
  return (
    <div
      style={getContainerStyle()}
      onClick={handleClick}
      data-extracurricular-item={layoutType}
    >
      {renderTimelineDot()}
      {renderField(
        'activity',
        item.activity,
        fieldsConfig.activity?.placeholder || 'Click to edit activity...',
        true
      )}
      <style>{`
        [data-placeholder]:empty:before { 
          content: attr(data-placeholder); 
          color: #888; 
          pointer-events: none; 
        }
      `}</style>
    </div>
  );
};

ExtracurricularItem.propTypes = {
  item: PropTypes.shape({
    activity: PropTypes.string,
  }),
  config: PropTypes.object,
  isSelected: PropTypes.bool,
  onClick: PropTypes.func,
  onContentChange: PropTypes.func,
  index: PropTypes.number,
  templateId: PropTypes.string,
};

export default ExtracurricularItem;