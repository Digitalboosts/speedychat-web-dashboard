import React, { useRef } from 'react';
import { mapResumeData } from '../utils/data';
import Summary from './temp6/Summary';
import Skills from './temp6/Skills';
import Experience from './temp6/Experience';
import Education from './temp6/Education';
import Interests from './temp6/Interests';
import Projects from './temp6/Projects';
import Awards from './temp6/Awards';
import References from './temp6/References';
import Languages from './temp6/Languages';
import ExtracurricularActivities from './temp6/ExtracurricularActivities';
import SocialWorks from './temp6/SocialWorks';
import PersonalInformation from './temp6/PersonalInformation';
import Certifications from './temp6/Certifications';
import { getSectionWrapperStyle } from '../utils/sectionWrapperStyle';
import SectionWrapper from '../components/SectionWrapper';
import { useResumeData } from '../context/ResumeContext';

function Temp6({ design, resumeSettings = {}, data }) {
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
                padding : '45px 45px',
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
                    templateId="temp6"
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
                        templateId="temp6"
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
                        templateId="temp6"
                        ref={skillsRef}
                        skillsList={skillsList}
                        sectionNames={sectionNames}
                        sectionStyle={{
                            fontSize: baseFontSize,
                            fontFamily: fontStyle || 'Arial, sans-serif',
                            color: '#333',
                            spacing: sectionSpacing,
                        }}
                    />
                </SectionWrapper>
            )}

            {/* Professional Experience Section */}
            {experienceList && (
                <SectionWrapper
                    sectionKey="experience"
                    spacing={sectionSpacing}
                    childRef={experienceRef}
                    toolbar={{
                        add: (e) => {
                            e.stopPropagation();
                            if (experienceRef.current && typeof experienceRef.current.addEntry === 'function') {
                                experienceRef.current.addEntry();
                            }
                        },
                        delete: (e) => {
                            e.stopPropagation();
                            if (experienceRef.current && typeof experienceRef.current.deleteEntry === 'function') {
                                experienceRef.current.deleteEntry();
                            }
                        },
                        moveUp: (e) => {
                            e.stopPropagation();
                            if (experienceRef.current && typeof experienceRef.current.moveUp === 'function') {
                                experienceRef.current.moveUp();
                            }
                        },
                        moveDown: (e) => {
                            e.stopPropagation();
                            if (experienceRef.current && typeof experienceRef.current.moveDown === 'function') {
                                experienceRef.current.moveDown();
                            }
                        },
                    }}
                >
                    <Experience
                        ref={experienceRef}
                        experienceList={experienceList}
                        templateId="temp6"
                        sectionNames={sectionNames}
                        sectionStyle={{
                            fontSize: baseFontSize,
                            color: '#333',
                            fontFamily: fontStyle || 'Arial, sans-serif',
                            spacing: sectionSpacing,
                        }}
                    />
                </SectionWrapper>
            )}

            {/* Education Section */}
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
                    <Education
                        ref={educationRef}
                        educationList={educationList}
                        templateId="temp6"
                        sectionNames={sectionNames}
                        sectionStyle={{
                            fontSize: baseFontSize,
                            fontFamily: fontStyle || 'Arial, sans-serif',
                            spacing: sectionSpacing,
                        }}
                    />
                </SectionWrapper>
            )}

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
                        templateId="temp6"
                        sectionNames={sectionNames}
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
                    }}
                >
                    <Certifications
                        ref={certificationsRef}
                        certificationsList={certificationsList}
                        templateId="temp6"
                        sectionNames={sectionNames}
                        sectionStyle={{
                            fontSize: baseFontSize,
                            fontFamily: fontStyle || 'Arial, sans-serif',
                            spacing: sectionSpacing,
                        }}
                    />
                </SectionWrapper>
            )}

            {/* Awards Section */}
            {awardsList !== null && (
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
                        templateId="temp6"
                        ref={awardsRef}
                        awards={awardsList}
                        sectionNames={sectionNames}
                        sectionStyle={{
                            fontSize: baseFontSize,
                            fontFamily: fontStyle || 'Arial, sans-serif',
                            spacing: sectionSpacing,
                        }}
                    />
                </SectionWrapper>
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
                        templateId="temp6"
                        ref={interestsRef}
                        interestsList={interestsList}
                        sectionNames={sectionNames}
                        sectionStyle={{
                            fontSize: baseFontSize,
                            fontFamily: fontStyle || 'Arial, sans-serif',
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
                        templateId="temp6"
                        ref={languagesRef}
                        languages={languages}
                        sectionNames={sectionNames}
                        sectionStyle={{
                            fontSize: baseFontSize,
                            fontFamily: fontStyle || 'Arial, sans-serif',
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
                        templateId="temp6"
                        sectionStyle={{
                            fontSize: baseFontSize,
                            fontFamily: fontStyle || 'Arial, sans-serif',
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
                        templateId="temp6"
                        ref={socialWorksRef}
                        socialWorks={socialWorks}
                        sectionNames={sectionNames}
                        sectionStyle={{
                            fontSize: baseFontSize,
                            fontFamily: fontStyle || 'Arial, sans-serif',
                            spacing: sectionSpacing,
                        }}
                    />
                </SectionWrapper>
            )}

            {/* References Section */}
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
                    }}
                >
                    <References
                        ref={referencesRef}
                        references={referencesList}
                        sectionNames={sectionNames}
                        templateId="temp6"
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

export default Temp6;