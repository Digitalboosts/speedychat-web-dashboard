import React from 'react';
import DateRangeDisplay from 'src/components/DatePicker/DateRangeDisplay';

const EducationItem = ({
  education,
  index,
  activeIndex,
  sectionStyle,
  config,
  sectionSettings,
  onEntryClick,
  onFieldBlur,
  onFieldInput,
  onDegreeBlur,
  onDateChange,
  onPresentChange,
  entryRefs,
  templateId,
}) => {
  const isActive = activeIndex === index;

  // Get field-specific styles from config
  const getFieldStyle = (fieldName) => {
    const fieldConfig = config.fields?.[fieldName];
    if (!fieldConfig) return {};
    let fieldStyle = { ...fieldConfig.style };
    // Optionally override with sectionStyle.fontSize, etc.
    if (sectionStyle?.fontSize) {
      fieldStyle.fontSize = sectionStyle.fontSize;
    }
    return fieldStyle;
  };

  // Render timeline dot for timeline layouts
  const renderTimelineDot = () => {
    if (config?.item?.dot?.show) {
      return (
        <div style={config.item.dot.style}></div>
      );
    }
    return null;
  };

  // Get combined item styles
  const getItemStyle = () => {
    const baseStyle = config?.item?.style || {};
    const activeStyle = isActive ? (config?.item?.activeStyle || {}) : {};
    return { ...baseStyle, ...activeStyle };
  };

  if (templateId === 'europass') {
    return (
      <div
        ref={el => entryRefs.current[index] = el}
        onClick={(e) => onEntryClick(index, e)}
        style={{
          cursor: 'pointer',
          position: 'relative',
          marginBottom: '25px',
          padding: '10px',
          borderRadius: '4px',
          backgroundColor: isActive ? 'rgba(0, 61, 122, 0.05)' : 'transparent',
        }}
        data-education-item="europass"
      >
        {/* Date Range and Location */}
        {(sectionSettings.showGraduationDate !== false || sectionSettings.showLocation !== false) && (
          <div style={{
            fontSize: '13px',
            color: '#666',
            marginBottom: '8px',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            flexWrap: 'wrap',
          }}>
            {sectionSettings.showGraduationDate !== false && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div
                  contentEditable
                  suppressContentEditableWarning
                  data-placeholder="Start Date"
                  onBlur={e => onFieldBlur(index, 'startDate', e)}
                  style={{ outline: 'none', border: 'none', backgroundColor: 'transparent', minWidth: 60 }}
                  dangerouslySetInnerHTML={{ __html: education.startDate || '' }}
                />
                <span>–</span>
                <div
                  contentEditable
                  suppressContentEditableWarning
                  data-placeholder="End Date"
                  onBlur={e => onFieldBlur(index, 'endDate', e)}
                  style={{ outline: 'none', border: 'none', backgroundColor: 'transparent', minWidth: 60 }}
                  dangerouslySetInnerHTML={{ __html: education.endDate || '' }}
                />
              </div>
            )}
            {sectionSettings.showLocation !== false && (
              <>
                {sectionSettings.showGraduationDate !== false && <span>|</span>}
                <div
                  contentEditable
                  suppressContentEditableWarning
                  data-placeholder="Location"
                  onBlur={e => onFieldBlur(index, 'location', e)}
                  style={{ outline: 'none', border: 'none', backgroundColor: 'transparent', minWidth: 60 }}
                  dangerouslySetInnerHTML={{ __html: education.location || '' }}
                />
              </>
            )}
          </div>
        )}

        {/* Degree and Institution */}
        {(sectionSettings.showDegree !== false || sectionSettings.showInstitution !== false) && (
          <div style={{
            fontSize: '14px',
            fontWeight: 'bold',
            color: '#000',
            marginBottom: '10px',
          }}>
            {sectionSettings.showDegree !== false && (
              <div
                contentEditable
                suppressContentEditableWarning
                data-placeholder="Degree and Major (e.g., Bachelor in Computer Science)"
                onBlur={e => onDegreeBlur(index, e)}
                style={{ 
                  outline: 'none', 
                  border: 'none', 
                  backgroundColor: 'transparent',
                  textTransform: 'uppercase',
                  marginBottom: sectionSettings.showInstitution !== false ? '5px' : '0',
                }}
                dangerouslySetInnerHTML={{
                  __html: education.degree
                    ? education.major
                      ? `${education.degree} in ${education.major}`
                      : education.degree
                    : education.major || ''
                }}
              />
            )}
            {sectionSettings.showInstitution !== false && (
              <div
                contentEditable
                suppressContentEditableWarning
                data-placeholder="Institution Name"
                onBlur={e => onFieldBlur(index, 'institution', e)}
                style={{
                  outline: 'none',
                  border: 'none',
                  backgroundColor: 'transparent',
                  color: '#666',
                  fontWeight: 'normal',
                  textTransform: 'none',
                  minWidth: 60,
                }}
                dangerouslySetInnerHTML={{ __html: education.institution || '' }}
              />
            )}
          </div>
        )}

        {/* Additional Details */}
        {sectionSettings.showAdditionalDetails !== false && (
          <div style={{
            fontSize: '12px',
            color: '#000',
            lineHeight: '1.4',
            marginTop: '8px',
          }}>
            <div
              contentEditable
              suppressContentEditableWarning
              data-placeholder="Add additional details (GPA, honors, relevant coursework, etc.)"
              onBlur={e => onFieldBlur(index, 'additionalDetails', e)}
              style={{
                cursor: 'text',
                outline: 'none',
                border: 'none',
                backgroundColor: 'transparent',
                minHeight: '1em',
                width: '100%',
              }}
              dangerouslySetInnerHTML={{ __html: education.additionalDetails || '' }}
            />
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

  // Render individual field with proper styling
  const renderField = (fieldName, content, isEditable = true, extraProps = {}) => {
    const fieldStyle = getFieldStyle(fieldName);

    if (isEditable) {
      return (
        <div
          contentEditable={true}
          suppressContentEditableWarning
          onBlur={extraProps.onBlur}
          onInput={extraProps.onInput}
          data-placeholder={extraProps.placeholder}
          style={{
            cursor: 'text',
            outline: 'none',
            minHeight: '1em',
            lineHeight: '1.2',
            margin: '2px 0',
            ...fieldStyle,
          }}
        >
          {content}
        </div>
      );
    } else {
      return (
        <div style={{ margin: '2px 0', lineHeight: '1.2', ...fieldStyle }}>
          {content}
        </div>
      );
    }
  };

  return (
    <div
      ref={el => entryRefs.current[index] = el}
      onClick={(e) => onEntryClick(index, e)}
      style={{
        cursor: 'pointer',
        position: 'relative',
        ...getItemStyle(),
      }}
    >
      {renderTimelineDot()}

      {sectionSettings.showDegree !== false && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            lineHeight: 1.2,
            margin: '2px 0',
            ...getFieldStyle('degree'),
          }}
        >
          <span
            contentEditable={true}
            suppressContentEditableWarning
            onBlur={(e) => onDegreeBlur(index, e)}
            onInput={(e) => onFieldInput(index, 'degree', e)}
            data-placeholder="Click to edit degree..."
            style={{
              cursor: 'text',
              outline: 'none',
              minHeight: '1em',
              flex: 1,
            }}
          >
            {education?.degree
              ? education?.major
                ? `${education?.degree} in ${education.major}`
                : education?.degree
              : ''}
          </span>
          {sectionSettings.showGraduationDate !== false && (
            <span style={{ marginLeft: 16, flexShrink: 0, ...getFieldStyle('dates') }}>
              <DateRangeDisplay
                startDate={education.startDate}
                endDate={education.endDate}
                onStartDateChange={(value) => onDateChange(index, 'startDate', value)}
                onEndDateChange={(value) => onDateChange(index, 'endDate', value)}
                onPresentChange={(isPresent) => onPresentChange(index, isPresent)}
                isPresent={education.isPresent}
                fontSize="inherit"
              />
            </span>
          )}
        </div>
      )}

      {sectionSettings.showInstitution !== false && (
        renderField(
          'institution',
          education?.institution || '',
          true,
          {
            onBlur: (e) => onFieldBlur(index, 'institution', e),
            onInput: (e) => onFieldInput(index, 'institution', e),
            placeholder: 'Click to edit institution...',
          }
        )
      )}

      {sectionSettings.showLocation !== false && (
        renderField(
          'location',
          education?.location || '',
          true,
          {
            onBlur: (e) => onFieldBlur(index, 'location', e),
            onInput: (e) => onFieldInput(index, 'location', e),
            placeholder: 'Click to edit location...',
          }
        )
      )}

      {sectionSettings.showAdditionalDetails !== false && (
        renderField(
          'additionalDetails',
          education?.additionalDetails || '',
          true,
          {
            onBlur: (e) => onFieldBlur(index, 'additionalDetails', e),
            onInput: (e) => onFieldInput(index, 'additionalDetails', e),
            placeholder: 'Click to edit additional details...',
          }
        )
      )}
    </div>
  );
};

export default EducationItem;