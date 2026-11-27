import React from 'react';
import useContentEditablePlaceholder from 'src/hooks/useContentEditablePlaceholder';

/**
 * SectionHeading - Reusable editable heading for resume sections
 * Props:
 * - value: initial heading value
 * - placeholder: placeholder text
 * - style: style object for heading
 * - onBlur: function to call on blur (receives new value)
 * - onClick: function to call on click (optional)
 * - ...rest: other props
 */
const SectionHeading = ({
  value = '',
  placeholder = 'Section Heading',
  style = {},
  onBlur,
  onClick,
  ...rest
}) => {
  const headingEditable = useContentEditablePlaceholder({
    placeholder,
    initialValue: value,
    singleLine: true,
  });

  return (
    <div
      {...headingEditable.editableProps}
      style={{
        whiteSpace: 'pre-wrap',
        paddingBottom: 4,
        fontWeight: 600,
        textTransform: 'uppercase',
        outline: 'none',
        letterSpacing: 0.5,
        ...style,
      }}
      onBlur={(e) => {
        headingEditable.editableProps.onBlur && headingEditable.editableProps.onBlur(e);
        if (onBlur) onBlur(e.target.textContent);
      }}
      onClick={onClick}
      {...rest}
    >
      {headingEditable.value}
    </div>
  );
};

export default SectionHeading;
