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

function Temp5({ design, resumeSettings = {}, data }) {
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

    // Colors and fonts based on the reference image
    const sidebarBg = '#232c3d';
    const sidebarText = '#fff';
    const mainText = '#232c3d';
    const accent = '#23408e';
    const pageWidth = 938;
    const sidebarWidth = 320;
    const baseFontSize = 12 + ((design?.fontSize || designPanelConfig?.fontSize || 3) - 3) * 2;
    const sectionSpacing = 8 + ((design?.sectionSpacing || designPanelConfig?.sectionSpacing || 3) - 1) * 12;
    const pageMargins = design?.pageMargins || designPanelConfig?.pageMargins || 2;
    const fontStyle = design?.fontStyle || designPanelConfig?.fontStyle || 'Arial, sans-serif';
    const nameFont = 'Montserrat, Arial, sans-serif';
    const bodyFont = 'Inter, Arial, sans-serif';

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

    return (
        <div onClick={handleDeselectAll} style={{
            width: pageWidth,
            minHeight: 1200,
            background: '#fff',
            fontFamily: bodyFont,
            fontSize: baseFontSize,
            boxShadow: '0 2px 16px 0 rgba(0,0,0,0.10)',
            margin: '0 auto',
            display: 'flex',
            borderRadius: 8,
            overflow: 'hidden',
        }}>
            {/* Sidebar - dark, left-aligned */}
            <div style={{
                width: 290,
                background: sidebarBg,
                color: sidebarText,
                padding: '32px 0 32px 0',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 0,
            }}>
                {/* Profile Image */}
                <div style={{ width: 110, height: 110, background: '#fff', marginBottom: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', overflow: 'hidden', borderRadius: '50%', border: '4px solid #fff', boxShadow: '0 2px 8px rgba(35,64,142,0.10)' }} onClick={handleImageClick}>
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
                {/* Name & Title */}
                <div style={{
                    fontFamily: nameFont,
                    fontWeight: 700,
                    fontSize: 22,
                    color: '#fff',
                    letterSpacing: 1,
                    textTransform: 'uppercase',
                    marginBottom: 2,
                    textAlign: 'center',
                }}>{personalInformation?.firstName || ''} {personalInformation?.lastName || ''}</div>
                <div style={{ fontSize: 15, color: '#fff', fontWeight: 500, marginBottom: 18, textAlign: 'center' }}>{personalInformation?.jobTitle || ''}</div>

                {/* Contact Info */}
                <div style={{ width: '80%', marginBottom: 18 }}>
                    <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 8, color: '#fff', letterSpacing: 0.5 }}>CONTACT</div>
                    <div style={{ fontSize: baseFontSize, marginBottom: 6, color: '#fff', lineHeight: 1.7 }}>
                        {personalInformation?.phone && <div>{personalInformation.phone}</div>}
                        {personalInformation?.email && <div>{personalInformation.email}</div>}
                        {personalInformation?.address && <div>{personalInformation.address}</div>}
                        {personalInformation?.website && <div>{personalInformation.website}</div>}
                    </div>
                </div>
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
                            nameFontSize: 22,
                            nameFontWeight: 700,
                            nameColor: '#fff',
                            infoFontSize: baseFontSize,
                            infoColor: '#fff',
                            backgroundColor: sidebarBg,
                            color: '#fff',
                            spacing: sectionSpacing,
                            headingVisible: false,
                        }}
                    />
                </SectionWrapper>

                {/* Skills using Skills component */}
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
                            templateId="temp5"
                            sectionNames={sectionNames}
                            originalData={originalData}
                        />
                    </SectionWrapper>
                )}

                {/* Languages using Languages component */}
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
                        <div style={{ width: '80%', marginBottom: 18 }}>
                            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 8, color: '#fff', letterSpacing: 0.5 }}>LANGUAGES</div>
                            <Languages languages={languages} sectionNames={sectionNames} originalData={originalData} sectionStyle={{ fontSize: baseFontSize, color: '#fff', lineHeight: 1.7 }} />
                        </div>
                    </SectionWrapper>
                )}

                {/* References using References component */}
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
                        <div style={{ width: '80%', marginBottom: 18 }}>
                            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 8, color: '#fff', letterSpacing: 0.5 }}>REFERENCE</div>
                            <References referencesList={referencesList} sectionNames={sectionNames} originalData={originalData} sectionStyle={{ fontSize: baseFontSize, color: '#fff', lineHeight: 1.7 }} />
                        </div>
                    </SectionWrapper>
                )}
            </div>
            {/* Main Content - timeline, headings, layout */}
            <div style={{ flex: 1, padding: '32px 48px', background: '#fff', position: 'relative' }}>
                {/* Profile/Summary */}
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
                                marginBottom: 24,
                                fontWeight: 700,
                                fontSize: baseFontSize,
                                background: accent,
                                color: '#fff',
                                padding: '6px 18px',
                                borderRadius: 4,
                                width: 'fit-content',
                                marginBottom: 12,
                                letterSpacing: 0.5,
                                textTransform: 'uppercase',
                                boxShadow: '0 1px 4px rgba(35,64,142,0.08)',
                                primaryColor: accent,
                                secondaryColor: mainText,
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
                        <div style={{ marginBottom: 24 }}>
                            <div style={{
                                fontWeight: 700,
                                fontSize: 17,
                                background: accent,
                                color: '#fff',
                                padding: '6px 18px',
                                borderRadius: 4,
                                width: 'fit-content',
                                marginBottom: 12,
                                letterSpacing: 0.5,
                                textTransform: 'uppercase',
                                boxShadow: '0 1px 4px rgba(35,64,142,0.08)',
                            }}>Work Experience</div>
                            <Experience templateId="temp5" experienceList={experienceList} sectionNames={sectionNames} originalData={originalData} sectionStyle={{ fontSize: baseFontSize, color: mainText }} />
                        </div>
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
                        <div style={{ marginBottom: 24 }}>
                            <div style={{
                                fontWeight: 700,
                                fontSize: 17,
                                background: accent,
                                color: '#fff',
                                padding: '6px 18px',
                                borderRadius: 4,
                                width: 'fit-content',
                                marginBottom: 12,
                                letterSpacing: 0.5,
                                textTransform: 'uppercase',
                                boxShadow: '0 1px 4px rgba(35,64,142,0.08)',
                            }}>Education</div>
                            <Education templateId="temp5" educationList={educationList} sectionNames={sectionNames} originalData={originalData} sectionStyle={{ fontSize: baseFontSize, color: mainText }} />
                        </div>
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
                        <div style={{ marginBottom: 24 }}>
                            <div style={{
                                fontWeight: 700,
                                fontSize: 17,
                                background: accent,
                                color: '#fff',
                                padding: '6px 18px',
                                borderRadius: 4,
                                width: 'fit-content',
                                marginBottom: 12,
                                letterSpacing: 0.5,
                                textTransform: 'uppercase',
                                boxShadow: '0 1px 4px rgba(35,64,142,0.08)',
                            }}>Projects</div>
                            <Projects
                                projectsList={projectsList}
                                templateId="temp5"
                                sectionNames={sectionNames}
                                originalData={originalData}
                                sectionStyle={{ fontSize: baseFontSize, color: mainText }}
                            />
                        </div>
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
                        <div style={{ marginBottom: 24 }}>
                            <div style={{
                                fontWeight: 700,
                                fontSize: 17,
                                background: accent,
                                color: '#fff',
                                padding: '6px 18px',
                                borderRadius: 4,
                                width: 'fit-content',
                                marginBottom: 12,
                                letterSpacing: 0.5,
                                textTransform: 'uppercase',
                                boxShadow: '0 1px 4px rgba(35,64,142,0.08)',
                            }}>Certifications</div>
                            <Certifications
                                certificationsList={certificationsList}
                                templateId="temp5"
                                sectionNames={sectionNames}
                                originalData={originalData}
                                sectionStyle={{ fontSize: baseFontSize, color: mainText }}
                            />
                        </div>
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
                        <div style={{ marginBottom: 24 }}>
                            <div style={{
                                fontWeight: 700,
                                fontSize: 17,
                                background: accent,
                                color: '#fff',
                                padding: '6px 18px',
                                borderRadius: 4,
                                width: 'fit-content',
                                marginBottom: 12,
                                letterSpacing: 0.5,
                                textTransform: 'uppercase',
                                boxShadow: '0 1px 4px rgba(35,64,142,0.08)',
                            }}>Awards</div>
                            <Awards awardsList={awardsList} sectionNames={sectionNames} originalData={originalData} sectionStyle={{ fontSize: baseFontSize, color: mainText }} />
                        </div>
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
                        <div style={{ marginBottom: 24 }}>
                            <div style={{
                                fontWeight: 700,
                                fontSize: 17,
                                background: accent,
                                color: '#fff',
                                padding: '6px 18px',
                                borderRadius: 4,
                                width: 'fit-content',
                                marginBottom: 12,
                                letterSpacing: 0.5,
                                textTransform: 'uppercase',
                                boxShadow: '0 1px 4px rgba(35,64,142,0.08)',
                            }}>Interests</div>
                            <Interests interestsList={interestsList} sectionNames={sectionNames} originalData={originalData} sectionStyle={{ fontSize: baseFontSize, color: mainText }} />
                        </div>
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
                        <div style={{ marginBottom: 24 }}>
                            <div style={{
                                fontWeight: 700,
                                fontSize: 17,
                                background: accent,
                                color: '#fff',
                                padding: '6px 18px',
                                borderRadius: 4,
                                width: 'fit-content',
                                marginBottom: 12,
                                letterSpacing: 0.5,
                                textTransform: 'uppercase',
                                boxShadow: '0 1px 4px rgba(35,64,142,0.08)',
                            }}>Extracurricular Activities</div>
                            <ExtracurricularActivities extracurricularActivities={extracurricularActivities} sectionNames={sectionNames} originalData={originalData} templateId="temp5" sectionStyle={{ fontSize: baseFontSize, color: mainText }} />
                        </div>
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
                        <div style={{ marginBottom: 24 }}>
                            <div style={{
                                fontWeight: 700,
                                fontSize: 17,
                                background: accent,
                                color: '#fff',
                                padding: '6px 18px',
                                borderRadius: 4,
                                width: 'fit-content',
                                marginBottom: 12,
                                letterSpacing: 0.5,
                                textTransform: 'uppercase',
                                boxShadow: '0 1px 4px rgba(35,64,142,0.08)',
                            }}>Social Works</div>
                            <SocialWorks templateId="temp5" socialWorks={socialWorks} sectionNames={sectionNames} originalData={originalData} sectionStyle={{ fontSize: baseFontSize, color: mainText }} />
                        </div>
                    </SectionWrapper>
                )}
            </div>
        </div>
    );
}

export default Temp5;
