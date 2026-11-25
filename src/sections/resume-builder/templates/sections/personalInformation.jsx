import React, { useState, useRef, useImperativeHandle, forwardRef, useEffect } from 'react';
import { useResumeData } from '../../context/ResumeContext';
import SectionHeading from 'src/components/SectionHeading';
import { Box, IconButton } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import LanguageIcon from '@mui/icons-material/Language';
import { getTemplateConfig } from '../configs/templateConfigs';
import { logger } from 'src/utils/logger';

const PersonalInformation = forwardRef((props, ref) => {
  const {
    personalInformation,
    sectionStyle,
    sectionNames = {},
    heading = 'Personal Information',
    originalData,
    templateId,
    sectionSettings: sectionSettingsProp
  } = props;
  const { updatePersonalInformation, updateField, resumeData, setSelectedSection, setResumeData, selectedSection } = useResumeData();

  const sectionSettings = sectionSettingsProp || resumeData?.personalInformationSectionSettings || {
    showFirstName: true,
    showLastName: true,
    showPosition: true,
    showEmail: true,
    showPhone: true,
    showAddress: true,
    showLinkedin: true,
    showGitHub: true,
    showPortfolio: true,
  };

  const [activeIndex, setActiveIndex] = useState(-1); // -1 means heading selected, 0-7 for individual fields
  const [editingField, setEditingField] = useState(null); // Track which field is being edited
  const [expandedSocial, setExpandedSocial] = useState({}); // Track which social fields are expanded
  const [removed, setRemoved] = useState(false);
  const [isLocalUpdate, setIsLocalUpdate] = useState(false);
  const headingRef = useRef(null);
  const entryRefs = useRef([]);

  const config = getTemplateConfig(templateId, 'personalInformation');
  logger.log("sectionStyle:", sectionStyle)
  // Clear activeIndex when section is deselected
  useEffect(() => {
    if (selectedSection !== 'personalInformation') {
      setActiveIndex(-1);
      setEditingField(null); // Also clear editing state when section is deselected
    }
  }, [selectedSection]);

  // Add global click handler to clear editing state and close expanded social links when clicking outside
  useEffect(() => {
    const handleGlobalClick = (e) => {
      // Check if the click is outside the PersonalInformation section
      if (!e.target.closest('[data-section="personalInformation"]')) {
        // Clear editing field if any field is being edited
        if (editingField) {
          setEditingField(null);
        }
        // Close any expanded social links
        const hasExpandedSocial = Object.values(expandedSocial).some(Boolean);
        if (hasExpandedSocial) {
          setExpandedSocial({});
        }
      }
    };

    document.addEventListener('click', handleGlobalClick);
    return () => document.removeEventListener('click', handleGlobalClick);
  }, [editingField, expandedSocial]);

  // Use dynamic heading from sectionNames, fallback to provided heading or default
  const sectionHeading = sectionNames.personalInformation || heading;

  const persist = (updatedPersonalInfo) => {
    setIsLocalUpdate(true);
    updatePersonalInformation(updatedPersonalInfo);
  };

  const handleSectionHeadingBlur = (e) => {
    const newHeading = e.target.textContent || e.target.innerHTML;
    const currentSectionNames = resumeData?.sectionName || {};
    const updatedSectionNames = {
      ...currentSectionNames,
      personalInformation: newHeading,
    };
    updateField('sectionName', updatedSectionNames);
  };

  const handleSectionHeadingClick = (e) => {
    e.stopPropagation();
    setActiveIndex(-1);
    setSelectedSection('personalInformation');
  };

  const handleFieldBlur = (field, e) => {
    const newValue = e.target.textContent || e.target.innerText || '';
    const updatedPersonalInfo = {
      ...personalInformation,
      [field]: newValue,
    };
    persist(updatedPersonalInfo);
    setEditingField(null); // Clear editing state when field loses focus
  };

  const handleFieldInput = (field, e) => {
    const newValue = e.target.textContent?.trim() || '';

    // Clear the element if it's empty to show placeholder immediately
    if (!newValue) {
      e.target.innerHTML = '';
    }
  };

  const handleFieldFocus = (field, e) => {
    setEditingField(field); // Set editing state when field gains focus
  };

  const handleFieldClick = (fieldIndex, e) => {
    e.stopPropagation();
    setActiveIndex(fieldIndex);
    setSelectedSection('personalInformation');
  };

  const handleSocialClick = (socialType, e) => {
    // Prevent toggling if clicking inside the input (editable span)
    if (
      e.target.getAttribute('contenteditable') === 'true' ||
      e.target.closest('[data-social-input]')
    ) {
      // Let the input handle focus/editing
      return;
    }
    e.stopPropagation();
    setExpandedSocial(prev => {
      // If already open, close it; otherwise, open only this one
      const isOpen = !!prev[socialType];
      return isOpen
        ? { [socialType]: false }
        : { [socialType]: true };
    });
    setSelectedSection('personalInformation');
  };

  const getSocialIcon = (type) => {
    switch (type) {
      case 'linkedin':
        return <LinkedInIcon sx={{ fontSize: 20, color: sectionStyle?.color || '#fff' }} />;
      case 'GitHub':
        return <GitHubIcon sx={{ fontSize: 20, color: sectionStyle?.color || '#fff' }} />;
      case 'Portfolio':
        return <LanguageIcon sx={{ fontSize: 20, color: sectionStyle?.color || '#fff' }} />;
      default:
        return null;
    }
  };

  const getSocialLabel = (type) => {
    switch (type) {
      case 'linkedin':
        return 'LinkedIn';
      case 'GitHub':
        return 'GitHub';
      case 'Portfolio':
        return 'Portfolio';
      default:
        return type;
    }
  };

  // Toolbar functions for SectionWrapper compatibility
  const addEntry = () => {
    // PersonalInformation doesn't support adding entries, but we need this for toolbar compatibility
    return;
  };

  const deleteEntry = () => {
    // If activeIndex is -1 (heading selected), delete entire section
    if (activeIndex === -1) {
      // Completely remove the personalInformation section from resumeData
      setResumeData((resumeData) => {
        const { personalInformation, ...restData } = resumeData;
        return restData;
      });
      setRemoved(true);
      return;
    }
    // PersonalInformation fields can't be individually deleted, only cleared
    return;
  };

  // Imperative API for SectionWrapper
  useImperativeHandle(ref, () => ({
    addEntry,
    deleteEntry,
    activeIndex,
    entriesCount: 1, // PersonalInfo is treated as one "entry"
    hasEntries: !removed,
    canMoveUp: false, // No move functionality for PersonalInfo
    canMoveDown: false, // No move functionality for PersonalInfo
    getToolbarAnchor: () => {
      if (activeIndex === -1) {
        return headingRef.current;
      } else if (activeIndex >= 0 && entryRefs.current[activeIndex]) {
        return entryRefs.current[activeIndex];
      }
      return null;
    },
    entryRefs: entryRefs.current,
    // Return the plain text of the personal information for AI operations
    getEntryText: (idx) => {
      if (typeof idx !== 'number' || idx < 0) return '';
      const fields = ['firstName', 'lastName', 'email', 'phone', 'address', 'linkedin', 'GitHub', 'Portfolio'];
      const field = fields[idx];
      return personalInformation?.[field] || '';
    },
    // Allow AI to update personal information fields
    improveWritingEntry: async (idx, data) => {
      if (typeof idx !== 'number' || idx < 0) return;
      if (!data || typeof data.text !== 'string') return;
      const fields = ['firstName', 'lastName', 'email', 'phone', 'address', 'linkedin', 'GitHub', 'Portfolio'];
      const field = fields[idx];
      if (field) {
        const updatedPersonalInfo = {
          ...personalInformation,
          [field]: data.text,
        };
        persist(updatedPersonalInfo);
      }
    },
  }), [activeIndex, removed, personalInformation]);

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  if (!personalInformation) return null;

  const { firstName, lastName, email, phone, address, linkedin, GitHub, Portfolio } =
    personalInformation;

  // Conditional rendering for layout: 'header' (temp2) or 'sidebar' (default)
  if (sectionStyle?.layout === 'header') {
    // Header layout: Big name, subtitle, social links as icon+text with input on click
    return (
      <section
        data-section="personalInformation"
        style={{
          ...sectionStyle,
          width: '100%',
          background: sectionStyle?.backgroundColor,
          color: sectionStyle?.color,
          padding: sectionStyle?.spacing ? `${sectionStyle.spacing / 2}px 0` : undefined,
          position: 'relative',
        }}
      >
        {(sectionSettings.showFirstName !== false || sectionSettings.showLastName !== false) && (
          <div
            ref={el => entryRefs.current[0] = el}
            style={{
              cursor: 'pointer',
              marginBottom: 4,
              display: 'flex',
              alignItems: 'baseline',
              gap: 8,
            }}
          >
            {sectionSettings.showFirstName !== false && (
              <span
                onClick={(e) => handleFieldClick(0, e)}
                contentEditable={true}
                suppressContentEditableWarning
                spellCheck={false}
                onFocus={(e) => handleFieldFocus('firstName', e)}
                onBlur={(e) => handleFieldBlur('firstName', e)}
                onInput={(e) => handleFieldInput('firstName', e)}
                data-placeholder="First Name"
                style={{
                  cursor: 'text',
                  outline: 'none',
                  minHeight: '1em',
                  color: editingField === 'firstName' ? '#000' : (sectionStyle?.nameColor || '#222'),
                  fontSize: sectionStyle?.nameFontSize || 32,
                  fontWeight: sectionStyle?.nameFontWeight || 700,
                  letterSpacing: 0.5,
                }}
              >
                {personalInformation?.firstName}
              </span>
            )}
            {sectionSettings.showLastName !== false && (
              <span
                onClick={(e) => handleFieldClick(1, e)}
                contentEditable={true}
                suppressContentEditableWarning
                spellCheck={false}
                onFocus={(e) => handleFieldFocus('lastName', e)}
                onBlur={(e) => handleFieldBlur('lastName', e)}
                onInput={(e) => handleFieldInput('lastName', e)}
                data-placeholder="Last Name"
                style={{
                  cursor: 'text',
                  outline: 'none',
                  minHeight: '1em',
                  color: editingField === 'lastName' ? '#000' : (sectionStyle?.nameColor || '#222'),
                  fontSize: sectionStyle?.nameFontSize || 32,
                  fontWeight: sectionStyle?.nameFontWeight || 700,
                  letterSpacing: 0.5,
                }}
              >
                {personalInformation?.lastName}
              </span>
            )}
          </div>
        )}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 16,
          marginBottom: 4,
          color: sectionStyle?.infoColor || '#444',
          fontSize: sectionStyle?.infoFontSize || 14,
          fontWeight: 400,
        }}>
          {sectionSettings.showPosition !== false && personalInformation?.position && (
            <span
              ref={el => entryRefs.current[8] = el}
              contentEditable={true}
              suppressContentEditableWarning
              spellCheck={false}
              onFocus={(e) => handleFieldFocus('position', e)}
              onBlur={(e) => handleFieldBlur('position', e)}
              onInput={(e) => handleFieldInput('position', e)}
              data-placeholder="Position"
              style={{
                cursor: 'text',
                outline: 'none',
                minHeight: '1em',
                color: editingField === 'position' ? '#000' : (sectionStyle?.nameColor || sectionStyle?.infoColor || '#444'), // <-- Use nameColor (primary)
                fontSize: sectionStyle?.infoFontSize || 14,
                fontWeight: 400,
              }}
            >
              {personalInformation?.position}
            </span>
          )}
          {/* ...existing email, phone, address fields... */}
        </div>

        {/* Subtitle: email, phone, address (smaller, single line if possible) */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 16,
          marginBottom: 4,
          color: sectionStyle?.infoColor || '#444',
          fontSize: sectionStyle?.infoFontSize || 14,
          fontWeight: 400,
        }}>
          {sectionSettings.showEmail !== false && personalInformation?.email && (
            <span
              ref={el => entryRefs.current[1] = el}
              contentEditable={true}
              suppressContentEditableWarning
              spellCheck={false}
              onFocus={(e) => handleFieldFocus('email', e)}
              onBlur={(e) => handleFieldBlur('email', e)}
              onInput={(e) => handleFieldInput('email', e)}
              data-placeholder="Email"
              style={{
                cursor: 'text',
                outline: 'none',
                minHeight: '1em',
                color: editingField === 'email' ? '#000' : (sectionStyle?.infoColor || '#444'),
                fontSize: sectionStyle?.infoFontSize || 14,
                fontWeight: 400,
              }}
            >
              {personalInformation?.email}
            </span>
          )}
          {sectionSettings.showPhone !== false && personalInformation?.phone && (
            <span
              ref={el => entryRefs.current[2] = el}
              contentEditable={true}
              suppressContentEditableWarning
              spellCheck={false}
              onFocus={(e) => handleFieldFocus('phone', e)}
              onBlur={(e) => handleFieldBlur('phone', e)}
              onInput={(e) => handleFieldInput('phone', e)}
              data-placeholder="Phone"
              style={{
                cursor: 'text',
                outline: 'none',
                minHeight: '1em',
                color: editingField === 'phone' ? '#000' : (sectionStyle?.infoColor || '#444'),
                fontSize: sectionStyle?.infoFontSize || 14,
                fontWeight: 400,
              }}
            >
              {personalInformation?.phone}
            </span>
          )}
          {sectionSettings.showAddress !== false && personalInformation?.address && (
            <span
              ref={el => entryRefs.current[3] = el}
              contentEditable={true}
              suppressContentEditableWarning
              spellCheck={false}
              onFocus={(e) => handleFieldFocus('address', e)}
              onBlur={(e) => handleFieldBlur('address', e)}
              onInput={(e) => handleFieldInput('address', e)}
              data-placeholder="Address"
              style={{
                cursor: 'text',
                outline: 'none',
                minHeight: '1em',
                color: editingField === 'address' ? '#000' : (sectionStyle?.infoColor || '#444'),
                fontSize: sectionStyle?.infoFontSize || 14,
                fontWeight: 400,
              }}
            >
              {personalInformation?.address}
            </span>
          )}
        </div>

        {/* Social links: icon+text, click to edit/add link */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 18,
          color: sectionStyle?.infoColor || '#444',
          fontSize: sectionStyle?.infoFontSize || 14,
          fontWeight: 400,
          marginTop: 4,
        }}>
          {sectionSettings.showLinkedin !== false && (
            <div
              ref={el => entryRefs.current[4] = el}
              style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', minWidth: 80 }}
              onClick={(e) => handleSocialClick('linkedin', e)}
            >
              {/* {getSocialIcon('linkedin')} */}
              <span style={{ color: sectionStyle?.infoColor || '#444', fontWeight: 500 }}>{getSocialLabel('linkedin')}</span>
              {expandedSocial.linkedin && (
                <span
                  data-social-input
                  contentEditable={true}
                  suppressContentEditableWarning
                  spellCheck={false}
                  onFocus={(e) => handleFieldFocus('linkedin', e)}
                  onBlur={(e) => handleFieldBlur('linkedin', e)}
                  onInput={(e) => handleFieldInput('linkedin', e)}
                  data-placeholder="Enter LinkedIn URL..."
                  style={{
                    cursor: 'text',
                    outline: 'none',
                    minHeight: '1em',
                    display: 'block',
                    padding: '4px 8px',
                    backgroundColor: 'rgba(0,0,0,0.04)',
                    borderRadius: '4px',
                    color: editingField === 'linkedin' ? '#000' : (sectionStyle?.infoColor || '#444'),
                    fontSize: '13px',
                    marginLeft: 8,
                  }}
                >
                  {personalInformation?.linkedin}
                </span>
              )}
            </div>
          )}
          {sectionSettings.showGitHub !== false && (
            <div
              ref={el => entryRefs.current[5] = el}
              style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', minWidth: 80 }}
              onClick={(e) => handleSocialClick('GitHub', e)}
            >
              {/* {getSocialIcon('GitHub')} */}
              <span style={{ color: sectionStyle?.infoColor || '#444', fontWeight: 500 }}>{getSocialLabel('GitHub')}</span>
              {expandedSocial.GitHub && (
                <span
                  data-social-input
                  contentEditable={true}
                  suppressContentEditableWarning
                  spellCheck={false}
                  onFocus={(e) => handleFieldFocus('GitHub', e)}
                  onBlur={(e) => handleFieldBlur('GitHub', e)}
                  onInput={(e) => handleFieldInput('GitHub', e)}
                  data-placeholder="Enter GitHub URL..."
                  style={{
                    cursor: 'text',
                    outline: 'none',
                    minHeight: '1em',
                    display: 'block',
                    padding: '4px 8px',
                    backgroundColor: 'rgba(0,0,0,0.04)',
                    borderRadius: '4px',
                    color: editingField === 'GitHub' ? '#000' : (sectionStyle?.infoColor || '#444'),
                    fontSize: '13px',
                    marginLeft: 8,
                  }}
                >
                  {personalInformation?.GitHub}
                </span>
              )}
            </div>
          )}
          {sectionSettings.showPortfolio !== false && (
            <div
              ref={el => entryRefs.current[6] = el}
              style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', minWidth: 80 }}
              onClick={(e) => handleSocialClick('Portfolio', e)}
            >
              {/* {getSocialIcon('Portfolio')} */}
              <span style={{ color: sectionStyle?.infoColor || '#444', fontWeight: 500 }}>{getSocialLabel('Portfolio')}</span>
              {expandedSocial.Portfolio && (
                <span
                  data-social-input
                  contentEditable={true}
                  suppressContentEditableWarning
                  spellCheck={false}
                  onFocus={(e) => handleFieldFocus('Portfolio', e)}
                  onBlur={(e) => handleFieldBlur('Portfolio', e)}
                  onInput={(e) => handleFieldInput('Portfolio', e)}
                  data-placeholder="Enter Portfolio URL..."
                  style={{
                    cursor: 'text',
                    outline: 'none',
                    minHeight: '1em',
                    display: 'block',
                    padding: '4px 8px',
                    backgroundColor: 'rgba(0,0,0,0.04)',
                    borderRadius: '4px',
                    color: editingField === 'Portfolio' ? '#000' : (sectionStyle?.infoColor || '#444'),
                    fontSize: '13px',
                    marginLeft: 8,
                  }}
                >
                  {personalInformation?.Portfolio}
                </span>
              )}
            </div>
          )}
        </div>
        <style>{`[data-placeholder]:empty:before { content: attr(data-placeholder); color: #888; pointer-events: none; }`}</style>
      </section>
    );
  }
  // Default: sidebar layout (original)
  return (
    <section
      data-section="personalInformation"
      style={{
        ...sectionStyle, // This will apply all passed styles!
        position: 'relative',
        width: '100%',
      }}
    >
      {/* {sectionStyle.headingVisible && <SectionHeading
        ref={headingRef}
        value={sectionHeading}
        placeholder="PERSONAL INFORMATION"
        style={{
          color: sectionStyle?.color || '#fff',
          fontSize: sectionStyle?.headingFontSize || 22,
        }}
        onClick={handleSectionHeadingClick}
        onBlur={handleSectionHeadingBlur}
      />} */}
      {/* Name */}
      {(sectionSettings.showFirstName !== false || sectionSettings.showLastName !== false) && (
        <div
          ref={el => entryRefs.current[0] = el}
          onClick={(e) => handleFieldClick(0, e)}
          style={{
            cursor: 'pointer',
            backgroundColor: 'transparent', // Always transparent
            padding: '2px',
            borderRadius: '4px',
            margin: '1px 0',
          }}
        >
          <h3 style={{ margin: 0, display: 'flex', gap: '4px' }}>
            {sectionSettings.showFirstName !== false && (
              <span
                contentEditable={true}
                suppressContentEditableWarning
                spellCheck={false}
                onFocus={(e) => handleFieldFocus('firstName', e)}
                onBlur={(e) => handleFieldBlur('firstName', e)}
                onInput={(e) => handleFieldInput('firstName', e)}
                data-placeholder="Click to edit first name..."
                style={{
                  cursor: 'text',
                  outline: 'none',
                  minHeight: '1em',
                  minWidth: 0,
                  width: 'auto', // Dynamic width
                  backgroundColor: 'transparent', // Always transparent
                  color: editingField === 'firstName' ? '#000' : (sectionStyle?.nameColor || sectionStyle?.color || '#222'),
                  fontSize: sectionStyle?.nameFontSize,
                  fontWeight: sectionStyle?.nameFontWeight,
                  letterSpacing: 0.5,
                }}
              >
                {personalInformation?.firstName}
              </span>
            )}
            {sectionSettings.showLastName !== false && (
              <span
                contentEditable={true}
                suppressContentEditableWarning
                spellCheck={false}
                onFocus={(e) => handleFieldFocus('lastName', e)}
                onBlur={(e) => handleFieldBlur('lastName', e)}
                onInput={(e) => handleFieldInput('lastName', e)}
                data-placeholder="Click to edit last name..."
                style={{
                  cursor: 'text',
                  outline: 'none',
                  minHeight: '1em',
                  minWidth: 0,
                  width: 'auto', // Dynamic width
                  backgroundColor: 'transparent', // Always transparent
                  color: editingField === 'lastName' ? '#000' : (sectionStyle?.nameColor || sectionStyle?.color || '#222'),
                  fontSize: sectionStyle?.nameFontSize,
                  fontWeight: sectionStyle?.nameFontWeight,
                  letterSpacing: 0.5,
                }}
              >
                {personalInformation?.lastName}
              </span>
            )}
          </h3>
        </div>
      )}
      {/* Contact Information */}
      {sectionSettings.showPosition !== false && (
        <div
          ref={el => entryRefs.current[1] = el}
          onClick={(e) => handleFieldClick(1, e)}
          style={{
            cursor: 'pointer',
            backgroundColor: activeIndex === 1 ? '#f0f0f0' : 'transparent',
            padding: '2px',
            borderRadius: '4px',
            margin: '1px 0',
          }}
        >
          <span
            contentEditable={true}
            suppressContentEditableWarning
            spellCheck={false}
            onFocus={(e) => handleFieldFocus('showPosition', e)}
            onBlur={(e) => handleFieldBlur('showPosition', e)}
            onInput={(e) => handleFieldInput('showPosition', e)}
            data-placeholder="Click to edit position..."
            style={{
              cursor: 'text',
              outline: 'none',
              minHeight: '1em',
              color: editingField === 'showPosition' ? '#000' : (sectionStyle?.color || '#fff')
            }}
          >
            {personalInformation?.position}
          </span>
        </div>
      )}
      {sectionSettings.showEmail !== false && (
        <div
          ref={el => entryRefs.current[2] = el}
          onClick={(e) => handleFieldClick(2, e)}
          style={{
            cursor: 'pointer',
            backgroundColor: activeIndex === 2 ? '#f0f0f0' : 'transparent',
            padding: '2px',
            borderRadius: '4px',
            margin: '1px 0',
          }}
        >
          <span
            contentEditable={true}
            suppressContentEditableWarning
            spellCheck={false}
            onFocus={(e) => handleFieldFocus('email', e)}
            onBlur={(e) => handleFieldBlur('email', e)}
            onInput={(e) => handleFieldInput('email', e)}
            data-placeholder="Click to edit email..."
            style={{
              cursor: 'text',
              outline: 'none',
              minHeight: '1em',
              color: editingField === 'email' ? '#000' : (sectionStyle?.color || '#fff')
            }}
          >
            {personalInformation?.email}
          </span>
        </div>
      )}
      {sectionSettings.showPhone !== false && (
        <div
          ref={el => entryRefs.current[3] = el}
          onClick={(e) => handleFieldClick(3, e)}
          style={{
            cursor: 'pointer',
            backgroundColor: activeIndex === 3 ? '#f0f0f0' : 'transparent',
            padding: '2px',
            borderRadius: '4px',
            margin: '1px 0',
          }}
        >
          <span
            contentEditable={true}
            suppressContentEditableWarning
            spellCheck={false}
            onFocus={(e) => handleFieldFocus('phone', e)}
            onBlur={(e) => handleFieldBlur('phone', e)}
            onInput={(e) => handleFieldInput('phone', e)}
            data-placeholder="Click to edit phone..."
            style={{
              cursor: 'text',
              outline: 'none',
              minHeight: '1em',
              color: editingField === 'phone' ? '#000' : (sectionStyle?.color || '#fff')
            }}
          >
            {personalInformation?.phone}
          </span>
        </div>
      )}
      {sectionSettings.showAddress !== false && (
        <div
          ref={el => entryRefs.current[4] = el}
          onClick={(e) => handleFieldClick(4, e)}
          style={{
            cursor: 'pointer',
            backgroundColor: activeIndex === 4 ? '#f0f0f0' : 'transparent',
            padding: '2px',
            borderRadius: '4px',
            margin: '1px 0',
          }}
        >
          <span
            contentEditable={true}
            suppressContentEditableWarning
            spellCheck={false}
            onFocus={(e) => handleFieldFocus('address', e)}
            onBlur={(e) => handleFieldBlur('address', e)}
            onInput={(e) => handleFieldInput('address', e)}
            data-placeholder="Click to edit address..."
            style={{
              cursor: 'text',
              outline: 'none',
              minHeight: '1em',
              color: editingField === 'address' ? '#000' : (sectionStyle?.color || '#fff')
            }}
          >
            {personalInformation?.address}
          </span>
        </div>
      )}
      {/* Social Links */}
      {sectionSettings.showLinkedin !== false && (
        <div
          ref={el => entryRefs.current[5] = el}
          style={{
            cursor: 'pointer',
            backgroundColor: activeIndex === 5 ? '#f0f0f0' : 'transparent',
            padding: '4px',
            borderRadius: '4px',
            margin: '2px 0',
          }}
        >
          <Box
            display="flex"
            alignItems="center"
            gap={1}
            onClick={(e) => handleSocialClick('linkedin', e)}
            sx={{ cursor: 'pointer' }}
          >
            {/* {getSocialIcon('linkedin')} */}
            <span style={{ color: sectionStyle?.color || '#fff', fontSize: '14px' }}>
              {getSocialLabel('linkedin')}
            </span>
          </Box>
          {expandedSocial.linkedin && (
            <Box mt={1}>
              <span
                contentEditable={true}
                suppressContentEditableWarning
                spellCheck={false}
                onFocus={(e) => handleFieldFocus('linkedin', e)}
                onBlur={(e) => handleFieldBlur('linkedin', e)}
                onInput={(e) => handleFieldInput('linkedin', e)}
                data-placeholder="Enter LinkedIn URL..."
                style={{
                  cursor: 'text',
                  outline: 'none',
                  minHeight: '1em',
                  display: 'block',
                  padding: '4px',
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  color: editingField === 'linkedin' ? '#000' : (sectionStyle?.color || '#fff'),
                  fontSize: '12px'
                }}
              >
                {personalInformation?.linkedin}
              </span>
            </Box>
          )}
        </div>
      )}
      {sectionSettings.showGitHub !== false && (
        <div
          ref={el => entryRefs.current[6] = el}
          style={{
            cursor: 'pointer',
            backgroundColor: activeIndex === 6 ? '#f0f0f0' : 'transparent',
            padding: '4px',
            borderRadius: '4px',
            margin: '2px 0',
          }}
        >
          <Box
            display="flex"
            alignItems="center"
            gap={1}
            onClick={(e) => handleSocialClick('GitHub', e)}
            sx={{ cursor: 'pointer' }}
          >
            {/* {getSocialIcon('GitHub')} */}
            <span style={{ color: sectionStyle?.color || '#fff', fontSize: '14px' }}>
              {getSocialLabel('GitHub')}
            </span>
          </Box>
          {expandedSocial.GitHub && (
            <Box mt={1}>
              <span
                contentEditable={true}
                suppressContentEditableWarning
                spellCheck={false}
                onFocus={(e) => handleFieldFocus('GitHub', e)}
                onBlur={(e) => handleFieldBlur('GitHub', e)}
                onInput={(e) => handleFieldInput('GitHub', e)}
                data-placeholder="Enter GitHub URL..."
                style={{
                  cursor: 'text',
                  outline: 'none',
                  minHeight: '1em',
                  display: 'block',
                  padding: '4px',
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  color: editingField === 'GitHub' ? '#000' : (sectionStyle?.color || '#fff'),
                  fontSize: '12px'
                }}
              >
                {personalInformation?.GitHub}
              </span>
            </Box>
          )}
        </div>
      )}
      {sectionSettings.showPortfolio !== false && (
        <div
          ref={el => entryRefs.current[7] = el}
          style={{
            cursor: 'pointer',
            backgroundColor: activeIndex === 7 ? '#f0f0f0' : 'transparent',
            padding: '4px',
            borderRadius: '4px',
            margin: '2px 0',
          }}
        >
          <Box
            display="flex"
            alignItems="center"
            gap={1}
            onClick={(e) => handleSocialClick('Portfolio', e)}
            sx={{ cursor: 'pointer' }}
          >
            {/* {getSocialIcon('Portfolio')} */}
            <span style={{ color: sectionStyle?.color || '#fff', fontSize: '14px' }}>
              {getSocialLabel('Portfolio')}
            </span>
          </Box>
          {expandedSocial.Portfolio && (
            <Box mt={1}>
              <span
                contentEditable={true}
                suppressContentEditableWarning
                spellCheck={false}
                onFocus={(e) => handleFieldFocus('Portfolio', e)}
                onBlur={(e) => handleFieldBlur('Portfolio', e)}
                onInput={(e) => handleFieldInput('Portfolio', e)}
                data-placeholder="Enter Portfolio URL..."
                style={{
                  cursor: 'text',
                  outline: 'none',
                  minHeight: '1em',
                  display: 'block',
                  padding: '4px',
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  borderRadius: '4px',
                  color: editingField === 'Portfolio' ? '#000' : (sectionStyle?.color || '#fff'),
                  fontSize: '12px'
                }}
              >
                {personalInformation?.Portfolio}
              </span>
            </Box>
          )}
        </div>
      )}
      <style>{`[data-placeholder]:empty:before { content: attr(data-placeholder); color: #888; pointer-events: none; }`}</style>
    </section>
  );
});

export default PersonalInformation;
