import { css } from '@emotion/react';
import { primary } from 'src/theme/core';

// export const data = {
//   "image":"https://via.placeholder.com/150https://unsplash.com/photos/a-man-wearing-glasses-and-a-white-shirt-Jhsic8gSc0o",
//   "personalInformation": {
//     "firstName": "Shivam",
//     "lastName": "KUMAR",
//     "email": "sk6201184579@gmail.com",
//     "phone": "+91 6201184579",
//     "address": "Sitamarhi, Patna, Bihar",
//     "linkedin": "https://www.linkedin.com/in/shankar-kumar-5a8aa5227/",
//     "GitHub": "https://github.com/Ppreedam",
//     "Portfolio": "https://ppreedam.github.io/"
//   },
//   "summary": "Highly skilled professional with expertise in MERN Stack, Python Django, and DevOps. Demonstrated success in developing and maintaining diverse web applications with strong focus on user experience and functionality. Experienced in managing deployments on cloud platforms like AWS and Microsoft Azure, and adept in API integration using cutting-edge technologies such as ChatGPT and Google OCR. Proven ability to lead projects to completion, ensuring high-quality standards within deadlines. A collaborative team player with excellent communication and multi-tasking abilities. Holds a B.A in English Honors and has a comprehensive background in Full Stack Web Development, with notable achievements including the development of ExpediChat and Winnow platforms.",
//   "education": [
//     {
//       "degree": "Course",
//       "major": "Web Development",
//       "institution": "Masai School",
//       "location": "Bangalore, India",
//       "graduationDate": "Jan 2023",
//       "additionalDetails": "Full Stack Web Development Bootcamp with focus on MERN Stack"
//     },
//     {
//       "degree": "B.A",
//       "major": "English Honors",
//       "institution": "Patna University",
//       "location": "Patna, Bihar",
//       "graduationDate": "Sep 2021",
//       "additionalDetails": "Graduated with First Class Honors, specialized in Modern Literature"
//     }
//   ],
//   "experience": [
//     {
//       "position": "DevOps Manager",
//       "company": "Ehatech Services Private Limited",
//       "location": "Remote",
//       "startDate": "February 2023",
//       "endDate": "Present",
//       "responsibilities": "Streamlined deployment and operations by implementing AWS, Microsoft Azure, and Hostinger H-Panel, leading to an efficient utilization of resources and improved deployment speed.\nEnhanced project capabilities by integrating advanced functionalities using LLM model APIs such as Anyscale, ChatGPT, and Google OCR, resulting in more robust and feature-rich applications.\nLed multiple projects to successful completion within deadlines by maintaining high-quality standards, exceeding client expectations and contributing to overall company goals.",
//       "achievements": "Reduced deployment time by 40% and improved system reliability by 60%"
//     },
//     {
//       "position": "WordPress Developer",
//       "company": "JIRUKSHA PVT LTD",
//       "location": "Patna, Bihar",
//       "startDate": "July 2021",
//       "endDate": "January 2023",
//       "responsibilities": "Developed and maintained WordPress websites with responsive design and optimal user experience, increasing customer satisfaction and engagement.\nCustomized plugins and themes to meet client requirements, improving website functionality and user interface, delivering tailored solutions and enhancing user interaction.",
//       "achievements": "Successfully delivered 25+ projects and increased client retention rate by 35%"
//     }
//   ],
//   "skills": [
//     {
//       "name": "Programming Languages",
//       "keywords": [
//         "Python",
//         "JavaScript",
//         "React",
//         "SQL"
//       ]
//     },
//     {
//       "name": "Tools",
//       "keywords": [
//         "AWS",
//         "Microsoft Azure",
//         "Hostinger H-Panel",
//         "Firebase"
//       ]
//     },
//     {
//       "name": "Frameworks",
//       "keywords": [
//         "Django",
//         "DRF",
//         "Material UI",
//         "Redux"
//       ]
//     },
//     {
//       "name": "Computer Proficiency",
//       "keywords": [
//         "DevOps",
//         "WordPress",
//         "API Integration",
//         "Deployment"
//       ]
//     }
//   ],
//   "projects": [
//     {
//       "title": "Winnow",
//       "description": "A real estate investment platform where users can view properties, invest shares, and track investment status.",
//       "technologiesUsed": [
//         "MERN Stack",
//         "MongoDB",
//         "Express.js",
//         "React",
//         "Node.js",
//         "Chakra UI"
//       ],
//       "url": "https://play.google.com/store/apps/details?id=com.writingassistantapp"
//     },
//     {
//       "title": "ExpediChat WebApp",
//       "description": "A digital marketing tool providing services like SEO content generation, PDF summarization, and file conversion.",
//       "technologiesUsed": [
//         "React",
//         "Redux",
//         "Material UI",
//         "Python",
//         "Django",
//         "Google OCR",
//         "ChatGPT API"
//       ],
//       "url": "https://expedichat.vercel.app/"
//     },
//     {
//       "title": "ExpediChat Android App",
//       "description": "Developed core features such as content outlining for blogs and YouTube ideas, integrating advanced file processing and API capabilities.",
//       "technologiesUsed": [
//         "Python",
//         "Django",
//         "Google OCR",
//         "ChatGPT API",
//         "DRF",
//         "MongoDB",
//         "Sqlite"
//       ],
//       "url": "https://www.winnow.biz/"
//     }
//   ],
//   "certifications": [
//     {
//       "name": "AWS Certified Cloud Practitioner",
//       "authority": "Amazon Web Services",
//       "date": "March 2023",
//       "description": "Foundational understanding of AWS Cloud concepts, services, and terminology"
//     },
//     {
//       "name": "Full Stack Web Development",
//       "authority": "Masai School",
//       "date": "January 2023",
//       "description": "Comprehensive training in MERN Stack development with hands-on projects"
//     }
//   ],
//   "languages": ["English", "Hindi", "Bengali"],
//   "extracurricularActivities": [
//     "Participated in Hackathons and coding competitions, securing top positions and enhancing problem-solving skills.",
//     "Volunteer work with local educational NGOs, teaching coding and web development to underprivileged students.",
//     "Organized and led a community meetup group for web developers, fostering knowledge sharing and networking."
//   ],
//   "socialWorks": [
//     "Teaching underprivileged children basic computer skills and programming fundamentals",
//     "Contributing to open-source projects for educational purposes",
//     "Mentoring junior developers in local coding communities"
//   ],
//   "interests": [
//     "Web Development",
//     "DevOps",
//     "API Integration",
//     "Project Management",
//     "WordPress Development"
//   ],
//   "awards": [{
//     "title": "Best Developer",
//     "date": "2023-01-01",
//     "awarder": "Tech Conference",
//     "summary": "Recognized for outstanding contributions to open-source projects."
//   }],
//   "work": [{
//     "company": "Tech Solutions Inc.",
//     "position": "Junior Full Stack Developer",
//     "startDate": "June 2021",
//     "endDate": "December 2021",
//     "location": "Patna, Bihar",
//     "highlights": "Developed responsive web applications using React and Node.js, collaborated with senior developers on complex projects"
//   }],
//   "references": [{
//     "name": "Rajesh Sharma",
//     "position": "Senior DevOps Engineer",
//     "company": "Ehatech Services Private Limited",
//     "contact": "rajesh.sharma@ehatech.com | +91 9876543210"
//   }],
//   "sectionName": {
//     personalInformation: "Personal Information",
//     about: "About",
//     education: "Education",
//     experience: "Work Experience",
//     skills: "Skills",
//     projects: "Projects",
//     certifications: "Certifications",
//     languages: "Languages",
//     extracurricularActivities: "Extracurricular Activities",
//     socialWorks: "Social Works",
//     interests: "Interests",
//     awards: "Awards",
//     work: "Work",
//     references: "References"
//   },
//   "designPanelConfig": {
//     "columnLayout": 1,
//     "color": {
//       "primary": "#70bfffff",
//       "secondary": "#23395d"
//     },
//     "fontSize": 3,
//     "sectionSpacing": 3,
//     "pageMargins": 2,
//     "fontStyle": "Arial, sans-serif"
//   }
// }

