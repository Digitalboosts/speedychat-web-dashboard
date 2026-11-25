import React from 'react';
import { logger } from 'src/utils/logger.js';

const SocialWorkItem = ({ 
  work, 
  index, 
  templateId = 'temp1',
  isActive = false,
  onClick,
  onFocus,
  onBlur,
  onChange,
  onKeyDown,
  style = {}
}) => {
  // Get configuration for the current template with error handling
  const getTemplateConfig = () => {
    try {
      const templateConfigs = require('../configs/templateConfigs.js').default;
      return templateConfigs?.[templateId]?.socialWorks;
    } catch (error) {
      logger.warn('Could not load template configuration:', error);
      return null;
    }
  };

  const config = getTemplateConfig();

  // Fallback configuration if template configs fail to load
  const fallbackConfig = {
    layout: 'standard',
    item: {
      style: {
        padding: '8px',
        borderRadius: '4px',
        cursor: 'pointer',
      },
      activeStyle: {
        backgroundColor: '#f0f0f0',
      },
      fields: {
        work: {
          style: {
            fontSize: '15px',
            lineHeight: '1.6',
            color: '#333',
            outline: 'none',
          },
        },
      },
    },
  };

  // Use fallback if config is not available
  const safeConfig = config || fallbackConfig;

  // Helper function to get field styles
  const getFieldStyle = (fieldName) => {
    try {
      return safeConfig?.item?.fields?.[fieldName]?.style || {};
    } catch (error) {
      return {};
    }
  };

  // Helper function to render timeline dot for timeline layouts
  const renderTimelineDot = () => {
    if (safeConfig?.layout !== 'timeline' || !safeConfig?.timeline?.dot) {
      return null;
    }

    return (
      <div 
        style={safeConfig.timeline.dot.style}
      />
    );
  };

  // Combine base item styles with active state
  const itemStyles = {
    ...safeConfig?.item?.style,
    ...(isActive ? safeConfig?.item?.activeStyle : {}),
    ...style
  };

  const workStyles = {
    ...getFieldStyle('work'),
    resize: 'none',
    border: 'none',
    background: 'transparent',
    width: '100%',
    minHeight: '60px',
  };

  return (
    <div
      style={itemStyles}
      onClick={onClick}
      onFocus={onFocus}
      onBlur={onBlur}
    >
      {renderTimelineDot()}
      <textarea
        value={work || ''}
        onChange={(e) => onChange?.(e.target.value)}
        onKeyDown={onKeyDown}
        style={workStyles}
        placeholder="Describe your social work..."
        spellCheck="false"
      />
    </div>
  );
};

export default SocialWorkItem;