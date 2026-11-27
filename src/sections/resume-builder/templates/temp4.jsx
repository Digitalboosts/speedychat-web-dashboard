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
import PersonalInformation from './sections/personalInformation';
import ImageSection from './sections/image';
import Certifications from './sections/certifications';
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
    const sectionSpacing = 8 + ((design?.sectionSpacing || designPanelConfig?.sectionSpacing || 3) - 1) * 12;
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
        }
    };

    // Helper for section headings
    const SectionHeading = ({ children }) => (
        <div style={{
            background: headingBg,
            color: headingColor,
            fontWeight: 700,
            fontSize: 16,
            padding: '6px 16px',
            borderRadius: 4,
            marginTop: 24,
            marginBottom: 12,
            letterSpacing: 0.5,
            textTransform: 'uppercase',
            width: 'fit-content',
            boxShadow: '0 1px 4px rgba(35,64,142,0.08)',
        }}>{children}</div>
    );

    // Helper for contact row
    const ContactRow = ({ address, phone, email, website }) => (
        <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 32,
            fontSize: baseFontSize,
            color: mainBlue,
            marginBottom: 8,
            marginTop: 8,
            fontWeight: 500,
        }}>
            {address && <span><b>Address:</b> {address}</span>}
            {phone && <span><b>Phone:</b> {phone}</span>}
            {email && <span><b>Email:</b> {email}</span>}
            {website && <span><b>Website:</b> {website}</span>}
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
                borderRadius: 0,
                position: 'relative',
                border: '2px solid #2ca58d',
            }}
        >
            {/* Top Row: Image and Profile Info */}
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 24 }}>
                {/* Image Section using ImageSection component, square shape */}
                <div style={{ width: 120, height: 120, borderRadius: 0, overflow: 'hidden', boxShadow: '0 2px 8px rgba(35,64,142,0.10)', marginRight: 32, background: '#f7fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }} onClick={handleImageClick}>
                    <ImageSection
                        imageUrl={image}
                        name={personalInformation?.firstName || personalInformation?.lastName || ''}
                        sectionStyle={{ width: '100%', height: '100%' }}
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
                <SectionWrapper
                    sectionKey="personalInformation"
                    sectionStyle={sectionStyle}
                    handleSelect={handleSelect}
                    selectedSection={selectedSection}
                    sectionRef={personalInformationRef}
                    sectionNames={sectionNames}
                    originalData={originalData}
                >
                    <PersonalInformation
                        ref={personalInformationRef}
                        personalInformation={personalInformation}
                        sectionNames={sectionNames}
                        originalData={originalData}
                        sectionStyle={{
                            layout: 'header',
                            nameFontSize: 28,
                            nameFontWeight: 700,
                            nameColor: mainBlue,
                            infoFontSize: baseFontSize,
                            infoColor: mainBlue,
                            backgroundColor: '#fff',
                            color: mainBlue,
                            spacing: sectionSpacing,
                            headingVisible: false,
                        }}
                    />
                </SectionWrapper>
            </div>

            {/* Summary */}
            {summaryText && (
                <SectionWrapper
                    sectionKey="summary"
                    sectionStyle={sectionStyle}
                    handleSelect={handleSelect}
                    selectedSection={selectedSection}
                    sectionRef={summaryRef}
                    sectionNames={sectionNames}
                    originalData={originalData}
                >
                    <Summary
                        ref={summaryRef}
                        summaryText={summaryText}
                        sectionNames={sectionNames}
                        originalData={originalData}
                        sectionStyle={{
                            background: '#f7fafc',
                            borderLeft: `4px solid ${mainBlue}`,
                            padding: '14px 18px',
                            fontSize: baseFontSize,
                            color: '#222',
                            marginBottom: 18,
                            fontStyle: 'italic',
                            boxShadow: '0 1px 4px rgba(35,64,142,0.07)',
                            primaryColor: mainBlue,
                            secondaryColor: headingColor,
                            spacing: sectionSpacing,
                        }}
                    />
                </SectionWrapper>
            )}

            {/* Work Experience */}
            {experienceList && (
                <SectionWrapper
                    sectionKey="experience"
                    sectionStyle={sectionStyle}
                    handleSelect={handleSelect}
                    selectedSection={selectedSection}
                    sectionRef={experienceRef}
                    sectionNames={sectionNames}
                    originalData={originalData}
                >
                    <SectionHeading>Work Experience</SectionHeading>
                    <Experience templateId="temp4" experienceList={experienceList} sectionNames={sectionNames} originalData={originalData} sectionStyle={{ fontSize: baseFontSize, color: '#222', marginBottom: 8, fontWeight: 500 }} />
                </SectionWrapper>
            )}

            {/* Education */}
            {educationList && (
                <SectionWrapper
                    sectionKey="education"
                    sectionStyle={sectionStyle}
                    handleSelect={handleSelect}
                    selectedSection={selectedSection}
                    sectionRef={educationRef}
                    sectionNames={sectionNames}
                    originalData={originalData}
                >
                    <SectionHeading>Education</SectionHeading>
                    <Education templateId="temp4" educationList={educationList} sectionNames={sectionNames} originalData={originalData} sectionStyle={{ fontSize: baseFontSize, color: '#222', marginBottom: 8, fontWeight: 500 }} />
                </SectionWrapper>
            )}

            {/* Skills */}
            {skillsList && (
                <SectionWrapper
                    sectionKey="skills"
                    sectionStyle={sectionStyle}
                    handleSelect={handleSelect}
                    selectedSection={selectedSection}
                    sectionRef={skillsRef}
                    sectionNames={sectionNames}
                    originalData={originalData}
                >
                    <Skills
                        skillsList={skillsList}
                        templateId="temp4"
                        sectionNames={sectionNames}
                        originalData={originalData}
                    />
                </SectionWrapper>
            )}

            {/* Projects */}
            {projectsList && (
                <SectionWrapper
                    sectionKey="projects"
                    sectionStyle={sectionStyle}
                    handleSelect={handleSelect}
                    selectedSection={selectedSection}
                    sectionRef={projectsRef}
                    sectionNames={sectionNames}
                    originalData={originalData}
                >
                    <SectionHeading>Projects</SectionHeading>
                    <Projects
                        projectsList={projectsList}
                        templateId="temp4"
                        sectionNames={sectionNames}
                        originalData={originalData}
                        sectionStyle={{ fontSize: baseFontSize, color: '#222', marginBottom: 8, fontWeight: 500 }}
                    />
                </SectionWrapper>
            )}

            {/* Certifications */}
            {certificationsList && (
                <SectionWrapper
                    sectionKey="certifications"
                    sectionStyle={sectionStyle}
                    handleSelect={handleSelect}
                    selectedSection={selectedSection}
                    sectionRef={certificationsRef}
                    sectionNames={sectionNames}
                    originalData={originalData}
                >
                    <SectionHeading>Certifications</SectionHeading>
                    <Certifications
                        certificationsList={certificationsList}
                        templateId="temp4"
                        sectionNames={sectionNames}
                        originalData={originalData}
                        sectionStyle={{ fontSize: baseFontSize, color: '#222', marginBottom: 8, fontWeight: 500 }}
                    />
                </SectionWrapper>
            )}

            {/* Languages */}
            {languages && (
                <SectionWrapper
                    sectionKey="languages"
                    sectionStyle={sectionStyle}
                    handleSelect={handleSelect}
                    selectedSection={selectedSection}
                    sectionRef={languagesRef}
                    sectionNames={sectionNames}
                    originalData={originalData}
                >
                    <SectionHeading>Languages</SectionHeading>
                    <Languages languages={languages} sectionNames={sectionNames} originalData={originalData} sectionStyle={{ fontSize: baseFontSize, color: '#222', marginBottom: 8, fontWeight: 500 }} />
                </SectionWrapper>
            )}

            {/* Awards */}
            {awardsList && (
                <SectionWrapper
                    sectionKey="awards"
                    sectionStyle={sectionStyle}
                    handleSelect={handleSelect}
                    selectedSection={selectedSection}
                    sectionRef={awardsRef}
                    sectionNames={sectionNames}
                    originalData={originalData}
                >
                    <SectionHeading>Awards</SectionHeading>
                    <Awards awardsList={awardsList} sectionNames={sectionNames} originalData={originalData} sectionStyle={{ fontSize: baseFontSize, color: '#222', marginBottom: 8, fontWeight: 500 }} />
                </SectionWrapper>
            )}

            {/* Interests */}
            {interestsList && (
                <SectionWrapper
                    sectionKey="interests"
                    sectionStyle={sectionStyle}
                    handleSelect={handleSelect}
                    selectedSection={selectedSection}
                    sectionRef={interestsRef}
                    sectionNames={sectionNames}
                    originalData={originalData}
                >
                    <SectionHeading>Interests</SectionHeading>
                    <Interests interestsList={interestsList} sectionNames={sectionNames} originalData={originalData} sectionStyle={{ fontSize: baseFontSize, color: '#222', marginBottom: 8, fontWeight: 500 }} />
                </SectionWrapper>
            )}

            {/* Extracurricular Activities */}
            {extracurricularActivities && (
                <SectionWrapper
                    sectionKey="extracurricularActivities"
                    sectionStyle={sectionStyle}
                    handleSelect={handleSelect}
                    selectedSection={selectedSection}
                    sectionRef={extracurricularActivitiesRef}
                    sectionNames={sectionNames}
                    originalData={originalData}
                >
                    <SectionHeading>Extracurricular Activities</SectionHeading>
                    <ExtracurricularActivities extracurricularActivities={extracurricularActivities} sectionNames={sectionNames} originalData={originalData} templateId="temp4" sectionStyle={{ fontSize: baseFontSize, color: '#222', marginBottom: 8, fontWeight: 500 }} />
                </SectionWrapper>
            )}

            {/* Social Works */}
            {socialWorks && (
                <SectionWrapper
                    sectionKey="socialWorks"
                    sectionStyle={sectionStyle}
                    handleSelect={handleSelect}
                    selectedSection={selectedSection}
                    sectionRef={socialWorksRef}
                    sectionNames={sectionNames}
                    originalData={originalData}
                >
                    <SectionHeading>Social Works</SectionHeading>
                    <SocialWorks templateId="temp4" socialWorks={socialWorks} sectionNames={sectionNames} originalData={originalData} sectionStyle={{ fontSize: baseFontSize, color: '#222', marginBottom: 8, fontWeight: 500 }} />
                </SectionWrapper>
            )}

            {/* References */}
            {referencesList && (
                <SectionWrapper
                    sectionKey="references"
                    sectionStyle={sectionStyle}
                    handleSelect={handleSelect}
                    selectedSection={selectedSection}
                    sectionRef={referencesRef}
                    sectionNames={sectionNames}
                    originalData={originalData}
                >
                    <SectionHeading>References</SectionHeading>
                    <References referencesList={referencesList} sectionNames={sectionNames} originalData={originalData} sectionStyle={{ fontSize: baseFontSize, color: '#222', marginBottom: 8, fontWeight: 500 }} />
                </SectionWrapper>
            )}
        </div>
    );
}

export default Temp4;
