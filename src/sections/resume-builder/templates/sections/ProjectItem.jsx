import React, { useState, useRef, useEffect } from 'react';

// ProjectUrlField component for editable/clickable URL
function ProjectUrlField({ url, onSave, config, sectionStyle }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(url || '');
  const inputRef = useRef(null);

  useEffect(() => { setValue(url || ''); }, [url]);
  useEffect(() => { if (editing && inputRef.current) inputRef.current.focus(); }, [editing]);

  const handleSave = () => {
    setEditing(false);
    if (value !== url) onSave(value.trim());
  };

  const getDisplayText = () => {
    if (!url) return 'Add project link';
    try {
      const u = new URL(url);
      return u.hostname.replace('www.', '');
    } catch {
      return url.length > 30 ? url.slice(0, 30) + '…' : url;
    }
  };

  // Get field-specific styles from config and sectionStyle
  const getFieldStyle = (fieldName) => {
    const fieldConfig = config.fields?.[fieldName];
    if (!fieldConfig) return {};

    let fieldStyle = { ...fieldConfig.style };

    // Always override with sectionStyle properties if present
    if (sectionStyle?.fontSize) {
      fieldStyle.fontSize = sectionStyle.fontSize;
    }
    if (sectionStyle?.fontFamily) {
      fieldStyle.fontFamily = sectionStyle.fontFamily;
    }
    if (sectionStyle?.color) {
      fieldStyle.color = sectionStyle.color;
    }

    return fieldStyle;
  };

  return (
    <div style={{ marginBottom: 2 }}>
      <span style={{ 
        color: sectionStyle?.primaryColor || '#23395d', 
        fontWeight: 500, 
        marginRight: 6 
      }}>URL:</span>
      {editing ? (
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={e => setValue(e.target.value)}
          onBlur={handleSave}
          onKeyDown={e => {
            if (e.key === 'Enter') handleSave();
            else if (e.key === 'Escape') { setEditing(false); setValue(url || ''); }
          }}
          style={{
            minWidth: 180,
            fontSize: 14,
            padding: '2px 8px',
            border: '1px solid #b5c9e3',
            borderRadius: 5,
            outline: 'none',
            ...getFieldStyle(),
          }}
        />
      ) : (
        <span
          style={{
            color: url ? (sectionStyle?.primaryColor || '#0077cc') : (sectionStyle?.color || '#888'),
            textDecoration: url ? 'underline' : 'none',
            cursor: 'pointer',
            fontSize: 15,
            display: 'inline-block',
            minWidth: 80,
            ...getFieldStyle(),
          }}
          title={url || 'Click to add/edit link'}
          onClick={e => { e.stopPropagation(); setEditing(true); }}
          onMouseDown={e => e.stopPropagation()}
          onDoubleClick={e => { if (url) window.open(url, '_blank', 'noopener'); }}
          data-placeholder="Add project link"
        >
          {getDisplayText()}
        </span>
      )}
    </div>
  );
}

