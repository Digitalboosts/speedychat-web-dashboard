import React from 'react';
import DateRangeDisplay from 'src/components/DatePicker/DateRangeDisplay';
import { getTemplateConfig } from '../configs/templateConfigs';

const CertificationItem = ({
  certification,
  index,
  templateId,
  isActive,
  onEntryClick,
  onFieldBlur,
  onFieldInput,
  onDateChange,
  onPresentChange,
  sectionSettings,
  sectionStyle
}) => {
  const config = getTemplateConfig(templateId, 'certifications');

  // Get field styles from template config
  // const getFieldStyle = (fieldName) => {
  //   return config?.item?.fields?.[fieldName]?.style || {};
  // };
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
    if (config?.layout !== 'timeline' || !config?.timeline?.dot) return null;

    return (
      <div style={config.timeline.dot.style} />
    );
  };

  // Render individual field with proper styling
  const renderField = (fieldType, content, placeholder, isEditable = true) => {
    if (sectionSettings?.[`show${fieldType.charAt(0).toUpperCase() + fieldType.slice(1)}`] === false) {
      return null;
    }

    const fieldStyle = getFieldStyle(fieldType);

    // Special case: name + date side by side
    if (fieldType === 'name') {
      return (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            // lineHeight: '1.2',
            margin: 0,
            ...fieldStyle
          }}
        >
          <h3
            contentEditable={true}
            suppressContentEditableWarning={true}
            onBlur={(e) => onFieldBlur(index, fieldType, e)}
            onInput={(e) => onFieldInput(index, fieldType, e)}
            data-placeholder={placeholder}
            style={{
              cursor: 'text',
              outline: 'none',
              // minHeight: '1em',
              flex: 1,
            }}
          >
            {certification[fieldType] || ''}
          </h3>
          {sectionSettings?.showDate !== false && (
            <span style={{ marginLeft: 16, flexShrink: 0, ...getFieldStyle('date') }}>
              <DateRangeDisplay
                startDate={certification.startDate}
                endDate={certification.endDate}
                onStartDateChange={(value) => onDateChange(index, 'startDate', value)}
                onEndDateChange={(value) => onDateChange(index, 'endDate', value)}
                onPresentChange={(isPresent) => onPresentChange(index, isPresent)}
                isPresent={certification.isPresent}
                fontSize="inherit"
              />
            </span>
          )}
        </div>
      );
    }

    // Default for other fields
    const elementType = fieldType === 'authority' ? 'h4' : 'p';

    return React.createElement(elementType, {
      contentEditable: true,
      suppressContentEditableWarning: true,
      onBlur: (e) => onFieldBlur(index, fieldType, e),
      onInput: (e) => onFieldInput(index, fieldType, e),
      'data-placeholder': placeholder,
      style: {
        cursor: 'text',
        outline: 'none',
        minHeight: '1em',
        lineHeight: '1.2',
        margin: 0,
        ...fieldStyle
      },
      children: certification[fieldType] || ''
    });
  };

  return (
    <div
      onClick={(e) => onEntryClick(index, e)}
    // style={getItemStyle()}
    >
      {renderTimelineDot()}

      {/* Certification Name */}
      {renderField('name', certification.name, 'Click to edit certification name...')}

      {/* Authority/Issuer */}
      {renderField('authority', certification.authority, 'Click to edit issuing authority...')}

      {/* Description */}
      {renderField('description', certification.description, 'Click to edit description...')}
    </div>
  );
};

export default CertificationItem;