// export const data2 = {
//   "personalInformation": {
//     "firstName": "shivam",
//     "lastName": "KUMAR",
//     "email": "sk6201184579@gmail.com",
//     "phone": "+91 6201184579",
//     "address": "Sitamarhi, Patna, Bihar",
//     "linkedin": "https://www.linkedin.com/in/shankar-kumar-5a8aa5227/",
//     "GitHub": "https://github.com/Ppreedam",
//     "Portfolio": "https://ppreedam.github.io/"
//   },
//   "summary": "Highly skilled professional with expertise in MERN Stack, Python Django, and DevOps. Demonstrated success in developing and maintaining diverse web applications with strong focus on user experience and functionality. Experienced in managing deployments on cloud platforms like AWS and Microsoft Azure, and adept in API integration using cutting-edge technologies such as ChatGPT and Google OCR. Proven ability to lead projects to completion, ensuring high-quality standards within deadlines. A collaborative team player with excellent communication and multi-tasking abilities. Holds a B.A in English Honors and has a comprehensive background in Full Stack Web Development, with notable achievements including the development of ExpediChat and Winnow platforms.",
//   "education": [
//     {
//       "degree": "Course",
//       "major": "Web Development",
//       "institution": "Masai School",
//       "location": "",
//       "graduationDate": "Jan 2023",
//       "additionalDetails": ""
//     },
//     {
//       "degree": "B.A",
//       "major": "English Honors",
//       "institution": "University Name",
//       "location": "",
//       "graduationDate": "Sep 2021",
//       "additionalDetails": ""
//     }
//   ],
//   "experience": [
//     {
//       "position": "DevOps Manager",
//       "company": "Ehatech Services Private Limited",
//       "location": "Remote",
//       "startDate": "February 2023",
//       "endDate": "Present",
//       "responsibilities": "Streamlined deployment and operations by implementing AWS, Microsoft Azure, and Hostinger H-Panel, leading to an efficient utilization of resources and improved deployment speed.\nEnhanced project capabilities by integrating advanced functionalities using LLM model APIs such as Anyscale, ChatGPT, and Google OCR, resulting in more robust and feature-rich applications.\nLed multiple projects to successful completion within deadlines by maintaining high-quality standards, exceeding client expectations and contributing to overall company goals.",
//       "achievements": ""
//     },
//     {
//       "position": "WordPress Developer",
//       "company": "JIRUKSHA PVT LTD",
//       "location": "Patna, Bihar",
//       "startDate": "July 2021",
//       "endDate": "January 2023",
//       "responsibilities": "Developed and maintained WordPress websites with responsive design and optimal user experience, increasing customer satisfaction and engagement.\nCustomized plugins and themes to meet client requirements, improving website functionality and user interface, delivering tailored solutions and enhancing user interaction.",
//       "achievements": ""
//     }
//   ],
//   "skills": [
//     {
//       "name": "Programming Languages",
//       "keywords": [
//         "Python",
//         "JavaScript",
//         "React",
//         "SQL"
//       ]
//     },
//     {
//       "name": "Tools",
//       "keywords": [
//         "AWS",
//         "Microsoft Azure",
//         "Hostinger H-Panel",
//         "Firebase"
//       ]
//     },
//     {
//       "name": "Frameworks",
//       "keywords": [
//         "Django",
//         "DRF",
//         "Material UI",
//         "Redux"
//       ]
//     },
//     {
//       "name": "Computer Proficiency",
//       "keywords": [
//         "DevOps",
//         "WordPress",
//         "API Integration",
//         "Deployment"
//       ]
//     }
//   ],
//   "projects": [
//     {
//       "title": "Winnow",
//       "description": "A real estate investment platform where users can view properties, invest shares, and track investment status.",
//       "technologiesUsed": [
//         "MERN Stack",
//         "MongoDB",
//         "Express.js",
//         "React",
//         "Node.js",
//         "Chakra UI"
//       ],
//       "url": "https://play.google.com/store/apps/details?id=com.writingassistantapp"
//     },
//     {
//       "title": "ExpediChat WebApp",
//       "description": "A digital marketing tool providing services like SEO content generation, PDF summarization, and file conversion.",
//       "technologiesUsed": [
//         "React",
//         "Redux",
//         "Material UI",
//         "Python",
//         "Django",
//         "Google OCR",
//         "ChatGPT API"
//       ],
//       "url": "https://expedichat.vercel.app/"
//     },
//     {
//       "title": "ExpediChat Android App",
//       "description": "Developed core features such as content outlining for blogs and YouTube ideas, integrating advanced file processing and API capabilities.",
//       "technologiesUsed": [
//         "Python",
//         "Django",
//         "Google OCR",
//         "ChatGPT API",
//         "DRF",
//         "MongoDB",
//         "Sqlite"
//       ],
//       "url": "https://www.winnow.biz/"
//     }
//   ],
//   "certifications": [
//     {
//       "name": "",
//       "authority": "",
//       "date": "",
//       "description": ""
//     },
//     {
//       "name": "",
//       "authority": "",
//       "date": "",
//       "description": ""
//     }
//   ],
//   "languages": ["dfkdfj"],
//   "extracurricularActivities": [
//     "Participated in Hackathons and coding competitions, securing top positions and enhancing problem-solving skills.",
//     "Volunteer work with local educational NGOs, teaching coding and web development to underprivileged students.",
//     "Organized and led a community meetup group for web developers, fostering knowledge sharing and networking."
//   ],
//   "socialWorks": [],
//   "interests": [
//     "Web Development",
//     "DevOps",
//     "API Integration",
//     "Project Management",
//     "WordPress Development"
//   ],
//   "awards": [{
//     "title": "Best Developer",
//     "date": "2023-01-01",
//     "awarder": "Tech Conference",
//     "summary": "Recognized for outstanding contributions to open-source projects."
//   }],
//   "work": [{
//     "company": "",
//     "position": "",
//     "startDate": "",
//     "endDate": "",
//     "location": "",
//     "highlights": ""
//   }],
//   "references": [{
//     "name": "",
//     "position": "",
//     "company": "",
//     "contact": ""
//   }],
//   "designPanelConfig": {
//     "columnLayout": 1,
//     "color": {
//       "primary": "#70bfffff",
//       "secondary": "#23395d"
//     },
//     "fontSize": 3,
//     "sectionSpacing": 3,
//     "pageMargins": 2,
//     "fontStyle": "Arial, sans-serif"
//   }
// }

