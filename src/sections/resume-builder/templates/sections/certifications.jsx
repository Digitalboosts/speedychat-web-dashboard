
import React, {
  useRef,
  useState,
  useImperativeHandle,
  forwardRef,
  useCallback,
  useEffect,
} from 'react';
import { useResumeData } from '../../context/ResumeContext';
import SectionHeading from 'src/components/SectionHeading';
import SectionWrapper from '../../components/SectionWrapper';
import DateRangeDisplay from 'src/components/DatePicker/DateRangeDisplay';
import CertificationItem from './CertificationItem';
import { getTemplateConfig, mergeStyles } from '../configs/templateConfigs';

const Certifications = forwardRef(({ projectsList, certificationsList, sectionStyle, sectionNames = {}, heading, originalData, templateId }, ref) => {
  const headingRef = useRef(null);
  const entryRefs = useRef([]);
  // Handle both projectsList and certificationsList props for compatibility
  const certificationsData = certificationsList || projectsList;
  const { updateCertifications, updateField, resumeData, setSelectedSection, setResumeData, selectedSection } = useResumeData();

  // Get template configuration
  const config = templateId ? getTemplateConfig(templateId, 'certifications') : null;

  // Always get sectionSettings from context
  const sectionSettings = resumeData?.certificationsSectionSettings || {
    showName: true,
    showAuthority: true,
    showDate: true,
    showDescription: true,
  };
  const [activeIndex, setActiveIndex] = useState(-1);
  const [removed, setRemoved] = useState(false);
  const [certifications, setCertifications] = useState(certificationsData || []);
  const [isLocalUpdate, setIsLocalUpdate] = useState(false);

  // Render header based on template configuration
  const renderHeader = () => {
    const { header } = config;
    const headerStyle = mergeStyles(header.style, sectionStyle?.headerOverrides || {});
    const sectionHeading = sectionNames.certifications || heading || 'CERTIFICATIONS';

    if (templateId === 'europass') {
      return (
        <div style={{ marginBottom: 8 }}>
          <div
            ref={headingRef}
            contentEditable
            suppressContentEditableWarning
            onBlur={handleSectionHeadingBlur}
            onClick={handleSectionHeadingClick}
            style={{
              color: '#2957a4',
              fontSize: 16,
              fontWeight: 500,
              textTransform: 'uppercase',
              letterSpacing: 0.5,
              marginBottom: 2,
              border: 'none',
              outline: 'none',
              background: 'none',
              padding: 0,
              textAlign: 'left',
              width: '100%',
            }}
            data-placeholder="CERTIFICATIONS"
          >
            {sectionNames.certifications || heading || 'CERTIFICATIONS'}
          </div>
          <div
            style={{
              width: '100%',
              height: 2,
              background: '#2957a4',
              marginTop: 2,
              borderRadius: 1,
            }}
          />
        </div>
      );
    }

    if (templateId === 'temp2') {
      return (
        <div
          ref={headingRef}
          contentEditable
          suppressContentEditableWarning
          onBlur={handleSectionHeadingBlur}
          onClick={handleSectionHeadingClick}
          style={{
            background: sectionStyle?.primaryColor || '#70bfff',
            color: sectionStyle?.secondaryColor || '#222',
            borderRadius: 20,
            padding: '6px 24px',
            fontWeight: 500,
            fontSize: sectionStyle?.headingFontSize || 16,
            width: '100%',
            display: 'block',
            textAlign: 'left',
            marginBottom: 12,
            letterSpacing: 0.5,
            border: 'none',
            boxSizing: 'border-box',
            textTransform: 'uppercase',
          }}
          data-placeholder="CERTIFICATIONS"
        >
          {sectionHeading}
        </div>
      );
    }

    // Temp1: Underline, dynamic colors, all caps
    if (templateId === 'temp1') {
      Object.assign(headerStyle, {
        color: sectionStyle?.primaryColor || '#222',
        fontSize: sectionStyle?.headingFontSize || 16,
        borderBottom: `2px solid ${sectionStyle?.secondaryColor || '#5e7588'}`,
        width: '100%',
        display: 'block',
        // paddingBottom: '6px',
        // marginBottom: '18px',
        background: 'none',
        borderRadius: 0,
        textTransform: 'uppercase',
      });
      return (
        <SectionHeading
          ref={headingRef}
          value={sectionHeading}
          placeholder="CERTIFICATIONS"
          style={headerStyle}
          onClick={handleSectionHeadingClick}
          onBlur={handleSectionHeadingBlur}
        />
      );
    }

    return null;
  };

  // Helper function to render certifications container
  const renderCertificationsContainer = () => {
    if (!config) {
      // Fallback to original layout for temp1 or when no config
      return (
        <div>
          {certifications && certifications.length > 0 ? certifications.map((certification, index) => (
            <div
              key={index}
              ref={el => entryRefs.current[index] = el}
              onClick={(e) => handleEntryClick(index, e)}
              style={{
                cursor: 'pointer',
                backgroundColor: activeIndex === index ? '#f0f0f0' : 'transparent',
                padding: '5px',
                borderRadius: '4px',
                margin: '2px 0',
              }}
            >
              {sectionSettings.showName !== false && (
                <h3
                  contentEditable={true}
                  suppressContentEditableWarning
                  onBlur={(e) => handleFieldBlur(index, 'name', e)}
                  onInput={(e) => handleFieldInput(index, 'name', e)}
                  data-placeholder="Click to edit name..."
                  style={{ cursor: 'text', outline: 'none', minHeight: '1em', lineHeight: '1.2', margin: '2px 0' }}
                >
                  {certification.name || ''}
                </h3>
              )}
              {sectionSettings.showAuthority !== false && (
                <h4
                  contentEditable={true}
                  suppressContentEditableWarning
                  onBlur={(e) => handleFieldBlur(index, 'authority', e)}
                  onInput={(e) => handleFieldInput(index, 'authority', e)}
                  data-placeholder="Click to edit authority..."
                  style={{ cursor: 'text', outline: 'none', minHeight: '1em', lineHeight: '1.2', margin: '2px 0' }}
                >
                  {certification.authority || ''}
                </h4>
              )}
              {sectionSettings.showDate !== false && (
                <p style={{ display: 'flex', alignItems: 'center', margin: '2px 0', lineHeight: '1.2' }}>
                  <strong>Date:</strong>
                  <DateRangeDisplay
                    startDate={certification.startDate}
                    endDate={certification.endDate}
                    onStartDateChange={(value) => handleDateChange(index, 'startDate', value)}
                    onEndDateChange={(value) => handleDateChange(index, 'endDate', value)}
                    onPresentChange={(isPresent) => handlePresentChange(index, isPresent)}
                    isPresent={certification.isPresent}
                    fontSize="inherit"
                  />
                </p>
              )}
              {sectionSettings.showDescription !== false && (
                <p
                  contentEditable={true}
                  suppressContentEditableWarning
                  onBlur={(e) => handleFieldBlur(index, 'description', e)}
                  onInput={(e) => handleFieldInput(index, 'description', e)}
                  data-placeholder="Click to edit description..."
                  style={{ cursor: 'text', outline: 'none', minHeight: '1em', lineHeight: '1.2', margin: '2px 0' }}
                >
                  {certification.description || ''}
                </p>
              )}
            </div>
          )) : (
            <div style={{ padding: '10px', color: '#888', fontStyle: 'italic' }}>
              No certifications yet. Click "Add" to create your first certification.
            </div>
          )}
        </div>
      );
    }

    // Timeline layout requires special container with line
    if (config.layout === 'timeline') {
      return (
        <div style={config.container.style}>
          {/* Timeline line */}
          {config.timeline?.line && (
            <div style={config.timeline.line.style} />
          )}

          {certifications && certifications.length > 0 ? certifications.map((certification, index) => (
            <div key={index} ref={el => entryRefs.current[index] = el}>
              <CertificationItem
                certification={certification}
                index={index}
                templateId={templateId}
                sectionStyle={sectionStyle}
                isActive={activeIndex === index}
                onEntryClick={handleEntryClick}
                onFieldBlur={handleFieldBlur}
                onFieldInput={handleFieldInput}
                onDateChange={handleDateChange}
                onPresentChange={handlePresentChange}
                sectionSettings={sectionSettings}
              />
            </div>
          )) : (
            <div style={{ padding: '10px', color: '#888', fontStyle: 'italic' }}>
              No certifications yet. Click "Add" to create your first certification.
            </div>
          )}
        </div>
      );
    }

    // Regular container for other layouts
    return (
      <div style={config.container.style}>
        {certifications && certifications.length > 0 ? certifications.map((certification, index) => (
          <div key={index} ref={el => entryRefs.current[index] = el}>
            <CertificationItem
              certification={certification}
              index={index}
              templateId={templateId}
              isActive={activeIndex === index}
              onEntryClick={handleEntryClick}
              onFieldBlur={handleFieldBlur}
              onFieldInput={handleFieldInput}
              onDateChange={handleDateChange}
              onPresentChange={handlePresentChange}
              sectionSettings={sectionSettings}
            />
          </div>
        )) : (
          <div style={{ padding: '10px', color: '#888', fontStyle: 'italic' }}>
            No certifications yet. Click "Add" to create your first certification.
          </div>
        )}
      </div>
    );
  };

  // Sync state when certificationsData prop changes - but only when necessary
  useEffect(() => {
    // Don't sync if we're in the middle of a local update
    if (isLocalUpdate) {
      setIsLocalUpdate(false);
      return;
    }

    // Only sync if the certificationsData prop exists and is meaningfully different
    if (certificationsData) {
      // If local state is empty but prop has data, sync
      if (certifications.length === 0 && certificationsData.length > 0) {
        setCertifications(certificationsData);
        setRemoved(false);
        setActiveIndex(-1);
      }
      // If prop becomes empty, handle removal
      else if (certificationsData.length === 0 && certifications.length > 0) {
        setCertifications([]);
        setRemoved(true);
        setActiveIndex(-1);
      }
    }
  }, [certificationsData, isLocalUpdate]);

  useEffect(() => {
    if (selectedSection !== 'certifications') {
      setActiveIndex(-1);
    }
  }, [selectedSection]);

  // Use dynamic heading from sectionNames, fallback to provided heading or default
  const sectionHeading = sectionNames.certifications || heading || 'CERTIFICATIONS';

  // Use SectionHeading for heading

  const persist = (nextCertifications) => {
    setIsLocalUpdate(true);
    updateCertifications(nextCertifications);
  };

  const handleSectionHeadingBlur = (e) => {
    const newHeading = e.target.textContent || e.target.innerHTML;
    const currentSectionNames = resumeData?.sectionName || {};
    const updatedSectionNames = {
      ...currentSectionNames,
      certifications: newHeading,
    };
    updateField('sectionName', updatedSectionNames);
  };

  const handleSectionHeadingClick = (e) => {
    e.stopPropagation();
    setActiveIndex(-1);
    setSelectedSection('certifications');
  };

  const handleEntryClick = (index, e) => {
    e.stopPropagation();
    setActiveIndex(index);
    setSelectedSection('certifications');
  };

  const handleFieldBlur = (index, field, e) => {
    const newValue = e.target.textContent || e.target.innerText || '';
    const updatedCertifications = [...certifications];
    updatedCertifications[index] = {
      ...updatedCertifications[index],
      [field]: newValue,
    };
    setCertifications(updatedCertifications);
    persist(updatedCertifications);

    // Clear the element if it's empty to show placeholder
    if (!newValue.trim()) {
      e.target.innerHTML = '';
    }
  };

  const handleFieldInput = (index, field, e) => {
    const newValue = e.target.textContent?.trim() || '';

    // Clear the element if it's empty to show placeholder immediately
    if (!newValue) {
      e.target.innerHTML = '';
    }
  };

  const handleDateChange = (index, field, value) => {
    const updatedCertifications = [...certifications];
    updatedCertifications[index] = {
      ...updatedCertifications[index],
      [field]: value,
    };
    setCertifications(updatedCertifications);
    persist(updatedCertifications);
  };

  const handlePresentChange = (index, isPresent) => {
    const updatedCertifications = [...certifications];
    updatedCertifications[index] = {
      ...updatedCertifications[index],
      endDate: isPresent ? 'Present' : '',
      isPresent: isPresent,
    };
    setCertifications(updatedCertifications);
    persist(updatedCertifications);
  };

  // Toolbar functions for SectionWrapper compatibility
  const addEntry = () => {
    if (removed) {
      setRemoved(false);
      const newCertifications = [{
        name: '',
        authority: '',
        startDate: '',
        endDate: '',
        isPresent: false,
        description: ''
      }];
      setCertifications(newCertifications);
      persist(newCertifications);
      setActiveIndex(0);
      return;
    }

    const newCertification = {
      name: '',
      authority: '',
      startDate: '',
      endDate: '',
      isPresent: false,
      description: ''
    };
    const updatedCertifications = [...certifications, newCertification];
    setCertifications(updatedCertifications);
    persist(updatedCertifications);
    setActiveIndex(updatedCertifications.length - 1);
  };

  const deleteEntry = () => {
    if (activeIndex === -1) {
      setResumeData((resumeData) => {
        const { certifications, ...restData } = resumeData;
        return restData;
      });
      setRemoved(true);
      setSelectedSection(null); // Clear selection when section is deleted
      return;
    }

    if (certifications.length === 1) {
      setResumeData((resumeData) => {
        const { certifications, ...restData } = resumeData;
        return restData;
      });
      setRemoved(true);
      setSelectedSection(null); // Clear selection when section is deleted
      return;
    }

    const updatedCertifications = certifications.filter((_, i) => i !== activeIndex);
    const newIndex = Math.max(0, activeIndex - (activeIndex === certifications.length - 1 ? 1 : 0));
    setCertifications(updatedCertifications);
    persist(updatedCertifications);
    setActiveIndex(newIndex);
  };

  const moveUp = () => {
    if (activeIndex <= 0) return;
    const newIndex = activeIndex - 1;
    const updatedCertifications = [...certifications];
    [updatedCertifications[activeIndex - 1], updatedCertifications[activeIndex]] = [
      updatedCertifications[activeIndex],
      updatedCertifications[activeIndex - 1],
    ];
    setCertifications(updatedCertifications);
    persist(updatedCertifications);
    setActiveIndex(newIndex);
  };

  const moveDown = () => {
    if (activeIndex >= certifications.length - 1) return;
    const newIndex = activeIndex + 1;
    const updatedCertifications = [...certifications];
    [updatedCertifications[activeIndex + 1], updatedCertifications[activeIndex]] = [
      updatedCertifications[activeIndex],
      updatedCertifications[activeIndex + 1],
    ];
    setCertifications(updatedCertifications);
    persist(updatedCertifications);
    setActiveIndex(newIndex);
  };

  // Imperative API for SectionWrapper
  useImperativeHandle(ref, () => ({
    addEntry,
    deleteEntry,
    moveUp,
    moveDown,
    activeIndex,
    entriesCount: certifications.length,
    hasEntries: certifications.length > 0 && !removed,
    canMoveUp: activeIndex > 0 && activeIndex !== -1,
    canMoveDown: activeIndex < certifications.length - 1 && activeIndex !== -1,
    getToolbarAnchor: () => {
      if (activeIndex === -1) {
        return headingRef.current;
      } else if (activeIndex >= 0 && entryRefs.current[activeIndex]) {
        return entryRefs.current[activeIndex];
      }
      return null;
    },
  }), [activeIndex, certifications, removed]);

  if (removed) {
    return <section style={{ position: 'relative', ...sectionStyle, minHeight: 2 }} />;
  }

  return (
    <section style={{ position: 'relative', ...sectionStyle }}>
      {renderHeader()}
      {renderCertificationsContainer()}
      <style>{`[data-placeholder]:empty:before { content: attr(data-placeholder); color: #888; pointer-events: none; }`}</style>
    </section>
  );
});

export default Certifications;