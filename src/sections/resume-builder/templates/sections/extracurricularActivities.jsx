import React, {
  useRef,
  useState,
  useImperativeHandle,
  forwardRef,
  useEffect,
} from 'react';
import SectionHeading from 'src/components/SectionHeading';
import SectionWrapper from '../../components/SectionWrapper';
import ExtracurricularItem from '../../../../components/extracurricularItem/ExtracurricularItem';
import { useResumeData } from '../../context/ResumeContext';
import { getTemplateConfig, mergeStyles, templateConfigs } from '../configs/templateConfigs';

const ExtracurricularActivities = forwardRef(
  (
    {
      extracurricularActivities,
      sectionStyle,
      sectionNames = {},
      heading = 'EXTRACURRICULAR ACTIVITIES',
      originalData,
      templateId = 'temp1',
    },
    ref
  ) => {
    const { updateExtracurricularActivities, updateField, resumeData, setSelectedSection, selectedSection } = useResumeData();
    const [activeIndex, setActiveIndex] = useState(-1);
    const entryRefs = useRef([]);
    const headingRef = useRef(null);

    // Get template configuration with fallback
    const config = getTemplateConfig(templateId, 'extracurricularActivities');

    useEffect(() => {
      if (selectedSection !== 'extracurricularActivities') {
        setActiveIndex(-1);
      }
    }, [selectedSection]);

    // Normalize activities to object format
    const normalizedActivities = (extracurricularActivities || []).map((activity, index) => {
      if (typeof activity === 'string') {
        return { id: `activity_${index}`, activity };
      }
      return { id: activity.id || `activity_${index}`, activity: activity.activity || activity };
    });

    // Toolbar API for SectionWrapper
    useImperativeHandle(
      ref,
      () => ({
        addEntry: () => {
          const updated = [...(extracurricularActivities || [])];
          updated.push('');
          updateExtracurricularActivities(updated);
          setActiveIndex(updated.length - 1);
        },
        deleteEntry: () => {
          if (activeIndex === -1 || !extracurricularActivities?.length) return;
          const updated = [...extracurricularActivities];
          updated.splice(activeIndex, 1);
          updateExtracurricularActivities(updated);
          setActiveIndex(Math.max(0, activeIndex - 1));
        },
        moveUp: () => {
          if (activeIndex <= 0) return;
          const updated = [...extracurricularActivities];
          [updated[activeIndex - 1], updated[activeIndex]] = [
            updated[activeIndex],
            updated[activeIndex - 1],
          ];
          updateExtracurricularActivities(updated);
          setActiveIndex(activeIndex - 1);
        },
        moveDown: () => {
          if (activeIndex >= extracurricularActivities.length - 1) return;
          const updated = [...extracurricularActivities];
          [updated[activeIndex + 1], updated[activeIndex]] = [
            updated[activeIndex],
            updated[activeIndex + 1],
          ];
          updateExtracurricularActivities(updated);
          setActiveIndex(activeIndex + 1);
        },
        activeIndex,
        entriesCount: extracurricularActivities?.length || 0,
        hasEntries: extracurricularActivities?.length > 0,
        canMoveUp: activeIndex > 0,
        canMoveDown: activeIndex < (extracurricularActivities?.length || 0) - 1,
        getToolbarAnchor: () => {
          if (activeIndex === -1) {
            return headingRef.current;
          } else if (activeIndex >= 0 && entryRefs.current[activeIndex]) {
            return entryRefs.current[activeIndex];
          }
          return null;
        },
        entryRefs: entryRefs.current,
      }),
      [extracurricularActivities, activeIndex]
    );

    // Use dynamic heading from sectionNames, fallback to provided heading or default
    const sectionHeading = sectionNames.extracurricularActivities || heading;

    const handleSectionHeadingBlur = (e) => {
      const newHeading = e.target.textContent || e.target.innerHTML;
      const currentSectionNames = resumeData?.sectionName || {};
      updateField('sectionName', {
        ...currentSectionNames,
        extracurricularActivities: newHeading,
      });
    };

    const handleSectionHeadingClick = (e) => {
      e.stopPropagation();
      setActiveIndex(-1);
      setSelectedSection('extracurricularActivities');
    };

    const handleEntryClick = (index, e) => {
      e.stopPropagation();
      setActiveIndex(index);
      setSelectedSection('extracurricularActivities');
    };

    const handleContentChange = (index, field, value) => {
      const updatedActivities = [...extracurricularActivities];
      updatedActivities[index] = value;
      updateExtracurricularActivities(updatedActivities);
    };

    // Render header based on template configuration
    const renderHeader = () => {
      const { header } = config;
      const headerStyle = mergeStyles(header.style, sectionStyle?.headerOverrides || {});
      const sectionHeading = sectionNames.extracurricularActivities || heading || 'EXTRACURRICULAR ACTIVITIES';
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
              data-placeholder="EXTRACURRICULAR ACTIVITIES"
            >
              {sectionHeading}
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
            data-placeholder="EXTRACURRICULAR ACTIVITIES"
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
            placeholder="EXTRACURRICULAR ACTIVITIES"
            style={headerStyle}
            onClick={handleSectionHeadingClick}
            onBlur={handleSectionHeadingBlur}
          />
        );
      }

      return null;
    };

    if (!extracurricularActivities || extracurricularActivities.length === 0) {
      return null;
    }

    return (
      <SectionWrapper
        key={`extracurricularActivities`}
        sectionKey="extracurricularActivities"
        toolbar={{
          add: () => ref.current?.addEntry(),
          delete: () => ref.current?.deleteEntry(),
          moveUp: () => ref.current?.moveUp(),
          moveDown: () => ref.current?.moveDown(),
          settingsOptions: [
            { key: 'showActivity', label: 'Activity' },
          ],
          onSettingsChange: (nextSettings) => updateField('sectionSettings', nextSettings),
          initialSettingsValues: {
            showActivity: true,
          },
        }}
        childRef={ref}
      >
        {/* <section
          data-section="extracurricularActivities"
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 'none',
            ...sectionStyle,
            backgroundColor: sectionStyle?.backgroundColor || 'transparent',
          }}
        > */}
        {renderHeader()}
        <div>
          {normalizedActivities.map((activity, index) => (
            <ExtracurricularItem
              key={activity.id}
              item={activity}
              config={config}
              isSelected={activeIndex === index}
              onClick={e => handleEntryClick(index, e)}
              onContentChange={(field, value) => handleContentChange(index, field, value)}
              index={index}
              templateId={templateId}
              ref={el => entryRefs.current[index] = el}
            />
          ))}
        </div>
        <style>{`
            [data-placeholder]:empty:before { 
              content: attr(data-placeholder); 
              color: #888; 
              pointer-events: none; 
            }
          `}</style>
        {/* </section> */}
      </SectionWrapper>
    );
  }
);

export default ExtracurricularActivities;