import React from 'react';
import DateRangeDisplay from 'src/components/DatePicker/DateRangeDisplay';

const ExperienceItem = ({
  experience,
  config,
  templateId,
  isActive,
  sectionStyle,
  sectionSettings,
  onFieldBlur,
  onDateChange,
  onPresentChange,
  onClick,
  entryRef,
  index,
}) => {
  // Helper for Europass style
  if (templateId === 'europass') {
    // For Europass template: ALL fields are enabled by default and always accessible
    // Override any settings to ensure all fields are visible and editable
    const safeSettings = {
      showDates: true,
      showLocation: true,
      showPosition: true,
      showCompany: true,
      showResponsibilities: true,
      showAchievements: true,
      // Don't merge with sectionSettings for Europass - always show all fields
    };
    
    return (
      <div
        ref={entryRef}
        onClick={onClick}
        style={{
          cursor: 'pointer',
          position: 'relative',
          marginBottom: '25px',
          padding: '10px',
          borderRadius: '4px',
          backgroundColor: isActive ? 'rgba(0, 61, 122, 0.05)' : 'transparent',
        }}
        data-experience-item="europass"
      >
        {/* Date Range and Location */}
        {(safeSettings.showDates !== false || safeSettings.showLocation !== false) && (
          <div style={{
            fontSize: '13px',
            color: '#666',
            marginBottom: '8px',
            fontWeight: 'bold',
          }}>
            {safeSettings.showDates !== false && (
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <span
                  contentEditable
                  suppressContentEditableWarning
                  data-placeholder="Start Date"
                  onBlur={e => onFieldBlur(index, 'startDate', e)}
                  style={{ 
                    outline: 'none', 
                    border: 'none', 
                    backgroundColor: 'transparent',
                    minWidth: '60px',
                    display: 'inline-block'
                  }}
                >
                  {experience.startDate || ''}
                </span>
                <span>–</span>
                <span
                  contentEditable
                  suppressContentEditableWarning
                  data-placeholder="End Date"
                  onBlur={e => onFieldBlur(index, 'endDate', e)}
                  style={{ 
                    outline: 'none', 
                    border: 'none', 
                    backgroundColor: 'transparent',
                    minWidth: '60px',
                    display: 'inline-block'
                  }}
                >
                  {experience.endDate || ''}
                </span>
              </div>
            )}
            { safeSettings.showLocation !== false && safeSettings.showDates !== false && ' | '}
            {safeSettings.showLocation !== false && (
              <span
                contentEditable
                suppressContentEditableWarning
                data-placeholder="Location"
                onBlur={e => onFieldBlur(index, 'location', e)}
                style={{ 
                  outline: 'none', 
                  border: 'none', 
                  backgroundColor: 'transparent',
                  minWidth: '100px',
                  display: 'inline-block'
                }}
              >
                {experience.location || ''}
              </span>
            )}
          </div>
        )}

        {/* Position and Company */}
        {(safeSettings.showPosition !== false || safeSettings.showCompany !== false) && (
          <div style={{
            fontSize: '14px',
            fontWeight: 'bold',
            color: '#2F5496',
            marginBottom: '10px',
            textTransform: 'uppercase',
          }}>
            {safeSettings.showPosition !== false && (
              <span
                contentEditable
                suppressContentEditableWarning
                data-placeholder="Position"
                onBlur={e => onFieldBlur(index, 'position', e)}
                style={{ 
                  outline: 'none', 
                  border: 'none', 
                  backgroundColor: 'transparent',
                  minWidth: '120px',
                  display: 'inline-block'
                }}
              >
                {experience.position || ''}
              </span>
            )}
            {' '}
            {safeSettings.showCompany !== false && (
              <span
                contentEditable
                suppressContentEditableWarning
                data-placeholder="Company"
                onBlur={e => onFieldBlur(index, 'company', e)}
                style={{
                  outline: 'none',
                  border: 'none',
                  backgroundColor: 'transparent',
                  color: '#666',
                  fontWeight: 'normal',
                  minWidth: '120px',
                  display: 'inline-block'
                }}
              >
                {experience.company || ''}
              </span>
            )}
          </div>
        )}

        {/* Responsibilities */}
        {safeSettings.showResponsibilities !== false && (
          <div style={{
            fontSize: '11px',
            color: '#000',
            lineHeight: '1.4',
            marginLeft: '0px',
          }}>
            {(Array.isArray(experience.responsibilities) ? experience.responsibilities : [experience.responsibilities || '']).map((responsibility, respIndex) => (
              <div key={respIndex} style={{
                display: 'flex',
                alignItems: 'flex-start',
                marginBottom: '4px',
                gap: '8px',
              }}>
                <span style={{
                  color: '#000',
                  fontSize: '12px',
                  lineHeight: '1.4',
                  marginTop: '2px',
                  flexShrink: 0,
                }}>•</span>
                <span
                  contentEditable
                  suppressContentEditableWarning
                  data-placeholder="Add responsibility..."
                  onBlur={e => {
                    const newValue = e.target.textContent?.trim() || '';
                    onFieldBlur(index, 'responsibilities', e, respIndex, newValue);
                  }}
                  style={{
                    cursor: 'text',
                    outline: 'none',
                    border: 'none',
                    backgroundColor: 'transparent',
                    flex: 1,
                  }}
                >
                  {responsibility}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Achievements */}
        {safeSettings.showAchievements !== false && (
          <div style={{
            fontSize: '11px',
            color: '#000',
            lineHeight: '1.4',
            marginLeft: '0px',
          }}>
            {(Array.isArray(experience.achievements) ? experience.achievements : [experience.achievements || '']).map((achievement, achIndex) => (
              <div key={achIndex} style={{
                display: 'flex',
                alignItems: 'flex-start',
                marginBottom: '4px',
                gap: '8px',
              }}>
                <span style={{
                  color: '#000',
                  fontSize: '12px',
                  lineHeight: '1.4',
                  marginTop: '2px',
                  flexShrink: 0,
                }}>★</span>
                <span
                  contentEditable
                  suppressContentEditableWarning
                  data-placeholder="Add achievement..."
                  onBlur={e => {
                    const newValue = e.target.textContent?.trim() || '';
                    onFieldBlur(index, 'achievements', e, achIndex, newValue);
                  }}
                  style={{
                    cursor: 'text',
                    outline: 'none',
                    border: 'none',
                    backgroundColor: 'transparent',
                    flex: 1,
                  }}
                >
                  {achievement}
                </span>
              </div>
            ))}
          </div>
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
  }

  // Default rendering for temp1, temp2, etc.
  // ...existing code below...
  const getItemStyle = () => {
    let baseStyle = { ...config.style };
    if (sectionStyle?.fontSize) baseStyle.fontSize = sectionStyle.fontSize;
    if (sectionStyle?.fontFamily) baseStyle.fontFamily = sectionStyle.fontFamily;
    if (sectionStyle?.color) baseStyle.color = sectionStyle.color;
    if (isActive && config.activeStyle) {
      baseStyle = { ...baseStyle, ...config.activeStyle };
    }
    // Template-specific overrides
    if (templateId === 'temp2') {
      // Remove boxed/card styling for temp2 (no shadow, no border)
      baseStyle = {
        ...baseStyle,
        background: 'transparent',
        boxShadow: 'none',
        border: 'none',
        padding: baseStyle.padding || 0,
        borderRadius: baseStyle.borderRadius || 0,
      };
      // If active, keep subtle highlight but avoid box model changes
      if (isActive) {
        baseStyle.background = baseStyle.background || 'rgba(0,0,0,0.02)';
      }
    }
    return baseStyle;
  };

  const getFieldStyle = (fieldName) => {
    const fieldConfig = config.fields?.[fieldName];
    if (!fieldConfig) return {};
    let fieldStyle = { ...fieldConfig.style };
    if (sectionStyle?.fontSize) fieldStyle.fontSize = sectionStyle.fontSize;
    if (sectionStyle?.fontFamily) fieldStyle.fontFamily = sectionStyle.fontFamily;
    return fieldStyle;
  };

  const renderTimelineDot = () => {
    if (config.type !== 'timeline' || !config.timeline?.dot) return null;
    return (
      <div style={config.timeline.dot.style}></div>
    );
  };

  const renderField = (fieldName, content, placeholder, multiline = false) => {
    if (sectionSettings[`show${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)}`] === false) {
      return null;
    }
    if (fieldName === "position") {
      return (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            lineHeight: 1.2,
            ...getFieldStyle(fieldName),
          }}
        >
          <span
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
          </span>
          <span style={{ marginLeft: 16, flexShrink: 0 }}>
            {renderDates()}
          </span>
        </div>
      );
    }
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
          ...getFieldStyle(fieldName),
        }}
      >
        {content}
      </div>
    );
  };

  const renderDates = () => {
    const showDates = sectionSettings.showDates !== false;
    if (!showDates) return null;
    return (
      <div style={{
        textAlign: 'right',
      }}>
        <DateRangeDisplay
          startDate={experience.startDate}
          endDate={experience.endDate}
          onStartDateChange={(value) => onDateChange(index, 'startDate', value)}
          onEndDateChange={(value) => onDateChange(index, 'endDate', value)}
          onPresentChange={(isPresent) => onPresentChange(index, isPresent)}
          isPresent={experience.isPresent || experience.endDate === 'Present'}
          fontSize={sectionStyle.fontSize}
          style={getFieldStyle('dates')}
        />
      </div>
    );
  };

  const renderLocationAndDates = () => {
    const showLocation = sectionSettings.showLocation !== false;
    const showDates = sectionSettings.showDates !== false;
    if (!showLocation && !showDates) return null;
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        width: '100%',
      }}>
        <div style={{ flex: 1, minWidth: 80 }}>
          {showLocation && (
            <div
              contentEditable
              suppressContentEditableWarning
              onBlur={e => onFieldBlur(index, 'location', e)}
              onInput={e => {
                if (!e.currentTarget.textContent.trim()) {
                  e.currentTarget.innerHTML = '';
                }
              }}
              data-placeholder="Click to edit location..."
              style={{
                outline: 'none',
                minWidth: 80,
                color: sectionStyle?.secondaryColor,
                ...getFieldStyle('location'),
              }}
            >
              {experience.location}
            </div>
          )}
        </div>
        <div style={{ flexShrink: 0, marginLeft: 16 }}>
          {showDates && (
            <DateRangeDisplay
              startDate={experience.startDate}
              endDate={experience.endDate}
              onStartDateChange={(value) => onDateChange(index, 'startDate', value)}
              onEndDateChange={(value) => onDateChange(index, 'endDate', value)}
              onPresentChange={(isPresent) => onPresentChange(index, isPresent)}
              isPresent={experience.isPresent || experience.endDate === 'Present'}
              fontSize={sectionStyle.fontSize}
              style={getFieldStyle('dates')}
            />
          )}
        </div>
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
      data-experience-item={config.type}
    >
      {renderTimelineDot()}
      {renderField('position', experience.position, 'Click to edit position...')}
      {renderField('company', experience.company, 'Click to edit company...')}
      {renderField('location', experience.location, 'Click to edit location...')}
      {renderField('responsibilities', experience.responsibilities, 'Click to edit responsibilities...', true)}
      {renderField('achievements', experience.achievements, 'Click to edit achievements...', true)}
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

export default ExperienceItem;