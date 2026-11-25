import React, { useEffect, useRef } from 'react';
import { useState } from 'react';
// import UploadPhoto from '../components/uploadPhoto';
import UploadPhoto from '../components/uploadPhoto';
import SectionToolbar from '../components/sectionToolbar';
// import SectionToolbar from '../components/SectionToolbar';
import IconButton from '@mui/material/IconButton';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { nanoid } from 'nanoid';

import * as FaIcons from 'react-icons/fa';
import * as MdIcons from 'react-icons/md';
import IconPicker from '../components/iconPicker';
import { logger } from 'src/utils/logger';
// import IconPicker from '../components/iconPicker';

// Combine all icons into one map

const data = {
  personalInformation: {
    firstName: 'RABINARAYAN',
    lastName: 'PRADAHAN',
    email: 'rabinarayan3421@gmail.com',
    phone: '7008355987',
    address: 'Rupakhanda, Balasore, Odisha',
    linkedin: 'http://linkedin.com/in/rabinarayan-pradhan-14ab9422b',
    GitHub: 'https://github.com/Rabi3421/Drawing_Board',
    Portfolio: 'https://anshulkumaryadav.github.io/BobbiBrown/',
  },
  summary:
    'MERN Stack Developer with a strong background in web development and engineering. Proficient in React, React Redux, JavaScript, Chakra UI, HTML, CSS, MongoDB, Node.js, Express.js, and Git. Demonstrated ability to improve production processes and coordinate project activities as a Project Engineer at ASACO Pvt. Ltd. Successfully developed web applications and contributed to key projects such as Urban Company and Bobbi Brown. Awarded Power Project during Unit 3 Construct Week at Masai School. Excellent team player with problem-solving, communication, and leadership skills. Fluent in English and Hindi, with a keen interest in cycling, playing cricket, and cooking.',
  education: [
    {
      degree: 'Course',
      major: 'Web Development',
      institution: 'Masai School',
      location: '',
      graduationDate: 'Sep 2022',
      additionalDetails: '',
    },
    {
      degree: 'BTech',
      major: 'Mechanical Engineering',
      institution: '',
      location: 'Odisha',
      graduationDate: 'Apr 2018',
      additionalDetails: '',
    },
  ],
  experience: [
    {
      position: 'Project Engineer (ENG & NPD)',
      company: 'ASACO Pvt. Ltd.',
      location: 'Hyderabad',
      startDate: 'Oct 2019',
      endDate: 'Feb 2021',
      responsibilities:
        "Improved production runtime by effectively coordinating and planning activities with management, resulting in reduced downtime.\nCreated production tasks and schedules to meet customer order demands, ensuring timely deliveries and high customer satisfaction rates.\nImplemented engineering changes in production lines in collaboration with managers, enhancing process efficiency and reducing errors.\nContributed to the project development of ISRO's PSLV thruster engine, providing technical analysis and support to ensure project success.",
      achievements: '',
    },
  ],
  skills: [
    {
      name: 'Programming Languages',
      keywords: ['JavaScript', 'HTML', 'CSS'],
    },
    {
      name: 'Frameworks',
      keywords: ['React', 'React Redux', 'Node.js', 'Express.js'],
    },
    {
      name: 'Tools',
      keywords: ['Git', 'Chakra UI', 'MongoDB'],
    },
    {
      name: 'Problem Solving',
      keywords: [
        'Improved production runtime',
        'Implemented engineering changes',
        'Designed and implemented functionality for web apps',
      ],
    },
  ],
  projects: [
    {
      title: 'Urban Company',
      description:
        'Developed services and products pages utilizing React Redux and Chakra UI. Deployed product data on Heroku for seamless fetching and integration.',
      technologiesUsed: ['React Redux', 'Chakra UI', 'Vercel', 'Github'],
      url: 'https://urbancompanyclone.vercel.app/',
    },
    {
      title: 'Drawing App',
      description:
        'Designed and implemented the end-to-end functionality for drawing and saving images on the web using HTML, CSS, and JavaScript.',
      technologiesUsed: ['HTML', 'CSS', 'JavaScript', 'Netlify', 'Github'],
      url: 'https://drawing-board-xi.vercel.app/',
    },
    {
      title: 'Bobbi Brown',
      description:
        'Built and optimized cart, checkout, and payment pages using local storage for maintaining user data.',
      technologiesUsed: ['HTML', 'CSS', 'JavaScript', 'Netlify', 'Github'],
      url: 'https://urbancompanyclone.vercel.app/',
    },
  ],
  certifications: [
    {
      name: 'English',
      authority: '',
      date: '',
      description: '',
    },
    {
      name: 'Hindi',
      authority: '',
      date: '',
      description: '',
    },
  ],
  languages: [],
  extracurricularActivities: ['Cycling', 'Playing Cricket', 'Cooking'],
  socialWorks: [],
  interests: ['Cycling', 'Playing Cricket', 'Cooking'],
  designPanelConfig: {
    columnLayout: 1,
    color: {
      primary: "#70bfffff",
      secondary: "#23395d"
    },
    fontSize: 3,
    sectionSpacing: 3,
    pageMargins: 2,
    fontStyle: "Arial, sans-serif"
  }
};