// ...existing code...


export const blankSectionTemplates = {
  personalInformation: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    linkedin: '',
    GitHub: '',
    Portfolio: ''
  },
  summary: '',
  education: [
    {
      degree: '',
      major: '',
      institution: '',
      location: '',
      graduationDate: '',
      additionalDetails: ''
    }
  ],
  experience: [
    {
      position: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      responsibilities: '',
      achievements: ''
    }
  ],
  skills: [
    {
      name: '',
      keywords: ['']
    }
  ],
  projects: [
    {
      title: '',
      description: '',
      technologiesUsed: [''],
      url: ''
    }
  ],
  certifications: [
    {
      name: '',
      authority: '',
      date: '',
      description: ''
    }
  ],
  languages: [''],
  extracurricularActivities: [''],
  socialWorks: [''],
  interests: [''],
  awards: [
    {
      title: '',
      date: '',
      awarder: '',
      summary: ''
    }
  ],
  work: [
    {
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      location: '',
      highlights: ''
    }
  ],
  references: [
    {
      name: '',
      position: '',
      company: '',
      contact: ''
    }
  ],
  custom: {
    heading: 'Custom Section',
    items: ['']
  }
};

// Deep clone helper
const clone = (val) => JSON.parse(JSON.stringify(val));

export function getBlankSectionValue(sectionKey) {
  if (sectionKey === 'custom') return clone(blankSectionTemplates.custom);
  const tmpl = blankSectionTemplates[sectionKey];
  return tmpl !== undefined ? clone(tmpl) : '';
}

