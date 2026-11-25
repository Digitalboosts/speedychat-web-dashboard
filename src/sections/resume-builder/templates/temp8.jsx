import React, { useRef } from 'react';
import { mapResumeData } from '../utils/data';
import Summary from './temp8/Summary';
import Skills from './temp8/Skills';
import Experience from './temp8/Experience';
import Education from './temp8/Education';
import Interests from './temp8/Interests';
import Projects from './temp8/Projects';
import Awards from './temp8/Awards';
import References from './temp8/References';
import Languages from './temp8/Languages';
import ExtracurricularActivities from './temp8/ExtracurricularActivities';
import SocialWorks from './temp8/SocialWorks';
import PersonalInformation from './temp8/PersonalInformation';
import Certifications from './temp8/Certifications';
import { getSectionWrapperStyle } from '../utils/sectionWrapperStyle';
import SectionWrapper from '../components/SectionWrapper';
import { useResumeData } from '../context/ResumeContext';

function Temp8({ design, resumeSettings = {}, data }) {
    const resumeData = data && typeof data === 'object' ? data : {};
    const { selectedSection, setSelectedSection, updateField } = useResumeData();

    const {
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
        referencesList,
        sectionNames,
        designPanelConfig,
        originalData,
    } = mapResumeData(resumeData);

    // Clean professional design settings
    const pageWidth = 850;
    const baseFontSize = 12 + ((design?.fontSize || designPanelConfig?.fontSize || 3) - 3) * 2;
    const sectionSpacing = 0;
    const pageMargins = design?.pageMargins || designPanelConfig?.pageMargins || 2;
    const fontStyle = design?.fontStyle || designPanelConfig?.fontStyle || 'Arial, sans-serif';

    // Wrapper style helper
    const sectionStyle = (key) => getSectionWrapperStyle(key, selectedSection, sectionSpacing);

    const handleSelect = (key, e) => {
        e?.stopPropagation();
        setSelectedSection(key === selectedSection ? null : key);
    };

    const handleDeselectAll = () => setSelectedSection(null);

    // Section refs
    const summaryRef = useRef(null);
    const awardsRef = useRef(null);
    const personalInformationRef = useRef(null);
    const skillsRef = useRef(null);
    const experienceRef = useRef(null);
    const educationRef = useRef(null);
    const projectsRef = useRef(null);
    const languagesRef = useRef(null);
    const socialWorksRef = useRef(null);
    const certificationsRef = useRef(null);
    const extracurricularActivitiesRef = useRef(null);
    const interestsRef = useRef(null);
    const referencesRef = useRef(null);

    return (
        <div
            onClick={handleDeselectAll}
            style={{
                width: pageWidth,
                fontFamily: fontStyle || 'Arial, sans-serif',
                fontSize: baseFontSize,
                background: '#fff',
                minHeight: 1200,
                margin: '0 auto',
                boxShadow: '0 2px 16px 0 rgba(0,0,0,0.10)',
                padding: '45px 45px',
                position: 'relative',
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
                        { key: 'showJobTitle', label: 'Job Title' },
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
                    templateId="temp8"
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

            {/* Two Column Layout for remaining sections */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 2fr',
                // gap: 40,
                // marginTop: 30
            }}>
                {/* Left Column */}
                <div>
                    {/* Education Section */}
                    <Education
                        ref={educationRef}
                        educationList={educationList}
                        sectionNames={sectionNames}
                        templateId="temp8"
                        originalData={originalData}
                        sectionStyle={{
                            fontSize: baseFontSize,
                            fontFamily: fontStyle || 'Arial, sans-serif',
                            spacing: sectionSpacing,
                        }}
                    />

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
                                templateId="temp8"
                                sectionStyle={{
                                    fontSize: baseFontSize,
                                    fontFamily: fontStyle || 'Arial, sans-serif',
                                    spacing: sectionSpacing,
                                }}
                            />
                        </SectionWrapper>
                    )}

                    {/* Certifications Section */}
                    {certificationsList && (
                        // <SectionWrapper
                        //     sectionKey="certifications"
                        //     spacing={sectionSpacing}
                        //     childRef={certificationsRef}
                        //     toolbar={{
                        //         add: (e) => {
                        //             e.stopPropagation();
                        //             const comp = certificationsRef.current;
                        //             comp && comp.addEntry && comp.addEntry();
                        //         },
                        //         delete: (e) => {
                        //             e.stopPropagation();
                        //             const comp = certificationsRef.current;
                        //             comp && comp.deleteEntry && comp.deleteEntry();
                        //         },
                        //         moveUp: (e) => {
                        //             e.stopPropagation();
                        //             const comp = certificationsRef.current;
                        //             comp && comp.moveUp && comp.moveUp();
                        //         },
                        //         moveDown: (e) => {
                        //             e.stopPropagation();
                        //             const comp = certificationsRef.current;
                        //             comp && comp.moveDown && comp.moveDown();
                        //         },
                        //     }}
                        // >
                        <Certifications
                            ref={certificationsRef}
                            certificationsList={certificationsList}
                            sectionNames={sectionNames}
                            templateId="temp8"
                            sectionStyle={{
                                fontSize: baseFontSize,
                                fontFamily: fontStyle || 'Arial, sans-serif',
                                spacing: sectionSpacing,
                            }}
                        />
                        // </SectionWrapper>
                    )}

                    {/* Languages Section */}
                    {languages && (
                        <Languages
                            ref={languagesRef}
                            languages={languages}
                            sectionNames={sectionNames}
                            templateId="temp8"
                            sectionStyle={{
                                fontSize: baseFontSize,
                                fontFamily: fontStyle || 'Arial, sans-serif',
                                spacing: sectionSpacing,
                            }}
                        />
                    )}
                </div>

                {/* Right Column */}
                <div>
                    {/* Summary Section (About Me) */}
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
                                templateId="temp8"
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
                    <Experience
                        ref={experienceRef}
                        experienceList={experienceList}
                        sectionNames={sectionNames}
                        templateId="temp8"
                        sectionStyle={{
                            fontSize: baseFontSize,
                            fontFamily: fontStyle || 'Arial, sans-serif',
                            spacing: sectionSpacing,
                        }}
                    />

                    {/* Projects Section */}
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
                            <Projects
                                ref={projectsRef}
                                projectsList={projectsList}
                                sectionNames={sectionNames}
                                templateId="temp8"
                                sectionStyle={{
                                    fontSize: baseFontSize,
                                    fontFamily: fontStyle || 'Arial, sans-serif',
                                    spacing: sectionSpacing,
                                }}
                            />
                        </SectionWrapper>
                    )}
                </div>
            </div>

            {/* Additional sections can be added here */}

            {/* Awards Section */}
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
                    }}
                >
                    <Awards
                        ref={awardsRef}
                        awards={awardsList}
                        sectionNames={sectionNames}
                        templateId="temp8"
                        sectionStyle={{
                            fontSize: baseFontSize,
                            fontFamily: fontStyle || 'Arial, sans-serif',
                            spacing: sectionSpacing,
                        }}
                    />
                </SectionWrapper>
            )}
        </div>
    );
}

export default Temp8;