export default function IvyLeagueTemplate({ design, resumeSettings = {}, isResumeDataAvailable }) {
  logger.log('design:', design);
  logger.log('resumeSettings:', resumeSettings);
  logger.log('isResumeDataAvailable:', isResumeDataAvailable);
  const [resumeData, setResumeData] = useState(
    isResumeDataAvailable !== undefined ? isResumeDataAvailable : data
  );
  const [activeEducationToolbar, setActiveEducationToolbar] = React.useState(null);
  const [photo, setPhoto] = useState(null);

  const ICON_MAP = { ...FaIcons, ...MdIcons };

  const [showContactToolbar, setShowContactToolbar] = useState(false);
  const [contactFields, setContactFields] = useState([
    { key: 'phone', label: 'Phone', icon: 'FaPhone', value: '0110 456 789', visible: true },
    { key: 'email', label: 'Email', icon: 'FaEnvelope', value: 'name@email.com', visible: true },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      icon: 'FaLinkedin',
      value: 'Linkedin Username',
      visible: true,
    },
  ]);

  // Icon picker state
  const [iconPicker, setIconPicker] = useState({ open: false, idx: null });

  // ContactField component for optimized rendering
  const ContactField = React.memo(function ContactField({ field, idx }) {
    const IconComponent = ICON_MAP[field.icon] || FaIcons.FaPhone;
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          marginBottom: 4,
          fontSize: baseFontSize,
          color: '#fff',
          position: 'relative',
        }}
      >
        <span
          style={{ cursor: 'pointer', userSelect: 'none' }}
          onClick={() => setIconPicker({ open: true, idx })}
        >
          <IconComponent />
        </span>
        <span
          contentEditable
          suppressContentEditableWarning
          onBlur={(e) => handleContactFieldChange(field.key, e.target.innerText)}
        >
          {field.value}
        </span>
        {/* Icon Picker Popover */}
        {iconPicker.open && iconPicker.idx === idx && (
          <React.Suspense fallback={null}>
            <IconPicker
              onSelect={(iconKey) => {
                setContactFields((fields) =>
                  fields.map((f, i) => (i === idx ? { ...f, icon: iconKey } : f))
                );
                setIconPicker({ open: false, idx: null });
              }}
              onClose={() => setIconPicker({ open: false, idx: null })}
            />
          </React.Suspense>
        )}
      </div>
    );
  });

  // Section visibility flags from settings (default to true if undefined)
  const showPhotoSection = resumeSettings.showProfilePhoto !== false;
  const showContact = resumeSettings.showContact !== false;
  const showAboutMe = resumeSettings.showAboutMe !== false;
  const showEducation = resumeSettings.showEducation !== false;
  const showSkills = resumeSettings.showSkills !== false;
  const showWorkExperience = resumeSettings.showWorkExperience !== false;
  const showReferences = resumeSettings.showReferences !== false;
  const showSectionLines = resumeSettings.showSectionLines !== false;
  const showVerticalLines = resumeSettings.showVerticalLines === true;
  const showProjects = resumeSettings.showProjects !== false;

  // Project states
  const [projectEntryFields, setProjectEntryFields] = useState({
    title: true,
    description: true,
    technologies: true,
    url: false,
  });
  const [showProjectToolbar, setShowProjectToolbar] = useState(false);
  const projectHeadingRef = useRef(null);
  const projectToolbarPopoverRef = useRef(null);
  const projectEntryRefs = useRef([]);
  const [activeProjectToolbar, setActiveProjectToolbar] = useState(null);

  const [educationEntries, setEducationEntries] = useState([
    { id: Date.now(), major: '', institution: '', year: '' },
  ]);

  logger.log('educationEntries:', educationEntries);

  // For entry field visibility, keep this separate:
  const [educationEntryFields, setEducationEntryFields] = useState({
    major: true,
    institution: true,
    year: true,
  });
  const [showEducationToolbar, setShowEducationToolbar] = useState(false);

  const entryRefs = useRef([]);

  const educationHeadingRef = useRef(null);
  const educationToolbarPopoverRef = useRef(null);

  const layout = design?.columnLayout || resumeData?.designPanelConfig?.columnLayout || 1;
  let sidebarWidth = '30%';
  let mainWidth = '70%';

  if (layout === 2) {
    sidebarWidth = '35%';
    mainWidth = '65%';
  }
  if (layout === 3) {
    sidebarWidth = '40%';
    mainWidth = '60%';
  }
  if (layout === 4) {
    sidebarWidth = '25%';
    mainWidth = '75%';
  }

  const primary = design?.color?.primary || design?.color || resumeData?.designPanelConfig?.color?.primary || '#70bfffff';
  const secondary = design?.color?.secondary || resumeData?.designPanelConfig?.color?.secondary || '#23395d';
  const baseFontSize = 12 + ((design?.fontSize || resumeData?.designPanelConfig?.fontSize || 3) - 3) * 2;
  const sectionSpacing = 8 + ((design?.sectionSpacing || resumeData?.designPanelConfig?.sectionSpacing || 3) - 1) * 12;

  useEffect(() => {
    logger.log('resumeData:', resumeData);
  }, [resumeData]);

  // Hide entry toolbar when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        activeEducationToolbar !== null &&
        entryRefs.current[activeEducationToolbar] &&
        !entryRefs.current[activeEducationToolbar].contains(event.target)
      ) {
        setActiveEducationToolbar(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [activeEducationToolbar]);

  useEffect(() => {
    if (!showEducationToolbar) return;
    function handleClickOutside(event) {
      if (
        educationHeadingRef.current &&
        !educationHeadingRef.current.contains(event.target) &&
        (!educationToolbarPopoverRef.current ||
          !educationToolbarPopoverRef.current.contains(event.target))
      ) {
        setShowEducationToolbar(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showEducationToolbar]);

  // Add a new contact field
  const handleAddContactField = () => {
    // Example: Add a Website field (you can prompt user for label/type if you want)
    setContactFields([
      ...contactFields,
      {
        key: `custom_${Date.now()}`,
        label: 'Website',
        icon: '🌐',
        value: 'yourwebsite.com',
        visible: true,
      },
    ]);
  };

  // Toggle field visibility
  const handleContactFieldToggle = (key, checked) => {
    setContactFields((fields) =>
      fields.map((f) => (f.key === key ? { ...f, visible: checked } : f))
    );
  };

  // Update field value
  const handleContactFieldChange = (key, newValue) => {
    setContactFields((fields) =>
      fields.map((f) => (f.key === key ? { ...f, value: newValue } : f))
    );
  };

  // Remove a custom field
  const handleRemoveContactField = (key) => {
    setContactFields((fields) => fields.filter((f) => f.key !== key));
  };

  const handleAddEducation = () => {
    setResumeData((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        {
          degree: '',
          major: '',
          institution: '',
          location: '',
          graduationDate: '',
          additionalDetails: '',
        },
      ],
    }));
  };

  const handleDeleteEducation = (idx) => {
    setResumeData((prev) => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== idx),
    }));
  };

  const handleMoveEducationUp = (idx) => {
    if (idx === 0) return;
    setResumeData((prev) => {
      const newEducation = [...prev.education];
      [newEducation[idx - 1], newEducation[idx]] = [newEducation[idx], newEducation[idx - 1]];
      return {
        ...prev,
        education: newEducation,
      };
    });
    setActiveEducationToolbar(idx - 1);
  };

  const handleMoveEducationDown = (idx) => {
    if (idx === resumeData.education.length - 1) return;
    setResumeData((prev) => {
      const newEducation = [...prev.education];
      [newEducation[idx], newEducation[idx + 1]] = [newEducation[idx + 1], newEducation[idx]];
      return {
        ...prev,
        education: newEducation,
      };
    });
    setActiveEducationToolbar(idx + 1);
  };


  useEffect(() => {
    function handleClickOutside(event) {
      if (
        activeProjectToolbar !== null &&
        projectEntryRefs.current[activeProjectToolbar] &&
        !projectEntryRefs.current[activeProjectToolbar].contains(event.target)
      ) {
        setActiveProjectToolbar(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [activeProjectToolbar]);

  useEffect(() => {
    if (!showProjectToolbar) return;
    function handleClickOutside(event) {
      if (
        projectHeadingRef.current &&
        !projectHeadingRef.current.contains(event.target) &&
        (!projectToolbarPopoverRef.current ||
          !projectToolbarPopoverRef.current.contains(event.target))
      ) {
        setShowProjectToolbar(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showProjectToolbar]);

  const handleAddProject = () => {
    setResumeData((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          title: '',
          description: '',
          technologiesUsed: [],
          url: '',
        },
      ],
    }));
  };

  const handleDeleteProject = (idx) => {
    setResumeData((prev) => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== idx),
    }));
  };

  const handleMoveProjectUp = (idx) => {
    if (idx === 0) return;
    setResumeData((prev) => {
      const newProjects = [...prev.projects];
      [newProjects[idx - 1], newProjects[idx]] = [newProjects[idx], newProjects[idx - 1]];
      return {
        ...prev,
        projects: newProjects,
      };
    });
    setActiveProjectToolbar(idx - 1);
  };

  const handleMoveProjectDown = (idx) => {
    if (idx === resumeData.projects.length - 1) return;
    setResumeData((prev) => {
      const newProjects = [...prev.projects];
      [newProjects[idx], newProjects[idx + 1]] = [newProjects[idx + 1], newProjects[idx]];
      return {
        ...prev,
        projects: newProjects,
      };
    });
    setActiveProjectToolbar(idx + 1);
  };

  return (
    <div
      style={{
        display: 'flex',
        fontFamily: design?.fontStyle || resumeData?.designPanelConfig?.fontStyle || 'Arial, sans-serif',
        fontSize: baseFontSize,
        background: '#fff',
        overflow: 'hidden',
        width: 938, // 816 * 1.15
        minHeight: 1214, // 1056 * 1.15
        boxShadow: '0 18px 32px 0 rgba(0,0,0,0.18)',
        position: 'relative',
      }}
    >
      {/* Left Sidebar */}
      <div
        style={{
          background: secondary,
          color: primary,
          width: sidebarWidth,
          padding: `${32 + (design?.pageMargins || resumeData?.designPanelConfig?.pageMargins || 2) * 8}px ${32 + (design?.pageMargins || resumeData?.designPanelConfig?.pageMargins || 2) * 8}px`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Profile Photo */}
        {showPhotoSection && (
          <UploadPhoto value={photo} onChange={setPhoto} size={135} border="4px solid #fff" />
        )}

        {/* Contact Section */}
        {showContact && (
          <div style={{ width: '100%', marginBottom: sectionSpacing, position: 'relative' }}>
            <div
              style={{
                fontWeight: 700,
                letterSpacing: 1,
                marginBottom: 10,
                fontSize: baseFontSize * 1.1,
                background: 'transparent',
              }}
              contentEditable
            >
              CONTACT
            </div>

            {/* Phone */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginBottom: 4,
                fontSize: baseFontSize,
                color: '#fff',
              }}
            >
              <span role="img" aria-label="phone">
                📞
              </span>
              {/* <span contentEditable>0110 456 789</span> */}
              <span
                contentEditable
                onBlur={(e) => {
                  setResumeData((prev) => ({
                    ...prev,
                    personalInformation: {
                      ...prev.personalInformation,
                      phone: e.target.textContent,
                    },
                  }));
                }}
              >
                {resumeData?.personalInformation?.phone || 'Your Phone Number Here'}
              </span>
            </div>

            {/* Email */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginBottom: 4,
                fontSize: baseFontSize,
                color: '#fff',
              }}
            >
              <span role="img" aria-label="email">
                ✉️
              </span>
              {/* <span contentEditable>name@email.com</span> */}
              <span
                contentEditable
                onBlur={(e) => {
                  setResumeData((prev) => ({
                    ...prev,
                    personalInformation: {
                      ...prev.personalInformation,
                      email: e.target.textContent,
                    },
                  }));
                }}
              >
                {resumeData?.personalInformation?.email || 'Your Email Here'}
              </span>
            </div>

            {/* LinkedIn */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: baseFontSize,
                color: '#fff',
              }}
            >
              <span role="img" aria-label="linkedin">
                🔗
              </span>
              <a
                href={resumeData?.personalInformation?.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: '#fff',
                  textDecoration: 'none',
                  cursor: 'pointer',
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (resumeData?.personalInformation?.linkedin) {
                    window.open(resumeData.personalInformation.linkedin, '_blank');
                  }
                }}
              >
                {resumeData?.personalInformation?.linkedinUsername || 'Linkedin'}
              </a>
            </div>
            {/* GitHub */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: baseFontSize,
                color: '#fff',
              }}
            >
              <span role="img" aria-label="github">
                🐙
              </span>
              <a
                href={resumeData?.personalInformation?.GitHub}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: '#fff',
                  textDecoration: 'none',
                  cursor: 'pointer',
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (resumeData?.personalInformation?.GitHub) {
                    window.open(resumeData.personalInformation.GitHub, '_blank');
                  }
                }}
              >
                {resumeData?.personalInformation?.githubUsername || 'GitHub'}
              </a>
            </div>
          </div>
        )}

        {/* Education Section */}
        {showEducation && (
          <div style={{ width: '100%', marginBottom: sectionSpacing, position: 'relative' }}>
            <div
              ref={educationHeadingRef}
              style={{
                fontWeight: 700,
                letterSpacing: 1,
                marginBottom: 10,
                fontSize: baseFontSize * 1.1,
                background: 'transparent',
                cursor: 'pointer',
              }}
              contentEditable
              tabIndex={0}
              onClick={() => setShowEducationToolbar(true)}
            >
              EDUCATION
              {showEducationToolbar && (
                <SectionToolbar
                  onAdd={handleAddEducation}
                  onDelete={() => {
                    if (resumeData.education.length > 0) {
                      setResumeData((prev) => ({
                        ...prev,
                        education: prev.education.slice(1),
                      }));
                    }
                  }}
                  onMove={() => {}}
                  settings={{
                    options: [
                      { key: 'major', label: 'Show Major' },
                      { key: 'institution', label: 'Show Institution' },
                      { key: 'year', label: 'Show Year of Passing' },
                    ],
                    values: educationEntryFields,
                    onChange: setEducationEntryFields,
                  }}
                  popoverContentRef={educationToolbarPopoverRef}
                />
              )}
            </div>
            {resumeData.education.map((entry, idx) => (
              <div
                key={idx}
                ref={(el) => (entryRefs.current[idx] = el)}
                style={{ marginBottom: 10, position: 'relative' }}
                onClick={() => setActiveEducationToolbar(idx)}
                tabIndex={0}
              >
                {activeEducationToolbar === idx && (
                  <SectionToolbar
                    onAdd={handleAddEducation}
                    onDelete={() => handleDeleteEducation(idx)}
                    showUp={idx > 0}
                    showDown={idx < resumeData.education.length - 1}
                    onMoveUp={() => handleMoveEducationUp(idx)}
                    onMoveDown={() => handleMoveEducationDown(idx)}
                    settings={{
                      options: [
                        { key: 'major', label: 'Show Major' },
                        { key: 'institution', label: 'Show Institution' },
                        { key: 'year', label: 'Show Year of Passing' },
                      ],
                      values: educationEntryFields,
                      onChange: setEducationEntryFields,
                    }}
                  />
                )}
                {educationEntryFields.major && (
                  <div
                    style={{ fontWeight: 500, fontSize: baseFontSize, color: '#fff' }}
                    contentEditable
                    onBlur={(e) => {
                      setResumeData((prev) => ({
                        ...prev,
                        education: prev.education.map((edu, i) =>
                          i === idx ? { ...edu, major: e.target.textContent } : edu
                        ),
                      }));
                    }}
                  >
                    {entry.major || entry.degree || 'Enter Your Major'}
                  </div>
                )}
                {educationEntryFields.institution && (
                  <div style={{ fontSize: baseFontSize * 0.95, color: '#fff' }}>
                    <span
                      contentEditable
                      onBlur={(e) => {
                        setResumeData((prev) => ({
                          ...prev,
                          education: prev.education.map((edu, i) =>
                            i === idx ? { ...edu, institution: e.target.textContent } : edu
                          ),
                        }));
                      }}
                      style={!entry.institution ? { fontStyle: 'italic', opacity: 0.7 } : {}}
                    >
                      {entry.institution || 'Add Institution'}
                    </span>
                    {(entry.institution || entry.location) && (
                      <>
                        <span>, </span>
                        <span
                          contentEditable
                          onBlur={(e) => {
                            setResumeData((prev) => ({
                              ...prev,
                              education: prev.education.map((edu, i) =>
                                i === idx ? { ...edu, location: e.target.textContent } : edu
                              ),
                            }));
                          }}
                          style={!entry.location ? { fontStyle: 'italic', opacity: 0.7 } : {}}
                        >
                          {entry.location || 'Add Location'}
                        </span>
                      </>
                    )}
                  </div>
                )}
                {educationEntryFields.year && (
                  <div
                    style={{ fontSize: baseFontSize * 0.95, color: '#fff' }}
                    contentEditable
                    onBlur={(e) => {
                      setResumeData((prev) => ({
                        ...prev,
                        education: prev.education.map((edu, i) =>
                          i === idx ? { ...edu, graduationDate: e.target.textContent } : edu
                        ),
                      }));
                    }}
                  >
                    {entry.graduationDate || entry.year || '2012-2016'}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Skills Section */}
        {/* Skills Section */}
        {showSkills && (
          <div style={{ width: '100%' }}>
            <div
              style={{
                fontWeight: 700,
                letterSpacing: 1,
                marginBottom: 10,
                fontSize: baseFontSize * 1.1,
                background: 'transparent',
              }}
              contentEditable
            >
              SKILLS
            </div>

            {/* Map through skills from resumeData */}
            {resumeData.skills && resumeData.skills.length > 0 ? (
              resumeData.skills.map((skillCategory, categoryIdx) => (
                <div key={categoryIdx} style={{ marginBottom: 12 }}>
                  {/* Skill Category Name */}
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: baseFontSize * 0.95,
                      color: '#fff',
                      marginBottom: 4,
                    }}
                    contentEditable
                    onBlur={(e) => {
                      setResumeData((prev) => ({
                        ...prev,
                        skills: prev.skills.map((skill, i) =>
                          i === categoryIdx ? { ...skill, name: e.target.textContent } : skill
                        ),
                      }));
                    }}
                  >
                    {skillCategory.name}
                  </div>

                  {/* Skills List */}
                  <ul style={{ paddingLeft: 18, margin: 0, fontSize: baseFontSize, color: '#fff' }}>
                    {skillCategory.keywords &&
                      skillCategory.keywords.map((keyword, keywordIdx) => (
                        <li
                          key={keywordIdx}
                          contentEditable
                          onBlur={(e) => {
                            setResumeData((prev) => ({
                              ...prev,
                              skills: prev.skills.map((skill, i) =>
                                i === categoryIdx
                                  ? {
                                      ...skill,
                                      keywords: skill.keywords.map((kw, j) =>
                                        j === keywordIdx ? e.target.textContent : kw
                                      ),
                                    }
                                  : skill
                              ),
                            }));
                          }}
                        >
                          {keyword}
                        </li>
                      ))}
                    {/* Add new skill item */}
                    <li
                      contentEditable
                      style={{ fontStyle: 'italic', opacity: 0.7 }}
                      onFocus={(e) => {
                        e.target.style.fontStyle = 'normal';
                        e.target.style.opacity = '1';
                        if (e.target.textContent === 'Add new skill') {
                          e.target.textContent = '';
                        }
                      }}
                      onBlur={(e) => {
                        const newSkill = e.target.textContent.trim();
                        if (newSkill && newSkill !== 'Add new skill') {
                          setResumeData((prev) => ({
                            ...prev,
                            skills: prev.skills.map((skill, i) =>
                              i === categoryIdx
                                ? {
                                    ...skill,
                                    keywords: [...skill.keywords, newSkill],
                                  }
                                : skill
                            ),
                          }));
                          // Reset the input
                          e.target.textContent = 'Add new skill';
                          e.target.style.fontStyle = 'italic';
                          e.target.style.opacity = '0.7';
                        }
                      }}
                    >
                      Add new skill
                    </li>
                  </ul>
                </div>
              ))
            ) : (
              // Fallback if no skills data
              <ul style={{ paddingLeft: 18, margin: 0, fontSize: baseFontSize, color: '#fff' }}>
                <li contentEditable>JavaScript</li>
                <li contentEditable>React</li>
                <li contentEditable>Node.js</li>
                <li contentEditable>Add more skills...</li>
              </ul>
            )}
          </div>
        )}
      </div>
      {/* Vertical Line */}
      {showVerticalLines && (
        <div
          style={{
            width: 2,
            background: 'rgba(0,0,0,0.08)',
            minHeight: '100%',
            alignSelf: 'stretch',
            zIndex: 2,
          }}
        />
      )}
      {/* Main Content */}
      <div
        style={{
          width: mainWidth,
          padding: `${16 + (design?.pageMargins || resumeData?.designPanelConfig?.pageMargins || 2) * 6}px ${32 + (design?.pageMargins || resumeData?.designPanelConfig?.pageMargins || 2) * 8}px`,
          background: '#fff',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Name and Title */}
        <div style={{ marginBottom: sectionSpacing }}>
          {/* First Name */}
          <span
            style={{
              fontWeight: 700,
              fontSize: baseFontSize * 2.3,
              color: '#222',
              letterSpacing: 1,
            }}
            contentEditable
            onBlur={(e) => {
              setResumeData((prev) => ({
                ...prev,
                personalInformation: {
                  ...prev.personalInformation,
                  firstName: e.target.textContent,
                },
              }));
            }}
          >
            {resumeData?.personalInformation?.firstName}
          </span>
          {/* Last Name */}
          <span
            style={{
              fontWeight: 400,
              fontSize: baseFontSize * 2.3,
              color: '#222',
              marginLeft: 8,
            }}
            contentEditable
            onBlur={(e) => {
              setResumeData((prev) => ({
                ...prev,
                personalInformation: {
                  ...prev.personalInformation,
                  lastName: e.target.textContent,
                },
              }));
            }}
          >
            {resumeData?.personalInformation?.lastName}
          </span>
        </div>
        <div
          style={{
            fontSize: baseFontSize * 1.3,
            color: primary,
            marginBottom: sectionSpacing,
            letterSpacing: 1,
          }}
          contentEditable
        >
          {resumeData?.experience[0]?.position || 'Your Job Title Here'}
        </div>
        {/* About Me Section */}
        {/* About Me Section */}
        {showAboutMe && (
          <div style={{ marginBottom: sectionSpacing }}>
            <div
              style={{
                fontWeight: 700,
                color: '#222',
                fontSize: baseFontSize * 1.15,
                marginBottom: 4,
              }}
            >
              ABOUT ME
            </div>
            <div
              style={{ color: '#555', fontSize: baseFontSize, marginBottom: 8 }}
              contentEditable
              onBlur={(e) => {
                setResumeData((prev) => ({
                  ...prev,
                  summary: e.target.textContent,
                }));
              }}
            >
              {resumeData.summary}
            </div>
            {showSectionLines && (
              <div
                style={{
                  borderBottom: `2px solid ${primary}`,
                  opacity: 0.15,
                  margin: '8px 0 0 0',
                }}
              />
            )}
          </div>
        )}


        {/* Projects Section */}
        {showProjects && (
          <div style={{ marginBottom: sectionSpacing }}>
            <div
              ref={projectHeadingRef}
              style={{
                fontWeight: 700,
                color: '#222',
                fontSize: baseFontSize * 1.15,
                marginBottom: 4,
                background: 'transparent',
                cursor: 'pointer',
              }}
              contentEditable
              tabIndex={0}
              onClick={() => setShowProjectToolbar(true)}
            >
              PROJECTS
              {showProjectToolbar && (
                <SectionToolbar
                  onAdd={handleAddProject}
                  onDelete={() => {
                    if (resumeData.projects.length > 0) {
                      setResumeData((prev) => ({
                        ...prev,
                        projects: prev.projects.slice(1),
                      }));
                    }
                  }}
                  onMove={() => {}}
                  settings={{
                    options: [
                      { key: 'title', label: 'Project Title' },
                      { key: 'description', label: 'Description' },
                      { key: 'technologies', label: 'Technologies' },
                      { key: 'url', label: 'Project URL' },
                    ],
                    values: projectEntryFields,
                    onChange: setProjectEntryFields,
                  }}
                  popoverContentRef={projectToolbarPopoverRef}
                />
              )}
            </div>
            {resumeData.projects && resumeData.projects.length > 0 ? (
              resumeData.projects.map((project, idx) => (
                <div
                  key={idx}
                  ref={(el) => (projectEntryRefs.current[idx] = el)}
                  style={{ marginBottom: 12, position: 'relative' }}
                  onClick={() => setActiveProjectToolbar(idx)}
                  tabIndex={0}
                >
                  {activeProjectToolbar === idx && (
                    <SectionToolbar
                      onAdd={handleAddProject}
                      onDelete={() => handleDeleteProject(idx)}
                      showUp={idx > 0}
                      showDown={idx < resumeData.projects.length - 1}
                      onMoveUp={() => handleMoveProjectUp(idx)}
                      onMoveDown={() => handleMoveProjectDown(idx)}
                      settings={{
                        options: [
                          { key: 'title', label: 'Project Title' },
                          { key: 'description', label: 'Description' },
                          { key: 'technologies', label: 'Technologies' },
                          { key: 'url', label: 'Project URL' },
                        ],
                        values: projectEntryFields,
                        onChange: setProjectEntryFields,
                      }}
                    />
                  )}
                  {projectEntryFields.title && (
                    <div
                      style={{ fontWeight: 700, color: primary, fontSize: baseFontSize * 1.1 }}
                      contentEditable
                      onBlur={(e) => {
                        setResumeData((prev) => ({
                          ...prev,
                          projects: prev.projects.map((proj, i) =>
                            i === idx ? { ...proj, title: e.target.textContent } : proj
                          ),
                        }));
                      }}
                    >
                      {project.title || 'Project Title'}
                    </div>
                  )}
                  {projectEntryFields.description && (
                    <div
                      style={{ color: '#555', fontSize: baseFontSize, marginBottom: 4 }}
                      contentEditable
                      onBlur={(e) => {
                        setResumeData((prev) => ({
                          ...prev,
                          projects: prev.projects.map((proj, i) =>
                            i === idx ? { ...proj, description: e.target.textContent } : proj
                          ),
                        }));
                      }}
                    >
                      {project.description ||
                        'Short description of the project, technologies used, and your role.'}
                    </div>
                  )}
                  {projectEntryFields.technologies && project.technologiesUsed && (
                    <div
                      style={{ color: '#777', fontSize: baseFontSize * 0.9, fontStyle: 'italic' }}
                    >
                      Technologies: {project.technologiesUsed.join(', ')}
                    </div>
                  )}
                  {projectEntryFields.url && project.url && (
                    <div style={{ marginTop: 4 }}>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          color: primary,
                          textDecoration: 'none',
                          fontSize: baseFontSize * 0.9,
                        }}
                      >
                        🔗 View Project
                      </a>
                    </div>
                  )}
                </div>
              ))
            ) : (
              // Fallback if no projects data
              <div style={{ marginBottom: 12 }}>
                <div
                  style={{ fontWeight: 700, color: primary, fontSize: baseFontSize * 1.1 }}
                  contentEditable
                >
                  Project Title 1
                </div>
                <div style={{ color: '#555', fontSize: baseFontSize }} contentEditable>
                  Short description of the project, technologies used, and your role.
                </div>
              </div>
            )}
            {showSectionLines && (
              <div
                style={{
                  borderBottom: `2px solid ${primary}`,
                  opacity: 0.15,
                  margin: '8px 0 0 0',
                }}
              />
            )}
          </div>
        )}

        {/* References Section */}
        {showReferences && (
          <div style={{ marginTop: 'auto', display: 'flex', gap: 32 }}>
            <div>
              <div
                style={{
                  fontWeight: 700,
                  color: '#222',
                  fontSize: baseFontSize * 1.15,
                  marginBottom: 4,
                }}
                contentEditable
              >
                REFERENCE
              </div>
              <div
                style={{ fontWeight: 600, color: primary, fontSize: baseFontSize }}
                contentEditable
              >
                Pauline Greene
              </div>
              <div
                style={{
                  fontStyle: 'italic',
                  color: '#222',
                  fontWeight: 500,
                  fontSize: baseFontSize * 0.95,
                }}
                contentEditable
              >
                Job Position
              </div>
              <div style={{ color: '#555', fontSize: baseFontSize * 0.95 }} contentEditable>
                📞 0110 456 789
              </div>
              <div style={{ color: '#555', fontSize: baseFontSize * 0.95 }} contentEditable>
                ✉️ name@email.com
              </div>
            </div>
            <div>
              <div
                style={{ fontWeight: 600, color: primary, fontSize: baseFontSize }}
                contentEditable
              >
                Philip Edwards
              </div>
              <div
                style={{
                  fontStyle: 'italic',
                  color: '#222',
                  fontWeight: 500,
                  fontSize: baseFontSize * 0.95,
                }}
                contentEditable
              >
                Job Position
              </div>
              <div style={{ color: '#555', fontSize: baseFontSize * 0.95 }} contentEditable>
                📞 0110 456 789
              </div>
              <div style={{ color: '#555', fontSize: baseFontSize * 0.95 }} contentEditable>
                ✉️ name@email.com
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
