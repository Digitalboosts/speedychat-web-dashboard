import React from 'react';
import DateRangeDisplay from 'src/components/DatePicker/DateRangeDisplay';
/**
 * Generic AwardItem Component
 * Adapts its rendering based on configuration passed to it
 */
const AwardItem = ({
  award = {},
  config,
  index,
  templateId = 'temp1',
  isActive = false,
  onClick,
  onFieldBlur,
  onFieldInput,
  onDateChange,
  sectionSettings = {},
  entryRef,
  sectionStyle
}) => {
  // Get item style from config and sectionStyle
  const getItemStyle = () => {
    let baseStyle = { ...config?.style };
    // Apply active state styles
    if (isActive && config?.activeStyle) {
      baseStyle = { ...baseStyle, ...config.activeStyle };
    }
    return baseStyle;
  };

  // Get field style from config
  const getFieldStyle = (fieldName) => {
    const fieldConfig = config.fields?.[fieldName];
    if (!fieldConfig) return {};

    let fieldStyle = { ...fieldConfig.style };

    // Always override with sectionStyle.fontSize if present
    if (sectionStyle?.fontSize) {
      fieldStyle.fontSize = sectionStyle.fontSize;
    }
    if (sectionStyle?.fontFamily) {
      fieldStyle.fontFamily = sectionStyle.fontFamily;
    }

    return fieldStyle;
  };

  // Render timeline dot for timeline layouts
  const renderTimelineDot = () => {
    if (config?.type !== 'timeline' || !config?.timeline?.dot?.show) return null;
    return <div style={config.timeline.dot.style}></div>;
  };

  // Unified field rendering with placeholder and config-driven visibility
  const renderField = (fieldName, content, placeholder, multiline = false) => {
    if (sectionSettings[`show${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)}`] === false) return null;

    // Special case: title + date side by side
    if (fieldName === 'title') {
      return (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            lineHeight: 1.2,
            margin: 0,
            ...getFieldStyle(fieldName),
          }}
        >
          <div
            contentEditable
            suppressContentEditableWarning
            onBlur={e => onFieldBlur(index, fieldName, e)}
            onInput={e => {
              if (!e.currentTarget.textContent.trim()) {
                e.currentTarget.innerHTML = '';
              }
            }}
            data-placeholder={placeholder}
            style={{
              outline: 'none',
              minHeight: multiline ? 20 : 'auto',
              flex: 1,
            }}
          >
            {content}
          </div>
          {sectionSettings?.showDate !== false && (
            <span style={{ marginLeft: 16, flexShrink: 0, ...getFieldStyle('date') }}>
              <DateRangeDisplay
                startDate={award.startDate}
                endDate={award.endDate}
                onStartDateChange={(value) => onDateChange(index, 'startDate', value)}
                onEndDateChange={(value) => onDateChange(index, 'endDate', value)}
                isPresent={award.isPresent}
                fontSize="inherit"
              />
            </span>
          )}
        </div>
      );
    }

    // Default for other fields
    return (
      <div
        contentEditable
        suppressContentEditableWarning
        onBlur={e => onFieldBlur(index, fieldName, e)}
        onInput={e => {
          if (!e.currentTarget.textContent.trim()) {
            e.currentTarget.innerHTML = '';
          }
        }}
        data-placeholder={placeholder}
        style={{
          outline: 'none',
          minHeight: multiline ? 20 : 'auto',
          lineHeight: 1.2,
          margin: 0,
          ...getFieldStyle(fieldName),
        }}
      >
        {content}
      </div>
    );
  };

  return (
    <div
      ref={entryRef}
      onClick={onClick}
      style={{
        cursor: 'pointer',
        position: 'relative',
        ...getItemStyle(),
      }}
      data-award-item={config?.type}
    >
      {/* Timeline dot for timeline layout */}
      {/* {renderTimelineDot()} */}

      {/* Award Title */}
      {renderField('title', award.title, 'Click to edit award title...')}

      {/* Awarded By */}
      {renderField('awarder', award.awarder, 'Click to edit awarder...')}

      {/* Summary */}
      {renderField('summary', award.summary, 'Click to edit summary...', true)}

      {/* CSS for placeholders */}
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

export default AwardItem;