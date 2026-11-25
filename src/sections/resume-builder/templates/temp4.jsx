import React, { useRef, useState } from 'react';
import { mapResumeData } from '../utils/data';
import Summary from './temp4/Summary';
import Skills from './temp4/Skills';
import Experience from './temp4/Experience';
import Education from './temp4/Education';
import Interests from './temp4/Interests';
import Projects from './temp4/Projects';
import Awards from './temp4/Awards';
import References from './temp4/References';
import Languages from './temp4/Languages';
import ExtracurricularActivities from './temp4/ExtracurricularActivities';
import SocialWorks from './temp4/SocialWorks';
import PersonalInformation from './temp4/PersonalInformation';
import ImageSection from './sections/image';
import Certifications from './temp4/Certifications';
import { getSectionWrapperStyle } from '../utils/sectionWrapperStyle';
import SectionWrapper from '../components/SectionWrapper';
import { useSelector } from 'react-redux';
import { useResumeData } from '../context/ResumeContext';
import { logger } from 'src/utils/logger';

const API_KEY = import.meta.env.VITE_API_BASE_URL;

function Temp4({ design, resumeSettings = {}, data }) {
    const { token } = useSelector((store) => store.AuthReducer);
    const resumeData = data && typeof data === 'object' ? data : {};
    const { selectedSection, setSelectedSection, updateImage } = useResumeData();
    const [uploadingImage, setUploadingImage] = useState(false);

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

    // Colors and fonts based on the attached image
    const mainBlue = '#23408e';
    const headingBg = mainBlue;
    const headingColor = '#fff';
    const sectionTitleColor = mainBlue;
    const borderColor = '#e0e0e0';
    const nameFont = 'Montserrat, Arial, sans-serif';
    const bodyFont = 'Inter, Arial, sans-serif';
    const baseFontSize = 12 + ((design?.fontSize || designPanelConfig?.fontSize || 3) - 3) * 2;
    // const sectionSpacing = 8 + ((design?.sectionSpacing || designPanelConfig?.sectionSpacing || 3) - 1) * 12;
    const sectionSpacing = 0;
    const pageMargins = design?.pageMargins || designPanelConfig?.pageMargins || 2;
    const fontStyle = design?.fontStyle || designPanelConfig?.fontStyle || 'Arial, sans-serif';
    const pageWidth = 650;

    // If resumeData is empty (null, undefined, or an empty object), only show PersonalInformation with novalue
    const isEmptyResume = !resumeData || (typeof resumeData === 'object' && Object.keys(resumeData).length === 0);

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
    const workRef = useRef(null);
    const certificationsRef = useRef(null);
    const extracurricularActivitiesRef = useRef(null);
    const interestsRef = useRef(null);
    const referencesRef = useRef(null);

    // Image upload logic
    const fileInputRef = useRef();

    const handleImageClick = (e) => {
        e?.stopPropagation();
        fileInputRef.current?.click();
    };

    const handleImageChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        try {
            setUploadingImage(true);
            const formData = new FormData();
            formData.append('files', file);

            const response = await fetch(`${API_KEY}/upload-files/`, {
                method: 'POST',
                body: formData,
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const result = await response.json();
            if (result?.res_blob_url) {
                await updateImage(result.res_blob_url);
            }
        } catch (err) {
            logger.error('Image upload failed', err);
        } finally {
            setUploadingImage(false);
        }
    };

    const handleRemoveImage = (e) => {
        e?.stopPropagation();
        updateImage(null);
    };

    // Components now handle their own styling internally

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
                borderRadius: 0,
                position: 'relative',
                border: '2px solid #2ca58d',
            }}
        >
            {/* Top Row: Image and Profile Info */}
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 24 }}>
                {/* Image Section using ImageSection component, square shape */}
                <div style={{ width: 160, height: 160, borderRadius: 0, overflow: 'hidden', boxShadow: '0 2px 8px rgba(35,64,142,0.10)', marginRight: 32, background: mainBlue, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }} onClick={handleImageClick}>
                    <ImageSection
                        imageUrl={image}
                        firstName={personalInformation?.firstName || ''}
                        lastName={personalInformation?.lastName || ''}
                        sectionStyle={{ width: 160, height: 160, primaryColor: mainBlue }}
                        handleRemoveImage={handleRemoveImage}
                        uploading={uploadingImage}
                    />
                    <input
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        ref={fileInputRef}
                        onChange={handleImageChange}
                    />
                </div>
                {/* Profile Info */}
                <PersonalInformation
                    ref={personalInformationRef}
                    personalInformation={personalInformation}
                    templateId="temp4"
                    sectionNames={sectionNames}
                    originalData={originalData}
                    sectionStyle={{
                        fontSize: baseFontSize,
                        fontFamily: fontStyle || 'Inter, Arial, sans-serif',
                        spacing: sectionSpacing,
                    }}
                />
            </div>

            {/* Summary */}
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
                        templateId="temp4"
                        ref={summaryRef}
                        summaryText={summaryText}
                        sectionNames={sectionNames}
                        originalData={originalData}
                        sectionStyle={{
                            fontSize: baseFontSize,
                            fontFamily: fontStyle || 'Inter, Arial, sans-serif',
                            color: '#222',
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
                    <Experience
                        templateId="temp4"
                        ref={experienceRef}
                        experienceList={experienceList}
                        sectionNames={sectionNames}
                        sectionStyle={{
                            fontSize: baseFontSize,
                            color: '#222',
                            fontFamily: fontStyle || 'Inter, Arial, sans-serif',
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
                        templateId="temp4"
                        sectionNames={sectionNames}
                        sectionStyle={{
                            fontSize: baseFontSize,
                            fontFamily: fontStyle || 'Inter, Arial, sans-serif',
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
                        templateId="temp4"
                        ref={skillsRef}
                        skillsList={skillsList}
                        sectionNames={sectionNames}
                        sectionStyle={{
                            fontSize: baseFontSize,
                            fontFamily: fontStyle || 'Inter, Arial, sans-serif',
                            color: '#222',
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
                        templateId="temp4"
                        sectionNames={sectionNames}
                        sectionStyle={{
                            fontSize: baseFontSize,
                            fontFamily: fontStyle || 'Inter, Arial, sans-serif',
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
                        templateId="temp4"
                        sectionNames={sectionNames}
                        sectionStyle={{
                            fontSize: baseFontSize,
                            fontFamily: fontStyle || 'Inter, Arial, sans-serif',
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
                        templateId="temp4"
                        ref={languagesRef}
                        languages={languages}
                        sectionNames={sectionNames}
                        sectionStyle={{
                            fontSize: baseFontSize,
                            fontFamily: fontStyle || 'Inter, Arial, sans-serif',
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
                        templateId="temp4"
                        ref={awardsRef}
                        awards={awardsList}
                        sectionNames={sectionNames}
                        sectionStyle={{
                            fontSize: baseFontSize,
                            fontFamily: fontStyle || 'Inter, Arial, sans-serif',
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
                        templateId="temp4"
                        ref={interestsRef}
                        interestsList={interestsList}
                        sectionNames={sectionNames}
                        sectionStyle={{
                            fontSize: baseFontSize,
                            fontFamily: fontStyle || 'Inter, Arial, sans-serif',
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
                        templateId="temp4"
                        sectionStyle={{
                            fontSize: baseFontSize,
                            fontFamily: fontStyle || 'Inter, Arial, sans-serif',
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
                        templateId="temp4"
                        ref={socialWorksRef}
                        socialWorks={socialWorks}
                        sectionNames={sectionNames}
                        sectionStyle={{
                            fontSize: baseFontSize,
                            fontFamily: fontStyle || 'Inter, Arial, sans-serif',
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
                        templateId="temp4"
                        sectionStyle={{
                            fontSize: baseFontSize,
                            fontFamily: fontStyle || 'Inter, Arial, sans-serif',
                            spacing: sectionSpacing,
                        }}
                    />
                </SectionWrapper>
            )}
        </div>
    );
}

export default Temp4;