const ProjectItem = ({
  project,
  index,
  activeIndex,
  config,
  sectionStyle,
  sectionSettings,
  onEntryClick,
  onFieldBlur,
  onTechnologiesBlur,
  onUrlSave,
  entryRefs,
  templateId,
}) => {
  const isActive = activeIndex === index;

  // Get combined item styles (base, active, sectionStyle overrides)
  const getItemStyle = () => {
    let style = { ...config?.item?.style };
    if (isActive && config?.item?.activeStyle) style = { ...style, ...config.item.activeStyle };
    if (sectionStyle?.fontSize) style.fontSize = sectionStyle.fontSize;
    if (sectionStyle?.fontFamily) style.fontFamily = sectionStyle.fontFamily;
    if (sectionStyle?.color) style.color = sectionStyle.color;
    // Fallback defaults
    return {
      cursor: 'pointer',
      background: isActive ? (sectionStyle?.activeBackground || '#f8fafc') : (sectionStyle?.backgroundColor || '#fff'),
      border: `1px solid ${sectionStyle?.borderColor || '#e0e7ef'}`,
      borderRadius: '8px',
      boxShadow: isActive ? '0 2px 8px rgba(0,0,0,0.04)' : 'none',
      transition: 'box-shadow 0.2s',
      ...style,
    };
  };

  // Get field-specific styles from config and sectionStyle
  // Get field-specific styles from config and sectionStyle
  const getFieldStyle = (fieldName) => {
    const fieldConfig = config.fields?.[fieldName];
    if (!fieldConfig) return {};

    let fieldStyle = { ...fieldConfig.style };

    // Always override with sectionStyle properties if present
    if (sectionStyle?.fontSize) {
      fieldStyle.fontSize = sectionStyle.fontSize;
    }
    if (sectionStyle?.fontFamily) {
      fieldStyle.fontFamily = sectionStyle.fontFamily;
    }
    if (sectionStyle?.color) {
      fieldStyle.color = sectionStyle.color;
    }

    return fieldStyle;
  };

  // Render timeline dot for timeline layouts
  const renderTimelineDot = () => {
    if (config?.item?.dot?.show) {
      return <div style={config.item.dot.style}></div>;
    }
    return null;
  };

  // Unified field rendering with placeholder support
  const renderField = (fieldName, content, placeholder, multiline = false, showLabel = false, label = '') => {
    if (sectionSettings[`show${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)}`] === false) return null;
    return (
      <div style={{ marginBottom: 6 }}>
        {/* {showLabel && (
          <span style={{ 
            color: sectionStyle?.primaryColor || '#23395d', 
            fontWeight: 500, 
            marginRight: 6 
          }}>
            {label}:
          </span>
        )} */}
        <span
          contentEditable
          suppressContentEditableWarning
          onBlur={e => onFieldBlur(index, fieldName, e)}
          data-placeholder={placeholder}
          style={{
            cursor: 'text',
            outline: 'none',
            minHeight: multiline ? 20 : '1em',
            ...getFieldStyle(fieldName),
          }}
        >
          {content}
        </span>
      </div>
    );
  };

  if (config?.templateId === 'europass' || templateId === 'europass') {
    return (
      <div
        ref={el => entryRefs.current[index] = el}
        onClick={e => onEntryClick(index, e)}
        style={{
          marginBottom: 18,
          padding: '0 0 8px 0',
          borderBottom: `1px solid ${sectionStyle?.borderColor || '#e0e7ef'}`,
          background: isActive ? (sectionStyle?.activeBackground || 'rgba(41,87,164,0.04)') : 'transparent',
        }}
      >
        {/* Title */}
        <div
          contentEditable
          suppressContentEditableWarning
          onBlur={e => onFieldBlur(index, 'title', e)}
          data-placeholder="Project Title"
          style={{
            color: sectionStyle?.primaryColor || '#2957a4',
            fontWeight: 600,
            fontSize: 18,
            marginBottom: 2,
            outline: 'none',
            border: 'none',
            background: 'none',
            padding: 0,
            textAlign: 'left',
            minHeight: 20,
          }}
        >
          {project?.title || ''}
        </div>

        {/* Description */}
        <div
          contentEditable
          suppressContentEditableWarning
          onBlur={e => onFieldBlur(index, 'description', e)}
          data-placeholder="Project description..."
          style={{
            color: sectionStyle?.color || '#444',
            fontSize: 15,
            marginBottom: 2,
            outline: 'none',
            border: 'none',
            background: 'none',
            padding: 0,
            textAlign: 'left',
            minHeight: 20,
          }}
        >
          {project?.description || ''}
        </div>

        {/* Technologies */}
        {sectionSettings.showTechnologies !== false && (
          <div style={{ marginBottom: 2 }}>
            <span style={{ color: sectionStyle?.primaryColor || '#2957a4', fontSize: 14 }}>
              <strong>Technologies:</strong>{' '}
              {project?.technologiesUsed?.length > 0 ? (
                project.technologiesUsed.map((tech, i) => (
                  <span
                    key={i}
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={e => onTechnologiesBlur(index, e)}
                    style={{
                      color: sectionStyle?.primaryColor || '#2957a4',
                      // textDecoration: 'underline',
                      cursor: 'pointer',
                      outline: 'none',
                      border: 'none',
                      background: 'none',
                      padding: 0,
                      marginRight: 2,
                    }}
                    data-placeholder="Add technology"
                  >
                    {tech}
                    {i < project.technologiesUsed.length - 1 ? ', ' : ''}
                  </span>
                ))
              ) : (
                <span
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={e => onTechnologiesBlur(index, e)}
                  style={{
                    color: sectionStyle?.primaryColor || '#2957a4',
                    textDecoration: 'underline',
                    cursor: 'pointer',
                    outline: 'none',
                    border: 'none',
                    background: 'none',
                    padding: 0,
                  }}
                  data-placeholder="Add technology"
                />
              )}
            </span>
          </div>
        )}

        {/* URL */}
        {sectionSettings.showUrl !== false && (
          <ProjectUrlField
            url={project?.url || ''}
            onSave={newUrl => onUrlSave(index, newUrl)}
            config={config}
            sectionStyle={sectionStyle}
          />
        )}

        <style>{`
        [data-placeholder]:empty:before { 
          content: attr(data-placeholder); 
          color: ${sectionStyle?.color || '#888'}; 
          pointer-events: none; 
        }
      `}</style>
      </div>
    );
  }

  return (
    <div
      ref={el => entryRefs.current[index] = el}
      onClick={e => onEntryClick(index, e)}
    // style={{ position: 'relative', ...getItemStyle() }}
    >
      {renderTimelineDot()}

      {renderField('title', project?.title || '', 'Click to edit title...', false, true, 'Title')}
      {renderField('description', project?.description || '', 'Click to edit description...', true, true, 'Description')}

      {sectionSettings.showTechnologies !== false && (
        <div style={{ marginBottom: 6 }}>
          <span
            contentEditable
            suppressContentEditableWarning
            onBlur={e => onTechnologiesBlur(index, e)}
            data-placeholder="Click to edit technologies..."
            style={{
              cursor: 'text',
              outline: 'none',
              minHeight: '1em',
              display: 'inline',
              verticalAlign: 'top',
              ...getFieldStyle('technologies'),
            }}
          >
            {project?.technologiesUsed?.length > 0 ? project.technologiesUsed.join(', ') : ''}
          </span>
        </div>
      )}

      {sectionSettings.showUrl !== false && (
        <ProjectUrlField
          url={project?.url || ''}
          onSave={newUrl => onUrlSave(index, newUrl)}
          config={config}
          sectionStyle={sectionStyle}
        />
      )}

      {/* CSS for placeholders */}
      <style>{`
        [data-placeholder]:empty:before { 
          content: attr(data-placeholder); 
          color: ${sectionStyle?.color || '#888'}; 
          pointer-events: none; 
        }
      `}</style>
    </div>
  );
};

export default ProjectItem;