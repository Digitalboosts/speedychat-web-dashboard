import React, { useRef } from 'react';
import { mapResumeData } from '../utils/data';
import Summary from './temp3/Summary';
import Skills from './temp3/Skills';
import Experience from './temp3/Experience';
import Education from './temp3/Education';
import Interests from './temp3/Interests';
import Projects from './temp3/Projects';
import Awards from './temp3/Awards';
import References from './temp3/References';
import Languages from './temp3/Languages';
import ExtracurricularActivities from './temp3/ExtracurricularActivities';
import SocialWorks from './temp3/SocialWorks';
import Certifications from './temp3/Certifications';
import { resumeTemplateStyles } from '../utils/resumeTemplateStyles';
import { useResumeData } from '../context/ResumeContext';
import PersonalInformation from './temp3/PersonalInformation';
import ImageSection from './sections/image';
import { getSectionWrapperStyle } from '../utils/sectionWrapperStyle';
import SectionWrapper from '../components/SectionWrapper';
import { useSelector } from 'react-redux';
import { logger } from 'src/utils/logger';

function Temp3({ design, resumeSettings = {}, data }) {
    // const { resumeData, selectedSection, setSelectedSection } = useResumeData();
    const { token } = useSelector((store) => store.AuthReducer);
    const resumeData = data && typeof data === 'object' ? data : {};
    const { selectedSection, setSelectedSection, updateImage, updateField } = useResumeData();

    // const summaryRef = useRef(null);
    // const personalInformationRef = useRef(null);
    // const skillsRef = useRef(null);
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


    // Colors and style based on the attached image
    const accentGreen = 'black';
    const headingColor = accentGreen;
    const dividerColor = accentGreen;
    const nameFont = 'Georgia, serif';
    const bodyFont = 'Inter, Arial, sans-serif';
    const pageWidth = 650;

    // Extract design values with defaults from designPanelConfig or design prop
    const layout = 4;
    const primary =
        design?.color?.primary || design?.color || designPanelConfig?.color?.primary || '#70bfffff';
    const secondary = design?.color?.secondary || designPanelConfig?.color?.secondary || '#23395d';
    const baseFontSize = 12 + ((design?.fontSize || designPanelConfig?.fontSize || 3) - 3) * 2;
    // const sectionSpacing = 8 + ((design?.sectionSpacing || designPanelConfig?.sectionSpacing || 3) - 1) * 12;
    const sectionSpacing = 0;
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

    // Handler for image section click
    const handleImageClick = (e) => {
        e.stopPropagation();
        if (fileInputRef.current) fileInputRef.current.click();
    };

    // Handler for file selection and upload
    const handleImageChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        try {
            const formData = new FormData();
            // A4 page size in px (at 96dpi)
            const A4_HEIGHT = 1122;
            const A4_WIDTH = 800;

            // Helper to render all main sections as an array
            const mainSections = [
                educationList && (
                    <Education
                        ref={educationRef}
                        educationList={educationList}
                        templateId="temp3"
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
                            templateId="temp3"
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
                            templateId="temp3"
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
                        <Awards
                            awardsList={awardsList}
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
                            templateId="temp3"
                            sectionStyle={{
                                primaryColor: primary,
                                secondaryColor: secondary,
                                fontSize: baseFontSize,
                                spacing: sectionSpacing,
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
                            templateId="temp3"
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

            // Dynamic page splitting logic
            const [pages, setPages] = React.useState([]);
            const contentRef = React.useRef([]);

            React.useEffect(() => {
                // After render, measure each section's height and split into pages
                if (!mainSections.length) return;
                // Use setTimeout to wait for DOM update
                setTimeout(() => {
                    let currentPage = [];
                    let currentHeight = 0;
                    let newPages = [];
                    mainSections.forEach((section, idx) => {
                        const el = contentRef.current[idx];
                        if (!el) return;
                        const sectionHeight = el.offsetHeight;
                        if (currentHeight + sectionHeight > A4_HEIGHT && currentPage.length > 0) {
                            newPages.push(currentPage);
                            currentPage = [];
                            currentHeight = 0;
                        }
                        currentPage.push(section);
                        currentHeight += sectionHeight;
                    });
                    if (currentPage.length > 0) newPages.push(currentPage);
                    setPages(newPages);
                }, 100);
            }, [resumeData, mainSections.length]);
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
        }
    };

    // Helper for section headings
    const SectionHeading = ({ children }) => (
        <div style={{
            color: headingColor,
            fontWeight: 700,
            fontSize: 18,
            marginTop: sectionSpacing,
            marginBottom: 8,
            letterSpacing: 0.5,
            textTransform: 'uppercase',
            borderBottom: `2px solid ${dividerColor}`,
            paddingBottom: 2,
        }}>{children}</div>
    );

    // Helper for divider
    const Divider = () => (
        <div style={{
            width: '100%',
            height: 2,
            background: dividerColor,
            margin: '18px 0 18px 0',
            borderRadius: 2,
            opacity: 0.7,
        }} />
    );

    // Helper for contact row - matches the image design
    const ContactRow = ({ phone, email, address, portfolio }) => (
        <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            fontSize: baseFontSize - 1,
            color: '#666',
            marginBottom: 24,
            marginTop: 16,
            fontWeight: 400,
            maxWidth: '100%',
        }}>
            <div style={{ flex: 1 }}>
                <div style={{ marginBottom: 4, fontWeight: 600, color: '#000' }}>CONTACT</div>
                {phone && <div style={{ marginBottom: 2 }}>Phone: {phone}</div>}
                {email && <div>Email: {email}</div>}
            </div>
            <div style={{ flex: 1, textAlign: 'right' }}>
                {address && <div style={{ marginBottom: 2 }}>Address: {address}</div>}
                {portfolio && <div>Portfolio: {portfolio}</div>}
            </div>
        </div>
    );


    // Main layout
    return (
        <div
            onClick={handleDeselectAll}
            style={{
                width: 940,
                fontFamily: fontStyle || 'Arial, sans-serif',
                fontSize: baseFontSize,
                background: '#fff',
                minHeight: 1000,
                margin: '0 auto',
                boxShadow: '0 2px 16px 0 rgba(0,0,0,0.10)',
                padding: `${2 + (pageMargins || 2) * 8}px ${2 + (pageMargins || 2) * 10}px`,
                position: 'relative',
            }}
        >
            {/* Personal Information Section using temp1 component */}
            <PersonalInformation
                personalInformation={personalInformation}
                image={image}
                templateId="temp3"
                sectionStyle={{
                    fontSize: baseFontSize,
                    fontFamily: fontStyle || 'Arial, sans-serif',
                    color: '#000',
                    spacing: sectionSpacing,
                    primaryColor: headingColor,
                    secondaryColor: dividerColor,
                    nameStyle: {
                        fontFamily: 'Georgia, serif',
                        fontSize: 28,
                        fontWeight: 700,
                        color: '#000',
                        letterSpacing: 1,
                        textAlign: 'center',
                        marginBottom: 6
                    },
                    jobTitleStyle: {
                        fontSize: 16,
                        color: '#000',
                        fontWeight: 400,
                        textAlign: 'center',
                        marginBottom: 16
                    }
                }}
                onImageUpload={handleImageChange}
                onImageClick={handleImageClick}
                fileInputRef={fileInputRef}
            />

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
                    <div>
                        {/* <SectionHeading>Summary</SectionHeading> */}
                        <Summary
                            templateId="temp3"
                            ref={summaryRef}
                            summaryText={summaryText}
                            sectionNames={sectionNames}
                            originalData={originalData}
                            // sectionStyle={{
                            //     fontSize: baseFontSize,
                            //     fontFamily: bodyFont,
                            //     color: '#444',
                            //     lineHeight: 1.6,
                            //     spacing: sectionSpacing,
                            //     primaryColor: headingColor,
                            //     secondaryColor: dividerColor,
                            //     headingVisible: false, // Hide default heading since we use SectionHeading
                            //     backgroundColor: 'transparent',
                            // }}
                            sectionStyle={{
                                fontSize: baseFontSize,
                                fontFamily: fontStyle || 'Arial, sans-serif',
                                color: '#333',
                                spacing: sectionSpacing,
                            }}
                        />
                    </div>
                </SectionWrapper>
            )}

            {/* Skills Section */}
            {skillsList && (
                <SectionWrapper
                    sectionKey="skills"
                    spacing={sectionSpacing}
                    childRef={skillsRef}
                    toolbar={{
                        add: (e) => {
                            e.stopPropagation();
                            const comp = skillsRef.current;
                            comp && comp.addEntry && comp.addEntry();
                        },
                        delete: (e) => {
                            e.stopPropagation();
                            const comp = skillsRef.current;
                            comp && comp.deleteEntry && comp.deleteEntry();
                        },
                        moveUp: (e) => {
                            e.stopPropagation();
                            const comp = skillsRef.current;
                            comp && comp.moveUp && comp.moveUp();
                        },
                        moveDown: (e) => {
                            e.stopPropagation();
                            const comp = skillsRef.current;
                            comp && comp.moveDown && comp.moveDown();
                        },
                    }}
                >
                    <div>
                        <Skills
                            templateId="temp3"
                            ref={skillsRef}
                            skillsList={skillsList}
                            sectionNames={sectionNames}
                            sectionStyle={{
                                fontSize: baseFontSize,
                                fontFamily: bodyFont,
                                color: '#444',
                                lineHeight: 1.6,
                                spacing: sectionSpacing,
                                primaryColor: headingColor,
                                secondaryColor: dividerColor,
                                backgroundColor: 'transparent',
                            }}
                        />
                    </div>
                </SectionWrapper>
            )}

            {/* Horizontal Divider */}
            {/* <Divider /> */}

            {/* Professional Experience Section */}
            {experienceList && (
                <SectionWrapper
                    sectionKey="experience"
                    spacing={sectionSpacing}
                    childRef={experienceRef}
                    toolbar={{
                        add: (e) => {
                            e.stopPropagation();
                            const comp = experienceRef.current;
                            comp && comp.addEntry && comp.addEntry();
                        },
                        delete: (e) => {
                            e.stopPropagation();
                            const comp = experienceRef.current;
                            comp && comp.deleteEntry && comp.deleteEntry();
                        },
                        moveUp: (e) => {
                            e.stopPropagation();
                            const comp = experienceRef.current;
                            comp && comp.moveUp && comp.moveUp();
                        },
                        moveDown: (e) => {
                            e.stopPropagation();
                            const comp = experienceRef.current;
                            comp && comp.moveDown && comp.moveDown();
                        },
                        settingsOptions: [
                            { key: 'showPosition', label: 'Position' },
                            { key: 'showCompany', label: 'Company' },
                            { key: 'showLocation', label: 'Location' },
                            { key: 'showDates', label: 'Dates' },
                            { key: 'showResponsibilities', label: 'Responsibilities' },
                            { key: 'showAchievements', label: 'Achievements' },
                        ],
                        onSettingsChange: (nextSettings) => {
                            const comp = experienceRef.current;
                            comp && comp.handleToggleSetting && comp.handleToggleSetting(nextSettings);
                        },
                        initialSettingsValues: {
                            showPosition: resumeData?.experienceSectionSettings?.showPosition !== false,
                            showCompany: resumeData?.experienceSectionSettings?.showCompany !== false,
                            showLocation: resumeData?.experienceSectionSettings?.showLocation !== false,
                            showDates: resumeData?.experienceSectionSettings?.showDates !== false,
                            showResponsibilities: resumeData?.experienceSectionSettings?.showResponsibilities !== false,
                            showAchievements: resumeData?.experienceSectionSettings?.showAchievements !== false,
                        },
                    }}
                >
                    <div>
                        <Experience
                            templateId="temp3"
                            ref={experienceRef}
                            experienceList={experienceList}
                            sectionNames={sectionNames}
                            sectionStyle={{
                                fontSize: baseFontSize,
                                color: '#222',
                                fontFamily: fontStyle || 'Arial, sans-serif',
                                primaryColor: headingColor,
                                secondaryColor: dividerColor,
                                spacing: sectionSpacing,
                            }}
                        />
                    </div>
                </SectionWrapper>
            )}
            {/* Education Section */}
            {educationList && (
                // <SectionWrapper
                //     sectionKey="education"
                //     spacing={sectionSpacing}
                //     childRef={educationRef}
                //     toolbar={{
                //         add: (e) => {
                //             e.stopPropagation();
                //             const comp = educationRef.current;
                //             comp && comp.addEntry && comp.addEntry();
                //         },
                //         delete: (e) => {
                //             e.stopPropagation();
                //             const comp = educationRef.current;
                //             comp && comp.deleteEntry && comp.deleteEntry();
                //         },
                //         moveUp: (e) => {
                //             e.stopPropagation();
                //             const comp = educationRef.current;
                //             comp && comp.moveUp && comp.moveUp();
                //         },
                //         moveDown: (e) => {
                //             e.stopPropagation();
                //             const comp = educationRef.current;
                //             comp && comp.moveDown && comp.moveDown();
                //         },
                //     }}
                // >
                <Education
                    ref={educationRef}
                    educationList={educationList}
                    templateId="temp3"
                    sectionNames={sectionNames}
                    originalData={originalData}
                    sectionStyle={{
                        fontSize: baseFontSize,
                        fontFamily: fontStyle || 'Arial, sans-serif',
                        primaryColor: headingColor,
                        secondaryColor: dividerColor,
                        spacing: sectionSpacing,
                    }}
                />
                // </SectionWrapper>
            )}

            {/* Projects Section */}
            {projectsList && (
                <Projects
                    ref={projectsRef}
                    projectsList={projectsList}
                    templateId="temp3"
                    sectionNames={sectionNames}
                    sectionStyle={{
                        fontSize: baseFontSize,
                        fontFamily: bodyFont,
                        primaryColor: headingColor,
                        secondaryColor: dividerColor,
                        spacing: sectionSpacing,
                    }}
                />
            )}

            {/* Certifications Section */}
            {certificationsList && (
                <Certifications
                    ref={certificationsRef}
                    certificationsList={certificationsList}
                    templateId="temp3"
                    sectionNames={sectionNames}
                    sectionStyle={{
                        fontSize: baseFontSize,
                        fontFamily: fontStyle || 'Arial, sans-serif',
                        primaryColor: headingColor,
                        secondaryColor: dividerColor,
                        spacing: sectionSpacing,
                    }}
                />
            )}

            {/* Awards Section */}
            {awardsList !== null && (
                <Awards
                    ref={awardsRef}
                    awards={awardsList}
                    templateId="temp3"
                    sectionNames={sectionNames}
                    sectionStyle={{
                        fontSize: baseFontSize,
                        fontFamily: bodyFont,
                        primaryColor: headingColor,
                        secondaryColor: dividerColor,
                        spacing: sectionSpacing,
                    }}
                />
            )}

            {/* Interests Section */}
            {interestsList && (
                <SectionWrapper
                    sectionKey="interests"
                    spacing={sectionSpacing}
                    childRef={interestsRef}
                    toolbar={{
                        add: (e) => {
                            e.stopPropagation();
                            const comp = interestsRef.current;
                            comp && comp.addEntry && comp.addEntry();
                        },
                        delete: (e) => {
                            e.stopPropagation();
                            const comp = interestsRef.current;
                            comp && comp.deleteEntry && comp.deleteEntry();
                        },
                        moveUp: (e) => {
                            e.stopPropagation();
                            const comp = interestsRef.current;
                            comp && comp.moveUp && comp.moveUp();
                        },
                        moveDown: (e) => {
                            e.stopPropagation();
                            const comp = interestsRef.current;
                            comp && comp.moveDown && comp.moveDown();
                        },
                    }}
                >
                    <Interests
                        templateId="temp3"
                        ref={interestsRef}
                        interestsList={interestsList}
                        sectionNames={sectionNames}
                        sectionStyle={{
                            fontSize: baseFontSize,
                            fontFamily: bodyFont,
                            primaryColor: headingColor,
                            secondaryColor: dividerColor,
                            spacing: sectionSpacing,
                        }}
                    />
                </SectionWrapper>
            )}

            {/* Languages Section */}
            {languages && (
                <SectionWrapper
                    sectionKey="languages"
                    spacing={sectionSpacing}
                    childRef={languagesRef}
                    toolbar={{
                        add: (e) => {
                            e.stopPropagation();
                            const comp = languagesRef.current;
                            comp && comp.addEntry && comp.addEntry();
                        },
                        delete: (e) => {
                            e.stopPropagation();
                            const comp = languagesRef.current;
                            comp && comp.deleteEntry && comp.deleteEntry();
                        },
                        moveUp: (e) => {
                            e.stopPropagation();
                            const comp = languagesRef.current;
                            comp && comp.moveUp && comp.moveUp();
                        },
                        moveDown: (e) => {
                            e.stopPropagation();
                            const comp = languagesRef.current;
                            comp && comp.moveDown && comp.moveDown();
                        },
                    }}
                >
                    <Languages
                        templateId="temp3"
                        ref={languagesRef}
                        languages={languages}
                        sectionNames={sectionNames}
                        sectionStyle={{
                            fontSize: baseFontSize,
                            fontFamily: bodyFont,
                            primaryColor: headingColor,
                            secondaryColor: dividerColor,
                            spacing: sectionSpacing,
                        }}
                    />
                </SectionWrapper>
            )}

            {/* Extracurricular Activities Section */}
            {extracurricularActivities && (
                <SectionWrapper
                    sectionKey="extracurricularActivities"
                    spacing={sectionSpacing}
                    childRef={extracurricularActivitiesRef}
                    toolbar={{
                        add: (e) => {
                            e.stopPropagation();
                            const comp = extracurricularActivitiesRef.current;
                            comp && comp.addEntry && comp.addEntry();
                        },
                        delete: (e) => {
                            e.stopPropagation();
                            const comp = extracurricularActivitiesRef.current;
                            comp && comp.deleteEntry && comp.deleteEntry();
                        },
                        moveUp: (e) => {
                            e.stopPropagation();
                            const comp = extracurricularActivitiesRef.current;
                            comp && comp.moveUp && comp.moveUp();
                        },
                        moveDown: (e) => {
                            e.stopPropagation();
                            const comp = extracurricularActivitiesRef.current;
                            comp && comp.moveDown && comp.moveDown();
                        },
                    }}
                >
                    <ExtracurricularActivities
                        ref={extracurricularActivitiesRef}
                        extracurricularActivities={extracurricularActivities}
                        sectionNames={sectionNames}
                        templateId="temp3"
                        sectionStyle={{
                            fontSize: baseFontSize,
                            fontFamily: bodyFont,
                            primaryColor: headingColor,
                            secondaryColor: dividerColor,
                            spacing: sectionSpacing,
                        }}
                    />
                </SectionWrapper>
            )}

            {/* Social Works Section */}
            {socialWorks && (
                <SectionWrapper
                    sectionKey="socialWorks"
                    spacing={sectionSpacing}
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
                        templateId="temp3"
                        ref={socialWorksRef}
                        socialWorks={socialWorks}
                        sectionNames={sectionNames}
                        sectionStyle={{
                            fontSize: baseFontSize,
                            fontFamily: bodyFont,
                            primaryColor: headingColor,
                            secondaryColor: dividerColor,
                            spacing: sectionSpacing,
                        }}
                    />
                </SectionWrapper>
            )}

            {/* References Section */}
            {referencesList && (
                <References
                    ref={referencesRef}
                    references={referencesList}
                    templateId="temp3"
                    sectionNames={sectionNames}
                    sectionStyle={{
                        fontSize: baseFontSize,
                        fontFamily: bodyFont,
                        primaryColor: headingColor,
                        secondaryColor: dividerColor,
                        spacing: sectionSpacing,
                    }}
                />
            )}
        </div>
    );
}

export default Temp3;