export const initialResumeData = {
  personalInformation: {},
  sectionName: {
    personalInformation: 'Personal Information',
    about: 'About',
    education: 'Education',
    experience: 'Experience',
    skills: 'Skills',
    projects: 'Projects',
    certifications: 'Certifications',
    languages: 'Languages',
    extracurricularActivities: 'Extracurricular Activities',
    socialWorks: 'Social Works',
    interests: 'Interests',
    awards: 'Awards',
    work: 'Work',
    references: 'References',
  },
};

export function mapResumeData(raw) {
  const data = (raw && typeof raw === 'object') ? raw : {};

  const personalInfo = (data.personalInformation && typeof data.personalInformation === 'object')
    ? data.personalInformation
    : {};
  const hasPersonalInfo = Object.values(personalInfo).some(
    (value) => value && typeof value === 'string' && value.trim() !== ''
  );
  const hasKey = (k) => Object.prototype.hasOwnProperty.call(data, k);

  const pickList = (key, templateKey, predicate, mapper) => {
    if (!hasKey(key)) return null;
    const rawArr = Array.isArray(data[key]) ? data[key] : [];
    const filtered = predicate ? rawArr.filter(predicate) : rawArr;
    if (filtered.length > 0) return filtered.map(mapper);
    return clone(blankSectionTemplates[templateKey]);
  };

  const educationList = pickList(
    'education',
    'education',
    (edu) =>
      (edu.degree && edu.degree.trim()) ||
      (edu.major && edu.major.trim()) ||
      (edu.institution && edu.institution.trim()) ||
      (edu.graduationDate && edu.graduationDate.trim()),
    (edu) => ({
      degree: edu.degree || '',
      major: edu.major || '',
      institution: edu.institution || '',
      location: edu.location || '',
      graduationDate: edu.graduationDate || '',
      additionalDetails: edu.additionalDetails || '',
    })
  );

  const experienceList = pickList(
    'experience',
    'experience',
    (exp) =>
      (exp.position && exp.position.trim()) ||
      (exp.company && exp.company.trim()) ||
      (exp.responsibilities && exp.responsibilities.trim()),
    (exp) => ({
      position: exp.position || '',
      company: exp.company || '',
      location: exp.location || '',
      startDate: exp.startDate || '',
      endDate: exp.endDate || '',
      responsibilities: exp.responsibilities || '',
      achievements: exp.achievements || '',
    })
  );

  const skillsList = pickList(
    'skills',
    'skills',
    (s) =>
      s.name &&
      s.name.trim() !== '' &&
      Array.isArray(s.keywords) &&
      s.keywords.some((k) => k && k.trim() !== ''),
    (s) => ({
      name: s.name || '',
      keywords: (s.keywords || []).filter((k) => k && k.trim() !== ''),
    })
  );

  const projectsList = pickList(
    'projects',
    'projects',
    (p) =>
      (p.title && p.title.trim()) ||
      (p.description && p.description.trim()),
    (p) => ({
      title: p.title || '',
      description: p.description || '',
      technologiesUsed: p.technologiesUsed || [],
      url: p.url || '',
    })
  );

  const certificationsList = pickList(
    'certifications',
    'certifications',
    (c) =>
      (c.name && c.name.trim()) ||
      (c.authority && c.authority.trim()),
    (c) => ({
      name: c.name || '',
      authority: c.authority || '',
      date: c.date || '',
      description: c.description || '',
    })
  );

  // Awards: keep even blank entries so UI can add multiple placeholders (unlike filter behavior above)
  let awardsList = null;
  if (hasKey('awards')) {
    const rawArr = Array.isArray(data.awards) ? data.awards : [];
    const mapped = rawArr.map((a) => ({
      title: a.title || '',
      date: a.date || '',
      awarder: a.awarder || '',
      summary: a.summary || '',
    }));
    awardsList = mapped.length ? mapped : clone(blankSectionTemplates.awards);
  }

  const workList = pickList(
    'work',
    'work',
    (w) =>
      (w.company && w.company.trim()) ||
      (w.position && w.position.trim()) ||
      (w.highlights && w.highlights.trim()),
    (w) => ({
      company: w.company || '',
      position: w.position || '',
      startDate: w.startDate || '',
      endDate: w.endDate || '',
      location: w.location || '',
      highlights: w.highlights || '',
    })
  );

  const referencesList = pickList(
    'references',
    'references',
    (r) =>
      (r.name && r.name.trim()) ||
      (r.position && r.position.trim()) ||
      (r.company && r.company.trim()) ||
      (r.contact && r.contact.trim()),
    (r) => ({
      name: r.name || '',
      position: r.position || '',
      company: r.company || '',
      contact: r.contact || '',
    })
  );

  const listOrTemplate = (key) =>
    hasKey(key)
      ? (Array.isArray(data[key]) ? data[key] : clone(blankSectionTemplates[key]))
      : null;

  const languages = listOrTemplate('languages');
  const extracurricularActivities = listOrTemplate('extracurricularActivities');
  const socialWorks = listOrTemplate('socialWorks');
  const interestsList = listOrTemplate('interests');

  return {
    image: data.image || '',
    personalInformation: hasKey('personalInformation')
      ? (hasPersonalInfo ? personalInfo : clone(blankSectionTemplates.personalInformation))
      : null,
    summaryText: hasKey('summary')
      ? (typeof data.summary === 'string' ? data.summary : '')
      : null,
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
    customSection: hasKey('customSection')
      ? (data.customSection || clone(blankSectionTemplates.custom))
      : null,
    sectionNames: data.sectionName || {},
    designPanelConfig: data.designPanelConfig || {
      columnLayout: 1,
      color: { primary: '#70bfffff', secondary: '#23395d' },
      fontSize: 3,
      sectionSpacing: 3,
      pageMargins: 2,
      fontStyle: 'Arial, sans-serif',
    },
    originalData: data,
  };
}
