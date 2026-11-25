import React, { useRef } from 'react';
import { mapResumeData } from '../utils/data';
import Summary from './temp9/Summary';
import Skills from './temp9/Skills';
import Experience from './temp9/Experience';
import Education from './temp9/Education';
import Interests from './temp9/Interests';
import Projects from './temp9/Projects';
import Awards from './temp9/Awards';
import References from './temp9/References';
import Languages from './temp9/Languages';
import ExtracurricularActivities from './temp9/ExtracurricularActivities';
import SocialWorks from './temp9/SocialWorks';
import PersonalInformation from './temp9/PersonalInformation';
import Certifications from './temp9/Certifications';
import { getSectionWrapperStyle } from '../utils/sectionWrapperStyle';
import SectionWrapper from '../components/SectionWrapper';
import { useResumeData } from '../context/ResumeContext';

function Temp9({ design, resumeSettings = {}, data }) {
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

    if (!resumeData) return null;

    return (
        <div
            style={{
                width: '210mm',
                margin: '0 auto',
                backgroundColor: '#ffffff',
                fontFamily: 'Arial, sans-serif',
                fontSize: '11px',
                lineHeight: 1.4,
                color: '#333',
                position: 'relative',
                padding: '40px',
                boxSizing: 'border-box',
                minHeight: '297mm',
                border: '2px solid #000',
            }}
        >
            {/* Personal Information - Always show */}
            <SectionWrapper
                sectionKey="personalInformation"
                templateId="temp9"
                showToolbar={true}
                toolbarPosition="top-right"
                canAddEntry={false}
                canMoveSection={false}
                canRemoveSection={false}
                canDuplicateSection={false}
            >
                <PersonalInformation
                    personalInformation={personalInformation}
                    sectionNames={sectionNames}
                    sectionStyle={sectionStyle('personalInformation')}
                    templateId="temp9"
                />
            </SectionWrapper>

            {/* Summary Section */}
            {summaryText && (
                <SectionWrapper
                    sectionKey="summary"
                    templateId="temp9"
                    showToolbar={true}
                    toolbarPosition="top-right"
                    canAddEntry={false}
                    canMoveSection={true}
                    canRemoveSection={true}
                    canDuplicateSection={false}
                >
                    <Summary
                        summary={summaryText}
                        sectionNames={sectionNames}
                        sectionStyle={sectionStyle('summary')}
                        templateId="temp9"
                    />
                </SectionWrapper>
            )}

            {/* Experience Section */}
            {experienceList && experienceList.length > 0 && (
                <SectionWrapper
                    sectionKey="experience"
                    templateId="temp9"
                    showToolbar={true}
                    toolbarPosition="top-right"
                    canAddEntry={true}
                    canMoveSection={true}
                    canRemoveSection={true}
                    canDuplicateSection={false}
                >
                    <Experience
                        experienceList={experienceList}
                        sectionNames={sectionNames}
                        sectionStyle={sectionStyle('experience')}
                        templateId="temp9"
                    />
                </SectionWrapper>
            )}

            {/* Education Section */}
            {educationList && educationList.length > 0 && (
                <SectionWrapper
                    sectionKey="education"
                    templateId="temp9"
                    showToolbar={true}
                    toolbarPosition="top-right"
                    canAddEntry={true}
                    canMoveSection={true}
                    canRemoveSection={true}
                    canDuplicateSection={false}
                >
                    <Education
                        educationList={educationList}
                        sectionNames={sectionNames}
                        sectionStyle={sectionStyle('education')}
                        templateId="temp9"
                    />
                </SectionWrapper>
            )}

            {/* Skills Section */}
            {skillsList && skillsList.length > 0 && (
                <SectionWrapper
                    sectionKey="skills"
                    templateId="temp9"
                    showToolbar={true}
                    toolbarPosition="top-right"
                    canAddEntry={true}
                    canMoveSection={true}
                    canRemoveSection={true}
                    canDuplicateSection={false}
                >
                    <Skills
                        skillsList={skillsList}
                        sectionNames={sectionNames}
                        sectionStyle={sectionStyle('skills')}
                        templateId="temp9"
                    />
                </SectionWrapper>
            )}

            {/* Projects Section */}
            {projectsList && projectsList.length > 0 && (
                <SectionWrapper
                    sectionKey="projects"
                    templateId="temp9"
                    showToolbar={true}
                    toolbarPosition="top-right"
                    canAddEntry={true}
                    canMoveSection={true}
                    canRemoveSection={true}
                    canDuplicateSection={false}
                >
                    <Projects
                        projectsList={projectsList}
                        sectionNames={sectionNames}
                        sectionStyle={sectionStyle('projects')}
                        templateId="temp9"
                    />
                </SectionWrapper>
            )}

            {/* Awards Section */}
            {awardsList && awardsList.length > 0 && (
                <SectionWrapper
                    sectionKey="awards"
                    templateId="temp9"
                    showToolbar={true}
                    toolbarPosition="top-right"
                    canAddEntry={true}
                    canMoveSection={true}
                    canRemoveSection={true}
                    canDuplicateSection={false}
                >
                    <Awards
                        awardsList={awardsList}
                        sectionNames={sectionNames}
                        sectionStyle={sectionStyle('awards')}
                        templateId="temp9"
                    />
                </SectionWrapper>
            )}

            {/* Certifications Section */}
            {certificationsList && certificationsList.length > 0 && (
                <SectionWrapper
                    sectionKey="certifications"
                    templateId="temp9"
                    showToolbar={true}
                    toolbarPosition="top-right"
                    canAddEntry={true}
                    canMoveSection={true}
                    canRemoveSection={true}
                    canDuplicateSection={false}
                >
                    <Certifications
                        certificationsList={certificationsList}
                        sectionNames={sectionNames}
                        sectionStyle={sectionStyle('certifications')}
                        templateId="temp9"
                    />
                </SectionWrapper>
            )}

            {/* Languages Section */}
            {languages && languages.length > 0 && (
                <SectionWrapper
                    sectionKey="languages"
                    templateId="temp9"
                    showToolbar={true}
                    toolbarPosition="top-right"
                    canAddEntry={true}
                    canMoveSection={true}
                    canRemoveSection={true}
                    canDuplicateSection={false}
                >
                    <Languages
                        languagesList={languages}
                        sectionNames={sectionNames}
                        sectionStyle={sectionStyle('languages')}
                        templateId="temp9"
                    />
                </SectionWrapper>
            )}

            {/* Interests Section */}
            {interestsList && interestsList.length > 0 && (
                <SectionWrapper
                    sectionKey="interests"
                    templateId="temp9"
                    showToolbar={true}
                    toolbarPosition="top-right"
                    canAddEntry={true}
                    canMoveSection={true}
                    canRemoveSection={true}
                    canDuplicateSection={false}
                >
                    <Interests
                        interestsList={interestsList}
                        sectionNames={sectionNames}
                        sectionStyle={sectionStyle('interests')}
                        templateId="temp9"
                    />
                </SectionWrapper>
            )}

            {/* Social Works Section */}
            {socialWorks && socialWorks.length > 0 && (
                <SectionWrapper
                    sectionKey="socialWorks"
                    templateId="temp9"
                    showToolbar={true}
                    toolbarPosition="top-right"
                    canAddEntry={true}
                    canMoveSection={true}
                    canRemoveSection={true}
                    canDuplicateSection={false}
                >
                    <SocialWorks
                        socialWorksList={socialWorks}
                        sectionNames={sectionNames}
                        sectionStyle={sectionStyle('socialWorks')}
                        templateId="temp9"
                    />
                </SectionWrapper>
            )}

            {/* Extracurricular Activities Section */}
            {extracurricularActivities && extracurricularActivities.length > 0 && (
                <SectionWrapper
                    sectionKey="extracurricularActivities"
                    templateId="temp9"
                    showToolbar={true}
                    toolbarPosition="top-right"
                    canAddEntry={true}
                    canMoveSection={true}
                    canRemoveSection={true}
                    canDuplicateSection={false}
                >
                    <ExtracurricularActivities
                        extracurricularActivitiesList={extracurricularActivities}
                        sectionNames={sectionNames}
                        sectionStyle={sectionStyle('extracurricularActivities')}
                        templateId="temp9"
                    />
                </SectionWrapper>
            )}

            {/* References Section */}
            {referencesList && referencesList.length > 0 && (
                <SectionWrapper
                    sectionKey="references"
                    templateId="temp9"
                    showToolbar={true}
                    toolbarPosition="top-right"
                    canAddEntry={true}
                    canMoveSection={true}
                    canRemoveSection={true}
                    canDuplicateSection={false}
                >
                    <References
                        referencesList={referencesList}
                        sectionNames={sectionNames}
                        sectionStyle={sectionStyle('references')}
                        templateId="temp9"
                    />
                </SectionWrapper>
            )}
        </div>
    );
}

export default Temp9;