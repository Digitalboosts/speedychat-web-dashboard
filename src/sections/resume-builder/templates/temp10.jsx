import React, { useEffect, useRef, useState } from 'react';
import { mapResumeData } from '../utils/data';
import PersonalInformation from './temp10/PersonalInformation';
import Summary from './temp10/Summary';
import Experience from './temp10/Experience';
import Education from './temp10/Education';
import Skills from './temp10/Skills';
import References from './temp10/References';
import Awards from './temp10/Awards';
import Certifications from './temp10/Certifications';
import Languages from './temp10/Languages';
import Interests from './temp10/Interests';
import Projects from './temp10/Projects';
import ExtracurricularActivities from './temp10/ExtracurricularActivities';
import SocialWorks from './temp10/SocialWorks';
import { getSectionWrapperStyle } from '../utils/sectionWrapperStyle';
import SectionWrapper from '../components/SectionWrapper';
import { useResumeData } from '../context/ResumeContext';
import { useSelector } from 'react-redux';
import { resumeTemplateStyles } from '../utils/resumeTemplateStyles';
import { getTemplateConfig } from './configs/templateConfigs';
import { logger } from 'src/utils/logger';


function Temp10({ design, resumeSettings = {}, data }) {
    const { token } = useSelector((store) => store.AuthReducer);
    const resumeData = data && typeof data === 'object' ? data : {};
    const { selectedSection, setSelectedSection, updateImage, updateField } = useResumeData();
    const {
        image,
        personalInformation,
        summaryText,
        educationList,
        experienceList,
        skillsList,
        projectsList,
        certificationsList,
        languages,
        extracurricularActivities,
        socialWorks,
        interestsList,
        awardsList,
        workList,
        referencesList,
        customSection,
        sectionNames,
        designPanelConfig,
        originalData,
    } = mapResumeData(resumeData);

    const tempStyle = resumeTemplateStyles.temp1;

    // Get template configuration
    const config = getTemplateConfig("temp1", 'summary');
    logger.log("config:", config);
    logger.log("designPanelConfig:", designPanelConfig);
    // Extract design values with defaults from designPanelConfig or design prop
    const layout = design?.columnLayout || designPanelConfig?.columnLayout || 1;
    const primary =
        design?.color?.primary || design?.color || designPanelConfig?.color?.primary || '#5e7588';
    const secondary = design?.color?.secondary || designPanelConfig?.color?.secondary || '#5e7588';
    // const baseFontSize = 12 + ((design?.fontSize || designPanelConfig?.fontSize || 3) - 3) * 2;
    // Helper: checks if user has changed font size from the default config value
    const configFontSize = config?.responsibilities?.style?.fontSize;
    const panelFontSize = design?.fontSize || designPanelConfig?.fontSize;

    // If panelFontSize is set AND different from config, use panelFontSize; else use configFontSize
    const baseFontSize =
        panelFontSize !== undefined && panelFontSize !== null && panelFontSize !== configFontSize
            ? 12 + (panelFontSize - 3) * 2
            : configFontSize || 12;

    const sectionSpacing =
        8 + ((design?.sectionSpacing || designPanelConfig?.sectionSpacing || 3) - 1) * 12;
    const pageMargins = design?.pageMargins || designPanelConfig?.pageMargins || 2;
    const fontStyle = design?.fontStyle || designPanelConfig?.fontStyle || 'Arial, sans-serif';

    // Calculate layout widths based on column layout
    let sidebarWidth = '30%';
    let mainWidth = '70%';

    if (layout === 2) {
        sidebarWidth = '35%';
        mainWidth = '65%';
    }
    if (layout === 3) {
        sidebarWidth = '25%';
        mainWidth = '75%';
    }
    if (layout === 4) {
        sidebarWidth = '40%';
        mainWidth = '60%';
    }

    // If resumeData is empty (null, undefined, or an empty object), only show PersonalInformation with novalue
    const isEmptyResume =
        !resumeData || (typeof resumeData === 'object' && Object.keys(resumeData).length === 0);

    // Wrapper style helper now imported from utility.
    const sectionStyle = (key) => getSectionWrapperStyle(key, selectedSection, sectionSpacing);

    const handleSelect = (key, e) => {
        // Prevent toggling off when clicking inside active editable content unless clicking wrapper again
        e.stopPropagation();
        setSelectedSection(key);
    };

    const handleDeselectAll = () => setSelectedSection(null);

    const summaryRef = useRef(null);
    const awardsRef = useRef(null);
    const personalInformationRef = useRef(null);
    const skillsRef = useRef(null);
    const experienceRef = useRef(null);
    const educationRef = useRef(null);
    const projectsRef = useRef(null);
    const languagesRef = useRef(null);
    const socialWorksRef = useRef(null);
    const workRef = useRef(null);
    const certificationsRef = useRef(null);
    const extracurricularActivitiesRef = useRef(null);
    const interestsRef = useRef(null);
    const referencesRef = useRef(null);

    // File input ref for image upload
    const fileInputRef = useRef();
    const [uploadingImage, setUploadingImage] = useState(false);
    logger.log("uploadingImage state in temp1:", uploadingImage);
    // Handler for image section click
    const handleImageClick = (e) => {
        e.stopPropagation();
        if (fileInputRef.current) fileInputRef.current.click();
    };

    const handleRemoveImage = (e) => {
        e.stopPropagation();
        updateImage(null); // or updateImage('') depending on your context
    };

    // Handler for file selection and upload
    const handleImageChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        try {
            setUploadingImage(true);
            const formData = new FormData();
            // A4 page size in px (at 96dpi)
            const A4_HEIGHT = 1123;
            const A4_WIDTH = 794;

            // Helper to render all main sections as an array
            const mainSections = [
                summaryText !== null && (
                    <SectionWrapper
                        key="summary"
                        sectionKey="summary"
                        spacing={sectionSpacing}
                        childRef={summaryRef}
                        toolbar={{
                            add: (e) => {
                                e.stopPropagation();
                                const comp = summaryRef.current;
                                comp && comp.addEntry && comp.addEntry();
                            },
                            delete: (e) => {
                                e.stopPropagation();
                                const comp = summaryRef.current;
                                comp && comp.deleteEntry && comp.deleteEntry();
                            },
                            moveUp: (e) => {
                                e.stopPropagation();
                                const comp = summaryRef.current;
                                comp && comp.moveUp && comp.moveUp();
                            },
                            moveDown: (e) => {
                                e.stopPropagation();
                                const comp = summaryRef.current;
                                comp && comp.moveDown && comp.moveDown();
                            },
                        }}
                    >
                        <Summary
                            summaryText={summaryText}
                            sectionNames={sectionNames}
                            originalData={originalData}
                            sectionStyle={{
                                ...tempStyle.summarySection,
                                primaryColor: primary,
                                secondaryColor: secondary,
                                fontSize: baseFontSize,
                                spacing: sectionSpacing,
                            }}
                        />
                    </SectionWrapper>
                ),
                educationList && (
                    <Education
                        ref={educationRef}
                        educationList={educationList}
                        templateId="temp1"
                        sectionNames={sectionNames}
                        originalData={originalData}
                        sectionStyle={{
                            primaryColor: primary,
                            secondaryColor: secondary,
                            fontSize: baseFontSize,
                            spacing: sectionSpacing,
                        }}
                    />
                ),
                projectsList && (
                    <div
                        key="projects"
                        style={sectionStyle('projects')}
                        onClick={(e) => handleSelect('projects', e)}
                    >
                        <Projects
                            projectsList={projectsList}
                            templateId="temp1"
                            sectionNames={sectionNames}
                            originalData={originalData}
                            sectionStyle={{
                                primaryColor: primary,
                                secondaryColor: secondary,
                                fontSize: baseFontSize,
                                spacing: sectionSpacing,
                            }}
                        />
                    </div>
                ),
                certificationsList && (
                    <div
                        key="certifications"
                        style={sectionStyle('certifications')}
                        onClick={(e) => handleSelect('certifications', e)}
                    >
                        <Certifications
                            projectsList={certificationsList}
                            templateId="temp1"
                            sectionNames={sectionNames}
                            originalData={originalData}
                            sectionStyle={{
                                primaryColor: primary,
                                secondaryColor: secondary,
                                fontSize: baseFontSize,
                                spacing: sectionSpacing,
                            }}
                        />
                    </div>
                ),
                awardsList !== null && (
                    <SectionWrapper
                        key="awards"
                        sectionKey="awards"
                        spacing={sectionSpacing}
                        childRef={awardsRef}
                        toolbar={{
                            add: (e) => {
                                e.stopPropagation();
                                const comp = awardsRef.current;
                                comp && comp.addEntry && comp.addEntry();
                            },
                            delete: (e) => {
                                e.stopPropagation();
                                const comp = awardsRef.current;
                                comp && comp.deleteEntry && comp.deleteEntry();
                            },
                            moveUp: (e) => {
                                e.stopPropagation();
                                const comp = awardsRef.current;
                                comp && comp.moveUp && comp.moveUp();
                            },
                            moveDown: (e) => {
                                e.stopPropagation();
                                const comp = awardsRef.current;
                                comp && comp.moveDown && comp.moveDown();
                            },
                            settingsOptions: [
                                { key: 'showTitle', label: 'Title', defaultValue: true },
                                { key: 'showAwarder', label: 'Awarder', defaultValue: true },
                                { key: 'showDate', label: 'Date', defaultValue: true },
                                { key: 'showSummary', label: 'Summary', defaultValue: true },
                            ],
                        }}
                    >
                        <Awards
                            awardsList={awardsList}
                            sectionNames={sectionNames}
                            originalData={originalData}
                            templateId="temp1"
                            sectionStyle={{
                                primaryColor: primary,
                                secondaryColor: secondary,
                                fontSize: baseFontSize,
                                spacing: sectionSpacing,
                            }}
                        />
                    </SectionWrapper>
                ),
                extracurricularActivities && (
                    <div
                        key="extracurricularActivities"
                        style={sectionStyle('extracurricularActivities')}
                        onClick={(e) => handleSelect('extracurricularActivities', e)}
                    >
                        <ExtracurricularActivities
                            extracurricularActivities={extracurricularActivities}
                            sectionNames={sectionNames}
                            originalData={originalData}
                            templateId="temp1"
                            sectionStyle={{
                                primaryColor: primary,
                                secondaryColor: secondary,
                                fontSize: baseFontSize,
                                spacing: sectionSpacing,
                                // underline: true,
                            }}
                        />
                    </div>
                ),
                socialWorks && (
                    <div
                        key="socialWorks"
                        style={sectionStyle('socialWorks')}
                        onClick={(e) => handleSelect('socialWorks', e)}
                    >
                        <SocialWorks
                            templateId="temp1"
                            socialWorks={socialWorks}
                            sectionNames={sectionNames}
                            originalData={originalData}
                            sectionStyle={{
                                primaryColor: primary,
                                secondaryColor: secondary,
                                fontSize: baseFontSize,
                                spacing: sectionSpacing,
                            }}
                        />
                    </div>
                ),
                referencesList && (
                    <div
                        key="references"
                        style={sectionStyle('references')}
                        onClick={(e) => handleSelect('references', e)}
                    >
                        <References
                            referencesList={referencesList}
                            sectionNames={sectionNames}
                            originalData={originalData}
                            sectionStyle={{
                                primaryColor: primary,
                                secondaryColor: secondary,
                                fontSize: baseFontSize,
                                spacing: sectionSpacing,
                            }}
                        />
                    </div>
                ),
            ].filter(Boolean);

            formData.append('files', file);
            const response = await fetch(`${API_KEY}generate/image/blob/url/`, {
                method: 'POST',
                body: formData,
                headers: {
                    Authorization: `Bearer ${token.access}`,
                },
                // PDF preview logic
                // const pdfUrl = resumeData.final_resume;
            });
            const result = await response.json();
            logger.log('Image upload result:', result);
            if (result?.res_blob_url) {
                logger.log('Updating image in ResumeContext:', result.res_blob_url);
                updateImage(result?.res_blob_url);
            }
        } catch (err) {
            logger.error('Image upload failed', err);
        } finally {
            setUploadingImage(false);
        }
    };

    const divRef = useRef(null);
    const [showHr, setShowHr] = useState(false);

    useEffect(() => {
        const div = divRef.current;
        if (!div) return;

        const observer = new ResizeObserver((entries) => {
            for (const entry of entries) {
                const height = entry.contentRect.height;
                logger.log('Div height changed:', height, 'px');
                if (height > 1123) {
                    logger.log('Height exceeds A4 page height!');
                    setShowHr(true);
                }
            }
        });
        observer.observe(div);
        return () => observer.unobserve(div);
    }, []);

    return (
        <div
            onClick={handleDeselectAll}
            style={{
                width: 940,
                minHeight: '1123px',
                backgroundColor: '#ffffff',
                fontFamily: fontStyle,
                fontSize: `${baseFontSize}px`,
                lineHeight: 1.4,
                padding: `${pageMargins * 20}px`,
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                // gap: `${sectionSpacing}px`,
            }}
        >
            {/* Personal Information Section */}
            <SectionWrapper
                sectionKey="personalInformation"
                spacing={sectionSpacing}
                childRef={personalInformationRef}
                toolbar={{
                    add: (e) => {
                        e.stopPropagation();
                        const comp = personalInformationRef.current;
                        comp && comp.addEntry && comp.addEntry();
                    },
                    delete: (e) => {
                        e.stopPropagation();
                        const comp = personalInformationRef.current;
                        comp && comp.deleteEntry && comp.deleteEntry();
                    },
                    moveUp: (e) => {
                        e.stopPropagation();
                        const comp = personalInformationRef.current;
                        comp && comp.moveUp && comp.moveUp();
                    },
                    moveDown: (e) => {
                        e.stopPropagation();
                        const comp = personalInformationRef.current;
                        comp && comp.moveDown && comp.moveDown();
                    },
                    settingsOptions: [
                        { key: 'showFirstName', label: 'First Name' },
                        { key: 'showLastName', label: 'Last Name' },
                        { key: 'showPosition', label: 'Position' },
                        { key: 'showEmail', label: 'Email' },
                        { key: 'showPhone', label: 'Phone' },
                        { key: 'showAddress', label: 'Address' },
                        { key: 'showLinkedin', label: 'LinkedIn' },
                        { key: 'showGitHub', label: 'GitHub' },
                        { key: 'showPortfolio', label: 'Portfolio' },
                    ],
                    onSettingsChange: (nextSettings) => {
                        updateField('personalInformationSectionSettings', nextSettings);
                    },
                }}
            >
                <PersonalInformation
                    ref={personalInformationRef}
                    personalInformation={personalInformation}
                    templateId="temp10"
                    sectionNames={sectionNames}
                    originalData={originalData}
                    sectionSettings={resumeData?.personalInformationSectionSettings}
                    sectionStyle={{
                        fontSize: baseFontSize,
                        fontFamily: fontStyle || 'Arial, sans-serif',
                        color: '#333',
                        spacing: sectionSpacing,
                    }}
                />
            </SectionWrapper>

            {/* Summary Section */}
            {summaryText !== null && (
                <SectionWrapper
                    sectionKey="summary"
                    spacing={sectionSpacing}
                    childRef={summaryRef}
                    toolbar={{
                        add: (e) => {
                            e.stopPropagation();
                            const comp = summaryRef.current;
                            comp && comp.addEntry && comp.addEntry();
                        },
                        delete: (e) => {
                            e.stopPropagation();
                            const comp = summaryRef.current;
                            comp && comp.deleteEntry && comp.deleteEntry();
                        },
                        moveUp: (e) => {
                            e.stopPropagation();
                            const comp = summaryRef.current;
                            comp && comp.moveUp && comp.moveUp();
                        },
                        moveDown: (e) => {
                            e.stopPropagation();
                            const comp = summaryRef.current;
                            comp && comp.moveDown && comp.moveDown();
                        },
                    }}
                >
                    <Summary
                        templateId="temp10"
                        ref={summaryRef}
                        summaryText={summaryText}
                        sectionNames={sectionNames}
                        originalData={originalData}
                        sectionStyle={{
                            fontSize: baseFontSize,
                            fontFamily: fontStyle || 'Arial, sans-serif',
                            color: '#333',
                            spacing: sectionSpacing,
                        }}
                    />
                </SectionWrapper>
            )}

            {/* Experience Section */}
            {experienceList && (
                <Experience
                    ref={experienceRef}
                    experienceList={experienceList}
                    templateId="temp10"
                    sectionNames={sectionNames}
                    originalData={originalData}
                    sectionStyle={{
                        fontSize: baseFontSize,
                        color: '#333',
                        fontFamily: fontStyle || 'Arial, sans-serif',
                        spacing: sectionSpacing,
                    }}
                />
            )}

            {/* Projects Section */}
            {projectsList && projectsList.length > 0 && (
                <Projects
                    ref={projectsRef}
                    projectsList={projectsList}
                    sectionNames={sectionNames}
                    originalData={originalData}
                    templateId="temp10"
                    sectionStyle={{
                        fontSize: baseFontSize,
                        color: '#333',
                        fontFamily: fontStyle || 'Arial, sans-serif',
                        spacing: sectionSpacing,
                    }}
                />
            )}

            {/* Skills Section */}
            {skillsList && skillsList.length > 0 && (
                <SectionWrapper
                    sectionKey="skills"
                    templateId="temp10"
                >
                    <Skills
                        skillsList={skillsList}
                        sectionNames={sectionNames}
                        sectionStyle={sectionStyle('skills')}
                        templateId="temp10"
                    />
                </SectionWrapper>
            )}

            {/* Education Section */}
            {educationList && educationList.length > 0 && (
                <SectionWrapper
                    sectionKey="education"
                    templateId="temp10"
                >
                    <Education
                        educationList={educationList}
                        sectionNames={sectionNames}
                        sectionStyle={sectionStyle('education')}
                        templateId="temp10"
                    />
                </SectionWrapper>
            )}

            {/* Awards Section */}
            {awardsList && awardsList.length > 0 && (
                <SectionWrapper
                    sectionKey="awards"
                    templateId="temp10"
                >
                    <Awards
                        awardsList={awardsList}
                        sectionNames={sectionNames}
                        sectionStyle={sectionStyle('awards')}
                        templateId="temp10"
                    />
                </SectionWrapper>
            )}

            {/* Certifications Section */}
            {certificationsList && certificationsList.length > 0 && (
                <SectionWrapper
                    sectionKey="certifications"
                    templateId="temp10"
                >
                    <Certifications
                        certificationsList={certificationsList}
                        sectionNames={sectionNames}
                        sectionStyle={sectionStyle('certifications')}
                        templateId="temp10"
                    />
                </SectionWrapper>
            )}

            {/* Languages Section */}
            {languages && languages.length > 0 && (
                <SectionWrapper
                    sectionKey="languages"
                    templateId="temp10"
                >
                    <Languages
                        languages={languages}
                        sectionNames={sectionNames}
                        sectionStyle={sectionStyle('languages')}
                        templateId="temp10"
                    />
                </SectionWrapper>
            )}

            {/* Interests Section */}
            {interestsList && interestsList.length > 0 && (
                <SectionWrapper
                    sectionKey="interests"
                    templateId="temp10"
                >
                    <Interests
                        interestsList={interestsList}
                        sectionNames={sectionNames}
                        sectionStyle={sectionStyle('interests')}
                        templateId="temp10"
                    />
                </SectionWrapper>
            )}

            {/* References Section */}
            {referencesList && referencesList.length > 0 && (
                <SectionWrapper
                    sectionKey="references"
                    templateId="temp10"
                >
                    <References
                        referencesList={referencesList}
                        sectionNames={sectionNames}
                        sectionStyle={sectionStyle('references')}
                        templateId="temp10"
                    />
                </SectionWrapper>
            )}

            {/* Extracurricular Activities Section */}
            {extracurricularActivities && extracurricularActivities.length > 0 && (
                <SectionWrapper
                    sectionKey="extracurricularActivities"
                    templateId="temp10"
                >
                    <ExtracurricularActivities
                        extracurricularActivities={extracurricularActivities}
                        sectionNames={sectionNames}
                        sectionStyle={sectionStyle('extracurricularActivities')}
                        templateId="temp10"
                    />
                </SectionWrapper>
            )}

            {/* Social Works Section - Only show if social works exist */}
            {socialWorks && (
                <SectionWrapper
                    sectionKey="socialWorks"
                    onClick={(e) => handleSelect('socialWorks', e)}
                    childRef={socialWorksRef}
                    toolbar={{
                        add: (e) => {
                            e.stopPropagation();
                            const comp = socialWorksRef.current;
                            comp && comp.addEntry && comp.addEntry();
                        },
                        delete: (e) => {
                            e.stopPropagation();
                            const comp = socialWorksRef.current;
                            comp && comp.deleteEntry && comp.deleteEntry();
                        },
                        moveUp: (e) => {
                            e.stopPropagation();
                            const comp = socialWorksRef.current;
                            comp && comp.moveUp && comp.moveUp();
                        },
                        moveDown: (e) => {
                            e.stopPropagation();
                            const comp = socialWorksRef.current;
                            comp && comp.moveDown && comp.moveDown();
                        },
                    }}
                >
                    <SocialWorks
                        templateId="temp1"
                        ref={socialWorksRef}
                        socialWorks={socialWorks}
                        sectionNames={sectionNames}
                        originalData={originalData}
                        sectionStyle={{
                            primaryColor: primary,
                            secondaryColor: secondary,
                            fontSize: baseFontSize,
                            spacing: sectionSpacing,
                            underline: true,
                        }}
                    />
                </SectionWrapper>
            )}
        </div>
    );
}

export default Temp10;