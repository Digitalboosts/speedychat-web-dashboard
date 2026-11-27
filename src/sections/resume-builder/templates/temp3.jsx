import React, { useRef } from 'react';
import { mapResumeData } from '../utils/data';
import Summary from './sections/summary';
import Skills from './sections/skills';
import Experience from './sections/experience';
import Education from './sections/education';
import Interests from './sections/interests';
import Projects from './sections/projects';
import Awards from './sections/awards';
import References from './sections/references';
import Languages from './sections/languages';
import ExtracurricularActivities from './sections/extracurricularActivities';
import SocialWorks from './sections/socialWorks';
import { resumeTemplateStyles } from '../utils/resumeTemplateStyles';
import { useResumeData } from '../context/ResumeContext';
import PersonalInformation from './sections/personalInformation';
import ImageSection from './sections/image';
import Certifications from './sections/certifications';
import { getSectionWrapperStyle } from '../utils/sectionWrapperStyle';
import SectionWrapper from '../components/SectionWrapper';
import { useSelector } from 'react-redux';
import { logger } from 'src/utils/logger';

function Temp3({ design, resumeSettings = {}, data }) {
    // const { resumeData, selectedSection, setSelectedSection } = useResumeData();
    const { token } = useSelector((store) => store.AuthReducer);
    const resumeData = data && typeof data === 'object' ? data : {};
    const { selectedSection, setSelectedSection, updateImage } = useResumeData();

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
    const accentGreen = '#2ca58d';
    const headingColor = accentGreen;
    const dividerColor = accentGreen;
    const nameFont = 'Georgia, serif';
    const bodyFont = 'Inter, Arial, sans-serif';
    const pageWidth = 650;

    // Extract design values with defaults from designPanelConfig or design prop
    const layout = design?.columnLayout || designPanelConfig?.columnLayout || 1;
    const primary =
        design?.color?.primary || design?.color || designPanelConfig?.color?.primary || '#70bfffff';
    const secondary = design?.color?.secondary || designPanelConfig?.color?.secondary || '#23395d';
    const baseFontSize = 12 + ((design?.fontSize || designPanelConfig?.fontSize || 3) - 3) * 2;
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

    // Helper for contact row
    const ContactRow = ({ phone, email, address }) => (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 48,
            fontSize: baseFontSize,
            color: accentGreen,
            marginBottom: 18,
            marginTop: 8,
            fontWeight: 500,
        }}>
            {phone && <span>{phone}</span>}
            {email && <span>{email}</span>}
            {address && <span>{address}</span>}
        </div>
    );


    // Main layout
    return (
        <div
            onClick={handleDeselectAll}
            style={{
                width: 938,
                fontFamily: bodyFont,
                fontSize: baseFontSize,
                background: '#fff',
                minHeight: 1000,
                margin: '0 auto',
                boxShadow: '0 2px 16px 0 rgba(0,0,0,0.10)',
                padding: '40px 48px',
                borderRadius: 8,
                position: 'relative',
                border: '2px solid #2ca58d',
            }}
        >
            {/* Name and Title */}
            <div style={{ textAlign: 'center', marginBottom: 8 }}>
                <div style={{ fontFamily: nameFont, fontWeight: 700, fontSize: 32, color: '#222', letterSpacing: 1 }}>{personalInformation?.firstName || ''} {personalInformation?.lastName || ''}</div>
                <div style={{ fontSize: 18, color: accentGreen, fontWeight: 600, marginTop: 2 }}>{personalInformation?.jobTitle || ''}</div>
            </div>

            {/* Summary Section - Only show if summary exists */}
            {summaryText !== null && (
                <Summary
                    ref={summaryRef}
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
            )}
            {/* Always show Personal Information, pass novalue if empty */}
            {/* Personal Information section (editable, like Temp1) */}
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
                }}
            >
                <PersonalInformation
                    ref={personalInformationRef}
                    personalInformation={isEmptyResume ? { novalue: true } : personalInformation}
                    sectionNames={sectionNames}
                    originalData={originalData}
                    sectionStyle={{
                        backgroundColor: '#f9f9f9',
                        color: accentGreen,
                        fontSize: baseFontSize,
                        spacing: sectionSpacing,
                        border: `1px solid ${accentGreen}`,
                        borderRadius: 8,
                        primaryColor: primary,
                        // Add any other styles specific to Temp3
                    }}
                />
            </SectionWrapper>
            {/* Education */}
            {educationList && (
                <SectionWrapper
                    sectionKey="education"
                    spacing={sectionSpacing}
                    childRef={educationRef}
                    toolbar={{
                        add: (e) => {
                            e.stopPropagation();
                            const comp = educationRef.current;
                            comp && comp.addEntry && comp.addEntry();
                        },
                        delete: (e) => {
                            e.stopPropagation();
                            const comp = educationRef.current;
                            comp && comp.deleteEntry && comp.deleteEntry();
                        },
                        moveUp: (e) => {
                            e.stopPropagation();
                            const comp = educationRef.current;
                            comp && comp.moveUp && comp.moveUp();
                        },
                        moveDown: (e) => {
                            e.stopPropagation();
                            const comp = educationRef.current;
                            comp && comp.moveDown && comp.moveDown();
                        },
                    }}
                >
                    <div>
                        <SectionHeading>Education</SectionHeading>
                        <Education
                            ref={educationRef}
                            educationList={educationList}
                            sectionNames={sectionNames}
                            originalData={originalData}
                            sectionStyle={{
                                fontSize: baseFontSize,
                                color: '#222',
                                marginBottom: 8,
                                fontWeight: 500,
                                primaryColor: primary,
                                secondaryColor: secondary,
                                spacing: sectionSpacing,
                            }}
                        />
                    </div>
                </SectionWrapper>
            )}
            {/* Research Experience */}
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
                    }}
                >
                    <div>
                        <SectionHeading>Research Experience</SectionHeading>
                        <Experience
                            ref={experienceRef}
                            experienceList={experienceList}
                            templateId="temp3"
                            sectionNames={sectionNames}
                            originalData={originalData}
                            sectionStyle={{
                                fontSize: baseFontSize,
                                color: '#222',
                                marginBottom: 8,
                                fontWeight: 500,
                                primaryColor: primary,
                                secondaryColor: secondary,
                                spacing: sectionSpacing,
                            }}
                        />
                    </div>
                </SectionWrapper>
            )}
            {/* Projects */}
            {projectsList && (
                <SectionWrapper
                    sectionKey="projects"
                    spacing={sectionSpacing}
                    childRef={projectsRef}
                    toolbar={{
                        add: (e) => {
                            e.stopPropagation();
                            const comp = projectsRef.current;
                            comp && comp.addEntry && comp.addEntry();
                        },
                        delete: (e) => {
                            e.stopPropagation();
                            const comp = projectsRef.current;
                            comp && comp.deleteEntry && comp.deleteEntry();
                        },
                        moveUp: (e) => {
                            e.stopPropagation();
                            const comp = projectsRef.current;
                            comp && comp.moveUp && comp.moveUp();
                        },
                        moveDown: (e) => {
                            e.stopPropagation();
                            const comp = projectsRef.current;
                            comp && comp.moveDown && comp.moveDown();
                        },
                    }}
                >
                    <div>
                        <SectionHeading>Projects</SectionHeading>
                        <Projects
                            ref={projectsRef}
                            projectsList={projectsList}
                            sectionNames={sectionNames}
                            originalData={originalData}
                            sectionStyle={{
                                fontSize: baseFontSize,
                                color: '#222',
                                marginBottom: 8,
                                fontWeight: 500,
                                primaryColor: primary,
                                secondaryColor: secondary,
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
                    <Skills
                        ref={skillsRef}
                        skillsList={skillsList}
                        sectionNames={sectionNames}
                        originalData={originalData}
                        templateId="temp3"
                        heading="KEY SKILLS"
                        sectionStyle={{
                            fontSize: baseFontSize,
                            color: '#222',
                            marginBottom: 8,
                            fontWeight: 500,
                            primaryColor: primary,
                            secondaryColor: secondary,
                            spacing: sectionSpacing,
                        }}
                    />
                </SectionWrapper>
            )}

            {/* Notable Awards */}
            {awardsList && (
                <SectionWrapper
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
                    <div>
                        <SectionHeading>Notable Awards</SectionHeading>
                        <Awards
                            ref={awardsRef}
                            awardsList={awardsList}
                            sectionNames={sectionNames}
                            originalData={originalData}
                            sectionStyle={{
                                fontSize: baseFontSize,
                                color: '#222',
                                marginBottom: 8,
                                fontWeight: 500,
                                primaryColor: primary,
                                secondaryColor: secondary,
                                spacing: sectionSpacing,
                            }}
                        />
                    </div>
                </SectionWrapper>
            )}

            {/* Certifications */}
            {certificationsList && (
                <SectionWrapper
                    sectionKey="certifications"
                    spacing={sectionSpacing}
                    childRef={certificationsRef}
                    toolbar={{
                        add: (e) => {
                            e.stopPropagation();
                            const comp = certificationsRef.current;
                            comp && comp.addEntry && comp.addEntry();
                        },
                        delete: (e) => {
                            e.stopPropagation();
                            const comp = certificationsRef.current;
                            comp && comp.deleteEntry && comp.deleteEntry();
                        },
                        moveUp: (e) => {
                            e.stopPropagation();
                            const comp = certificationsRef.current;
                            comp && comp.moveUp && comp.moveUp();
                        },
                        moveDown: (e) => {
                            e.stopPropagation();
                            const comp = certificationsRef.current;
                            comp && comp.moveDown && comp.moveDown();
                        },
                        settingsOptions: [
                            { key: 'showName', label: 'Name' },
                            { key: 'showAuthority', label: 'Authority' },
                            { key: 'showDate', label: 'Date' },
                            { key: 'showDescription', label: 'Description' },
                        ],
                    }}
                >
                    <div>
                        <SectionHeading>Certifications</SectionHeading>
                        <Certifications
                            ref={certificationsRef}
                            projectsList={certificationsList}
                            templateId="temp3"
                            sectionNames={sectionNames}
                            originalData={originalData}
                            sectionStyle={{
                                fontSize: baseFontSize,
                                color: '#222',
                                marginBottom: 8,
                                fontWeight: 500,
                                primaryColor: primary,
                                secondaryColor: secondary,
                                spacing: sectionSpacing,
                            }}
                        />
                    </div>
                </SectionWrapper>
            )}

            {/* Languages */}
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
                    <div>
                        <SectionHeading>Languages</SectionHeading>
                        <Languages
                            ref={languagesRef}
                            languages={languages}
                            sectionNames={sectionNames}
                            originalData={originalData}
                            sectionStyle={{
                                fontSize: baseFontSize,
                                color: '#222',
                                marginBottom: 8,
                                fontWeight: 500,
                                primaryColor: primary,
                                secondaryColor: secondary,
                                spacing: sectionSpacing,
                            }}
                        />
                    </div>
                </SectionWrapper>
            )}

            {/* Interests */}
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
                    <div>
                        <SectionHeading>Interests</SectionHeading>
                        <Interests
                            ref={interestsRef}
                            interestsList={interestsList}
                            sectionNames={sectionNames}
                            originalData={originalData}
                            sectionStyle={{
                                fontSize: baseFontSize,
                                color: '#222',
                                marginBottom: 8,
                                fontWeight: 500,
                                primaryColor: primary,
                                secondaryColor: secondary,
                                spacing: sectionSpacing,
                            }}
                        />
                    </div>
                </SectionWrapper>
            )}

            {/* Extracurricular Activities */}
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
                    <div>
                        <SectionHeading>Extracurricular Activities</SectionHeading>
                        <ExtracurricularActivities
                            ref={extracurricularActivitiesRef}
                            extracurricularActivities={extracurricularActivities}
                            sectionNames={sectionNames}
                            originalData={originalData}
                            templateId="temp3"
                            sectionStyle={{
                                fontSize: baseFontSize,
                                color: '#222',
                                marginBottom: 8,
                                fontWeight: 500,
                                primaryColor: primary,
                                secondaryColor: secondary,
                                spacing: sectionSpacing,
                            }}
                        />
                    </div>
                </SectionWrapper>
            )}

            {/* Social Works */}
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
                    <div>
                        <SectionHeading>Social Works</SectionHeading>
                        <SocialWorks
                            templateId="temp3"
                            ref={socialWorksRef}
                            socialWorks={socialWorks}
                            sectionNames={sectionNames}
                            originalData={originalData}
                            sectionStyle={{
                                fontSize: baseFontSize,
                                color: '#222',
                                marginBottom: 8,
                                fontWeight: 500,
                                primaryColor: primary,
                                secondaryColor: secondary,
                                spacing: sectionSpacing,
                            }}
                        />
                    </div>
                </SectionWrapper>
            )}

            {/* References */}
            {referencesList && (
                <SectionWrapper
                    sectionKey="references"
                    spacing={sectionSpacing}
                    childRef={referencesRef}
                    toolbar={{
                        add: (e) => {
                            e.stopPropagation();
                            const comp = referencesRef.current;
                            comp && comp.addEntry && comp.addEntry();
                        },
                        delete: (e) => {
                            e.stopPropagation();
                            const comp = referencesRef.current;
                            comp && comp.deleteEntry && comp.deleteEntry();
                        },
                        moveUp: (e) => {
                            e.stopPropagation();
                            const comp = referencesRef.current;
                            comp && comp.moveUp && comp.moveUp();
                        },
                        moveDown: (e) => {
                            e.stopPropagation();
                            const comp = referencesRef.current;
                            comp && comp.moveDown && comp.moveDown();
                        },
                        settingsOptions: [
                            { key: 'showName', label: 'Name' },
                            { key: 'showPosition', label: 'Position' },
                            { key: 'showCompany', label: 'Company' },
                            { key: 'showContact', label: 'Contact' },
                        ],
                    }}
                >
                    <div>
                        <SectionHeading>References</SectionHeading>
                        <References
                            ref={referencesRef}
                            referencesList={referencesList}
                            sectionNames={sectionNames}
                            originalData={originalData}
                            sectionStyle={{
                                fontSize: baseFontSize,
                                color: '#222',
                                marginBottom: 8,
                                fontWeight: 500,
                                primaryColor: primary,
                                secondaryColor: secondary,
                                spacing: sectionSpacing,
                            }}
                        />
                    </div>
                </SectionWrapper>
            )}
        </div>
    );
}

export default Temp3;
