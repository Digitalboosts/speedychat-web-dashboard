/**
 * Template Configuration System
 * Defines how components should render for each template
 */

import { Underline } from "docx";
import { logger } from "src/utils/logger";

export const templateConfigs = {
  // Temp1 configurations
  temp1: {
    personalInformation: {
      layout: 'sidebar', // or 'header'
      header: {
        type: 'sectionHeading',
        style: {
          color: '#23395d',
          fontSize: 22,
          fontWeight: 700,
          marginBottom: 12,
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        },
      },
      item: {
        style: {
          padding: '4px 0',
        },
        fields: {
          firstName: {
            style: { fontSize: 20, fontWeight: 700, color: '#23395d' },
            placeholder: 'First Name',
          },
          lastName: {
            style: { fontSize: 20, fontWeight: 700, color: '#23395d' },
            placeholder: 'Last Name',
          },
          position: {
            style: { fontSize: 16, fontWeight: 500, color: '#3a4a6b' },
            placeholder: 'Position',
          },
          email: {
            style: { fontSize: 14, color: '#444' },
            placeholder: 'Email',
          },
          phone: {
            style: { fontSize: 14, color: '#444' },
            placeholder: 'Phone',
          },
          address: {
            style: { fontSize: 14, color: '#444' },
            placeholder: 'Address',
          },
          linkedin: {
            style: { fontSize: 14, color: '#0077b5' },
            placeholder: 'LinkedIn URL',
          },
          GitHub: {
            style: { fontSize: 14, color: '#333' },
            placeholder: 'GitHub URL',
          },
          Portfolio: {
            style: { fontSize: 14, color: '#333' },
            placeholder: 'Portfolio URL',
          },
        },
      },
    },
    summary: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#2ca58d',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          // marginBottom: '16px',
          // border: "1px solid blue",
        },
      },
      responsibilities: {
        style: {
          fontSize: '12px',
          lineHeight: '1.6',
          marginTop: '8px',
          color: '#333',
        },
      },
      style: {
        fontSize: '15px',
        lineHeight: '1.6',
        color: '#333',
      },
    },

    experience: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#2ca58d',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '0px',
          // border: "1px solid blue",
        },
      },
      container: {
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
      },
      item: {
        style: {
          marginBottom: '1px',
        },
        activeStyle: {
          backgroundColor: '#f0f0f0',
          padding: '5px',
          borderRadius: '4px',
        },
        fields: {
          position: {
            style: {
              fontSize: '15px',
              fontWeight: 600,
              color: '#333',
              marginBottom: '4px',
            },
          },
          company: {
            style: {
              fontSize: '14px',
              color: '#333',
              marginBottom: '4px',
            },
          },
          location: {
            style: {
              fontSize: '12px',
              color: '#666',
            },
          },
          dates: {
            style: {
              fontSize: '12px',
              color: '#666',
            },
          },
          responsibilities: {
            style: {
              fontSize: '12px',
              lineHeight: '1.2',
              marginTop: '8px',
              color: '#333',
            },
          },
          achievements: {
            style: {
              fontSize: '12px',
              lineHeight: '1.6',
              marginTop: '8px',
              color: '#333',
            },
          },
        },
      },
    },

    education: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#2ca58d',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '0px',
          // border: "1px solid blue",
        },
      },
      container: {
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
      },
      item: {
        style: {
          marginBottom: '16px',
        },
        activeStyle: {
          backgroundColor: '#f0f0f0',
          padding: '5px',
          borderRadius: '4px',
        },
        fields: {
          degree: {
            style: {
              fontSize: '16px',
              fontWeight: 600,
              color: '#333',
              marginBottom: '4px',
            },
          },
          institution: {
            style: {
              fontSize: '15px',
              color: '#333',
              marginBottom: '4px',
            },
          },
          location: {
            style: {
              fontSize: '14px',
              color: '#666',
            },
          },
          dates: {
            style: {
              fontSize: '14px',
              color: '#666',
            },
          },
          additionalDetails: {
            style: {
              fontSize: '15px',
              lineHeight: '1.6',
              marginTop: '8px',
              color: '#333',
            },
          },
        },
      },
    },

    projects: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#2ca58d',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '0px',
        },
      },
      container: {
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
      },
      item: {
        style: {
          marginBottom: '16px',
        },
        activeStyle: {
          backgroundColor: '#f0f0f0',
          padding: '5px',
          borderRadius: '4px',
        },
        fields: {
          title: {
            style: {
              fontSize: '16px',
              fontWeight: 600,
              color: '#333',
              // marginBottom: '4px',
            },
          },
          description: {
            style: {
              fontSize: '15px',
              lineHeight: '1.6',
              color: '#333',
              // marginBottom: '8px',
            },
          },
          technologies: {
            style: {
              fontSize: '14px',
              color: '#666',
              fontStyle: 'italic',
              marginBottom: '4px',
            },
          },
          url: {
            style: {
              fontSize: '14px',
              color: '#0077cc',
              textDecoration: 'underline',
            },
          },
        },
      },
    },

    certifications: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#2ca58d',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '0px',
        },
      },
      container: {
        style: {
          padding: '8px 0',
        },
      },
      item: {
        style: {
          background: '#fff',
          borderRadius: '6px',
          // padding: '12px 16px',
          // margin: '8px 0',
          boxShadow: '0 1px 4px rgba(0,0,0,0.03)',
        },
        activeStyle: {
          background: '#f0f4fa',
          boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
        },
        fields: {
          name: {
            label: 'Certification Name',
            placeholder: 'Click to edit certification name...',
            style: { fontWeight: 600, fontSize: 15, color: '#23395d' },
          },
          authority: {
            label: 'Authority',
            placeholder: 'Click to edit issuing authority...',
            style: { fontWeight: 500, fontSize: 14, color: '#3a4a6b' },
          },
          date: {
            label: 'Date',
            style: { fontSize: 12, color: '#3a4a6b' },
          },
          description: {
            label: 'Description',
            placeholder: 'Click to edit description...',
            style: { fontSize: 12, color: '#444', fontStyle: 'italic' },
          },
        },
      },
      layout: 'default', // or 'timeline'
      timeline: {
        dot: {
          show: false,
          style: {},
        },
        line: {
          show: false,
          style: {},
        },
      },
    },

    awards: {
      layout: 'standard', // or 'timeline'
      header: {
        type: 'sectionHeading',
        style: {
          color: '#2ca58d',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '0px',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        },
      },
      item: {
        style: {
          padding: '8px',
          borderRadius: '4px',
          cursor: 'pointer',
          background: '#fff',
          boxShadow: '0 1px 4px rgba(0,0,0,0.03)',
        },
        activeStyle: {
          backgroundColor: '#f0f4fa',
        },
        fields: {
          title: {
            style: {
              fontSize: '16px',
              fontWeight: 600,
              color: '#23395d',
              marginBottom: '4px',
            },
          },
          awarder: {
            style: {
              fontSize: '15px',
              color: '#3a4a6b',
              marginBottom: '4px',
            },
          },
          date: {
            style: {
              fontSize: '14px',
              color: '#3a4a6b',
              marginBottom: '8px',
              fontStyle: 'italic',
            },
          },
          summary: {
            style: {
              fontSize: '15px',
              lineHeight: '1.6',
              color: '#23395d',
            },
          },
        },
      },
      timeline: {
        dot: {
          show: false,
          style: {},
        },
        line: {
          show: false,
          style: {},
        },
      },
      emptyState: {
        message: 'Click the green Entry button to add an award',
        style: {
          color: '#666',
          fontSize: '90%',
        },
      },
    },

    extracurricularActivities: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#2ca58d',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '0px',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        },
      },
      item: {
        style: {
          padding: '8px',
          borderRadius: '4px',
          cursor: 'pointer',
        },
        activeStyle: {
          backgroundColor: '#f0f4fa',
        },
        fields: {
          activity: {
            style: {
              fontSize: '12px',
              lineHeight: '1.6',
              color: '#23395d',
              outline: 'none',
            },
            placeholder: 'Click to edit activity...',
          },
        },
      },
    },

    socialWorks: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#2ca58d',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '0px',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        },
      },
      item: {
        style: {
          padding: '8px',
          borderRadius: '4px',
          cursor: 'pointer',
        },
        activeStyle: {
          backgroundColor: '#f0f0f0',
        },
        fields: {
          work: {
            style: {
              fontSize: '15px',
              lineHeight: '1.6',
              color: '#333',
              outline: 'none',
            },
          },
        },
      },
    },

    references: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#2ca58d',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '0px',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        },
      },
      item: {
        style: {
          padding: '8px',
          borderRadius: '4px',
          cursor: 'pointer',
          background: '#fff',
          boxShadow: '0 1px 4px rgba(0,0,0,0.03)',
        },
        activeStyle: {
          backgroundColor: '#f0f4fa',
        },
        fields: {
          name: {
            style: { fontWeight: 600, fontSize: 16, color: '#23395d' },
            placeholder: 'Name',
          },
          position: {
            style: { fontWeight: 500, fontSize: 15, color: '#3a4a6b' },
            placeholder: 'Position',
          },
          company: {
            style: { fontSize: 14, color: '#444' },
            placeholder: 'Company',
          },
          contact: {
            style: { fontSize: 14, color: '#444' },
            placeholder: 'Contact',
          },
        },
      },
      emptyState: {
        message: 'No references added yet.',
        style: {
          color: '#888',
          fontStyle: 'italic',
        },
      },
    },

    skills: {
      layout: 'bullet-list',
      header: {
        type: 'sectionHeading',
        style: {
          color: 'red',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '0px',
          // border: "1px solid blue",
        },
      },
      container: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
      },
      item: {
        style: {
          fontSize: '15px',
          color: 'white',
          marginBottom: '4px',
          position: 'relative',
          paddingLeft: '12px',
          maxWidth: '100%',
          width: "auto"
        },
        bullet: {
          content: '•',
          color: '#2ca58d',
          fontSize: '16px',
          position: 'absolute',
          left: '0',
          top: '0',
        },
      },
    },

    interests: {
      layout: 'bullet-list',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#2ca58d',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '0px',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          marginTop: '8px',
          lineHeight: '1.6',
          minHeight: '20px',
        },
      },
      item: {
        style: {
          background: 'transparent',
          borderRadius: 4,
          padding: '2px 8px',
          minWidth: 60,
          cursor: 'pointer',
          outline: 'none',
          transition: 'background 0.2s, outline 0.2s',
          display: 'inline-block',
          color: '#222',
        },
        activeStyle: {
          background: 'rgba(112,191,255,0.15)',
          outline: '2px solid #70bfff',
        },
        fields: {
          interest: {
            style: {
              fontSize: '15px',
              color: '#222',
              minWidth: '60px',
              display: 'inline-block',
            },
            placeholder: 'Click to edit interest...',
          },
        },
      },
      emptyState: {
        message: 'No interests added yet.',
        style: {
          color: '#888',
          fontStyle: 'italic',
        },
      },
    },

    languages: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#333',
          fontSize: '16px',
          fontWeight: 600,
          marginBottom: '0px',
          textTransform: 'uppercase',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          marginTop: '8px',
          lineHeight: '1.6',
        },
      },
      item: {
        style: {
          padding: '2px 0',
          cursor: 'pointer',
          display: 'inline-block',
          fontSize: '12px',
          fontWeight: 400,
          minWidth: '80px',
          minHeight: '24px',
          verticalAlign: 'bottom',
          transition: 'all 0.2s ease',
        },
        activeStyle: {
          borderBottom: '2px solid #009669',
          background: 'rgba(0,150,105,0.1)',
        },
      },
    },
  },

  temp2: {
    summary: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#c19578',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '16px',
          borderBottom: '2px solid #c19578',
          paddingBottom: '6px',
          display: 'inline-block',
        },
      },
      style: {
        fontSize: '15px',
        lineHeight: '1.7',
        color: '#333',
        marginTop: '16px',
      },
    },
    personalInformation: {
      layout: 'header',
      style: {
        backgroundColor: '#fff',
        color: '#222',
        nameFontSize: 32,
        nameFontWeight: 700,
        nameColor: '#222',
        subtitleFontSize: 18,
        subtitleFontWeight: 500,
        infoFontSize: 14,
        infoColor: '#444',
        spacing: 24,
        headingVisible: false,
        minWidth: '100%',
      },
    },
    skills: {
      header: {
        type: 'pill',
        style: {
          background: '#70bfff',
          color: '#222',
          borderRadius: 20,
          padding: '6px 24px',
          fontWeight: 500,
          fontSize: 18,
          width: '100%',
          display: 'block',
          textAlign: 'left',
          marginBottom: 12,
          letterSpacing: 0.5,
          border: 'none',
          boxSizing: 'border-box',
        },
      },
      layout: 'plain-list', // Custom layout for temp2
      item: {
        style: {
          color: '#222',
          fontSize: 15,
          fontWeight: 400,
          marginRight: 8,
        },
      },
      container: {
        style: {
          width: '100%',
          marginTop: 0,
          marginBottom: 0,
          background: 'transparent',
          display: 'block',
          textAlign: 'left',
        },
      },
    },
    experience: {
      layout: 'cards',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#c19578',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '16px',
          borderBottom: '2px solid #c19578',
          paddingBottom: '6px',
          display: 'inline-block',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          marginTop: '16px',
        },
      },
      item: {
        style: {
          padding: '16px',
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          backgroundColor: '#fafafa',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        },
        activeStyle: {
          borderColor: '#c19578',
          backgroundColor: '#fff',
          boxShadow: '0 4px 12px rgba(193, 149, 120, 0.2)',
          transform: 'translateY(-2px)',
        },
        fields: {
          jobTitle: {
            style: {
              fontSize: '16px',
              fontWeight: 600,
              color: '#333',
              marginBottom: '4px',
            },
          },
          companyName: {
            style: {
              fontSize: '15px',
              color: '#c19578',
              fontWeight: 500,
              marginBottom: '4px',
            },
          },
          location: {
            style: {
              fontSize: '14px',
              color: '#666',
              marginBottom: '8px',
            },
          },
          date: {
            style: {
              fontSize: '14px',
              color: '#666',
              marginBottom: '8px',
              fontStyle: 'italic',
            },
          },
          description: {
            style: {
              fontSize: '15px',
              lineHeight: '1.6',
              color: '#333',
            },
          },
        },
      },
    },
    education: {
      layout: 'cards',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#c19578',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '16px',
          borderBottom: '2px solid #c19578',
          paddingBottom: '6px',
          display: 'inline-block',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          marginTop: '16px',
        },
      },
      item: {
        style: {
          padding: '16px',
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          backgroundColor: '#fafafa',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        },
        activeStyle: {
          borderColor: '#c19578',
          backgroundColor: '#fff',
          boxShadow: '0 4px 12px rgba(193, 149, 120, 0.2)',
          transform: 'translateY(-2px)',
        },
        fields: {
          degree: {
            style: {
              fontSize: '16px',
              fontWeight: 600,
              color: '#333',
              marginBottom: '4px',
            },
          },
          school: {
            style: {
              fontSize: '15px',
              color: '#c19578',
              fontWeight: 500,
              marginBottom: '4px',
            },
          },
          location: {
            style: {
              fontSize: '14px',
              color: '#666',
              marginBottom: '8px',
            },
          },
          date: {
            style: {
              fontSize: '14px',
              color: '#666',
              marginBottom: '8px',
              fontStyle: 'italic',
            },
          },
          achievements: {
            style: {
              fontSize: '14px',
              lineHeight: '1.6',
              marginTop: '8px',
              color: '#333',
              fontStyle: 'italic',
            },
          },
        },
      },
    },
    projects: {
      layout: 'cards',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#c19578',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '16px',
          borderBottom: '2px solid #c19578',
          paddingBottom: '6px',
          display: 'inline-block',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          marginTop: '16px',
        },
      },
      item: {
        style: {
          padding: '16px',
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          backgroundColor: '#fafafa',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        },
        activeStyle: {
          borderColor: '#c19578',
          backgroundColor: '#fff',
          boxShadow: '0 4px 12px rgba(193, 149, 120, 0.2)',
          transform: 'translateY(-2px)',
        },
        fields: {
          title: {
            style: {
              fontSize: '16px',
              fontWeight: 600,
              color: '#333',
              marginBottom: '4px',
            },
          },
          description: {
            style: {
              fontSize: '15px',
              lineHeight: '1.6',
              color: '#333',
              marginBottom: '8px',
            },
          },
          technologies: {
            style: {
              fontSize: '14px',
              color: '#c19578',
              fontStyle: 'italic',
              marginBottom: '4px',
            },
          },
          url: {
            style: {
              fontSize: '14px',
              color: '#0077cc',
              textDecoration: 'underline',
            },
          },
        },
      },
    },
    certifications: {
      layout: 'cards',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#c19578',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '16px',
          borderBottom: '2px solid #c19578',
          paddingBottom: '6px',
          display: 'inline-block',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          marginTop: '16px',
        },
      },
      item: {
        style: {
          padding: '16px',
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          backgroundColor: '#fafafa',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        },
        activeStyle: {
          borderColor: '#c19578',
          backgroundColor: '#fff',
          boxShadow: '0 4px 12px rgba(193, 149, 120, 0.2)',
          transform: 'translateY(-2px)',
        },
        fields: {
          name: {
            style: {
              fontSize: '16px',
              fontWeight: 600,
              color: '#333',
              marginBottom: '4px',
            },
          },
          authority: {
            style: {
              fontSize: '15px',
              color: '#c19578',
              fontWeight: 500,
              marginBottom: '4px',
            },
          },
          date: {
            style: {
              fontSize: '14px',
              color: '#666',
              marginBottom: '8px',
              fontStyle: 'italic',
            },
          },
          description: {
            style: {
              fontSize: '15px',
              lineHeight: '1.6',
              color: '#333',
            },
          },
        },
      },
    },
    extracurricularActivities: {
      layout: 'cards',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#c19578',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '16px',
          borderBottom: '2px solid #c19578',
          paddingBottom: '6px',
          display: 'inline-block',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          marginTop: '16px',
        },
      },
      item: {
        style: {
          padding: '16px',
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          backgroundColor: '#fafafa',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        },
        activeStyle: {
          borderColor: '#c19578',
          backgroundColor: '#fff',
          boxShadow: '0 4px 12px rgba(193, 149, 120, 0.2)',
          transform: 'translateY(-2px)',
        },
        fields: {
          activity: {
            style: {
              fontSize: '15px',
              lineHeight: '1.6',
              color: '#333',
              outline: 'none',
            },
          },
        },
      },
    },
    socialWorks: {
      layout: 'cards',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#c19578',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '16px',
          borderBottom: '2px solid #c19578',
          paddingBottom: '6px',
          display: 'inline-block',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          marginTop: '16px',
        },
      },
      item: {
        style: {
          padding: '16px',
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          backgroundColor: '#fafafa',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        },
        activeStyle: {
          borderColor: '#c19578',
          backgroundColor: '#fff',
          boxShadow: '0 4px 12px rgba(193, 149, 120, 0.2)',
          transform: 'translateY(-2px)',
        },
        fields: {
          work: {
            style: {
              fontSize: '15px',
              lineHeight: '1.6',
              color: '#333',
              outline: 'none',
            },
          },
        },
      },
    },
    awards: {
      layout: 'cards',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#c19578',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '16px',
          borderBottom: '2px solid #c19578',
          paddingBottom: '6px',
          display: 'inline-block',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          marginTop: '16px',
        },
      },
      item: {
        style: {
          padding: '16px',
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          backgroundColor: '#fafafa',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        },
        activeStyle: {
          borderColor: '#c19578',
          backgroundColor: '#fff',
          boxShadow: '0 4px 12px rgba(193, 149, 120, 0.2)',
          transform: 'translateY(-2px)',
        },
        fields: {
          title: {
            style: {
              fontSize: '16px',
              fontWeight: 600,
              color: '#333',
              marginBottom: '4px',
            },
          },
          awarder: {
            style: {
              fontSize: '15px',
              color: '#c19578',
              fontWeight: 500,
              marginBottom: '4px',
            },
          },
          date: {
            style: {
              fontSize: '14px',
              color: '#666',
              marginBottom: '8px',
              fontStyle: 'italic',
            },
          },
          summary: {
            style: {
              fontSize: '15px',
              lineHeight: '1.6',
              color: '#333',
            },
          },
        },
      },
    },
    languages: {
      layout: 'pills',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#c19578',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '16px',
          borderBottom: '2px solid #c19578',
          paddingBottom: '6px',
          display: 'inline-block',
        },
      },
      container: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
        marginTop: '16px',
      },
      item: {
        type: 'pill',
        style: {
          background: 'linear-gradient(135deg, #c19578 0%, #a67c52 100%)',
          color: 'white',
          padding: '8px 16px',
          borderRadius: '20px',
          fontSize: '14px',
          fontWeight: 500,
          cursor: 'pointer',
          border: 'none',
          transition: 'all 0.2s ease',
          display: 'inline-block',
          lineHeight: '1.2',
        },
        activeStyle: {
          transform: 'scale(1.05)',
          boxShadow: '0 4px 12px rgba(193, 149, 120, 0.3)',
          outline: '2px solid #c19578',
          outlineOffset: '2px',
        },
        hoverEffects: true,
      },
      emptyState: {
        message: 'Click "Add" to add your first language',
        style: {
          color: '#666',
          fontStyle: 'italic',
          fontSize: '14px',
          textAlign: 'center',
          padding: '20px',
          border: '2px dashed #ddd',
          borderRadius: '8px',
          marginTop: '16px',
        },
      },
    },
  },

  europass: {
    personalInformation: {
      layout: 'header',
      style: {
        backgroundColor: '#ffffff',
        color: '#2c3e50',
        nameFontSize: 28,
        nameFontWeight: 700,
        nameColor: '#2c3e50',
        subtitleFontSize: 16,
        subtitleFontWeight: 500,
        subtitleColor: '#34495e',
        infoFontSize: 14,
        infoColor: '#34495e',
        spacing: 20,
        headingVisible: false,
        minWidth: '100%',
        borderBottom: '2px solid #3498db',
        paddingBottom: '16px',
      },
    },
    summary: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#2ca58d',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          // marginBottom: '16px',
          // border: "1px solid blue",
        },
      },
      responsibilities: {
        style: {
          fontSize: '12px',
          lineHeight: '1.6',
          marginTop: '8px',
          color: '#333',
        },
      },
      style: {
        fontSize: '15px',
        lineHeight: '1.6',
        color: '#333',
      },
    },
    experience: {
      header: {
        style: {
          fontSize: 14,
          fontWeight: 'bold',
          color: '#000',
          display: 'flex',
          alignItems: 'center',
          marginBottom: 20,
          gap: 10,
          textTransform: 'uppercase',
          letterSpacing: '1px',
        },
        dotStyle: {
          width: '10px',
          height: '10px',
          backgroundColor: '#000',
          borderRadius: '50%',
        },
        lineStyle: {
          flex: 1,
          height: '1px',
          backgroundColor: '#000',
        },
      },
      container: {
        marginBottom: '30px',
      },
      item: {
        style: {
          marginBottom: '25px',
          padding: '10px',
          borderRadius: '4px',
          backgroundColor: 'transparent',
          cursor: 'pointer',
        },
        dateStyle: {
          fontSize: '13px',
          color: '#666',
          marginBottom: '8px',
          fontWeight: 'bold',
        },
        positionStyle: {
          fontSize: '14px',
          fontWeight: 'bold',
          color: '#000',
          marginBottom: '10px',
          textTransform: 'uppercase',
        },
        companyStyle: {
          fontWeight: 'normal',
          color: '#666',
        },
        responsibilitiesStyle: {
          fontSize: '11px',
          color: '#000',
          lineHeight: '1.4',
          marginLeft: '0px',
        },
        bulletStyle: {
          color: '#000',
          fontSize: '12px',
          lineHeight: '1.4',
          marginTop: '2px',
          flexShrink: 0,
        },
      },
    },
    education: {
      header: {
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          marginBottom: '20px',
        },
        dotStyle: {
          width: '10px',
          height: '10px',
          backgroundColor: '#000',
          borderRadius: '50%',
        },
        lineStyle: {
          flex: 1,
          height: '1px',
          backgroundColor: '#000',
        },
        headingStyle: {
          fontSize: '14px',
          fontWeight: 'bold',
          color: '#000',
          margin: '0',
          textTransform: 'uppercase',
          letterSpacing: '1px',
        },
      },
      container: {
        marginBottom: '30px',
      },
      item: {
        style: {
          marginBottom: '20px',
          padding: '10px',
          borderRadius: '4px',
          backgroundColor: 'transparent',
          cursor: 'pointer',
        },
        dateStyle: {
          fontSize: '13px',
          color: '#666',
          marginBottom: '8px',
          fontWeight: 'bold',
        },
        degreeStyle: {
          fontSize: '14px',
          fontWeight: 'bold',
          color: '#000',
          marginBottom: '4px',
          textTransform: 'uppercase',
        },
        institutionStyle: {
          color: '#666',
          fontWeight: 'normal',
        },
        levelStyle: {
          fontSize: '13px',
          color: '#666',
          marginBottom: '8px',
          fontWeight: 'bold',
        },
      },
    },
    skills: {
      layout: 'bullet-list',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#2F5496',
          fontSize: '14px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '10px',
        },
      },
      container: {
        marginBottom: '20px',
        padding: '0',
      },
      item: {
        style: {
          fontSize: '12px',
          color: '#003d7a',
          background: 'none',
          border: 'none',
          marginBottom: '6px',
          padding: '0 0 0 12px',
          position: 'relative',
        },
        bullet: {
          content: '•',
          style: {
            color: '#003d7a',
            fontWeight: 700,
            marginRight: '8px',
          },
        },
        activeStyle: {
          background: 'rgba(0,61,122,0.07)',
          borderRadius: '3px',
        },
      },
    },
    personalInformation: {
      layout: 'header',
      style: {
        backgroundColor: '#ffffff',
        color: '#2c3e50',
        nameFontSize: 28,
        nameFontWeight: 700,
        nameColor: '#2c3e50',
        subtitleFontSize: 16,
        subtitleFontWeight: 500,
        subtitleColor: '#34495e',
        infoFontSize: 14,
        infoColor: '#34495e',
        spacing: 20,
        headingVisible: false,
        minWidth: '100%',
        borderBottom: '2px solid #3498db',
        paddingBottom: '16px',
      },
    },
    projects: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#3498db',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '16px',
        },
      },
      item: {
        style: {
          marginBottom: '16px',
          padding: '12px',
          backgroundColor: '#f8f9fa',
          borderRadius: '6px',
          borderLeft: '4px solid #3498db',
        },
        fields: {
          title: {
            style: {
              fontSize: '16px',
              fontWeight: 600,
              color: '#2c3e50',
              marginBottom: '4px',
            },
          },
          description: {
            style: {
              fontSize: '14px',
              lineHeight: '1.6',
              color: '#34495e',
            },
          },
          technologies: {
            style: {
              fontSize: '13px',
              color: '#3498db',
              fontWeight: 500,
              marginTop: '8px',
            },
          },
        },
      },
    },
    certifications: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#3498db',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '16px',
        },
      },
      item: {
        style: {
          marginBottom: '12px',
          padding: '10px',
          backgroundColor: '#f8f9fa',
          borderRadius: '4px',
        },
        fields: {
          name: {
            style: {
              fontSize: '15px',
              fontWeight: 600,
              color: '#2c3e50',
            },
          },
          authority: {
            style: {
              fontSize: '14px',
              color: '#3498db',
              fontWeight: 500,
            },
          },
          date: {
            style: {
              fontSize: '13px',
              color: '#7f8c8d',
            },
          },
        },
      },
    },
    languages: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#3498db',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '16px',
        },
      },
      item: {
        style: {
          display: 'flex',
          justifyContent: 'space-between',
          padding: '8px 0',
          borderBottom: '1px solid #ecf0f1',
          fontSize: '14px',
          color: '#34495e',
        },
      },
    },
    interests: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#3498db',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '16px',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
        },
      },
      item: {
        style: {
          background: '#ecf0f1',
          padding: '6px 12px',
          borderRadius: '4px',
          fontSize: '13px',
          color: '#34495e',
        },
        fields: {
          interest: {
            style: {
              fontSize: '13px',
              color: '#34495e',
            },
          },
        },
      },
    },
    awards: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#3498db',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '16px',
        },
      },
      item: {
        style: {
          marginBottom: '16px',
          padding: '12px',
          backgroundColor: '#f8f9fa',
          borderRadius: '6px',
        },
        fields: {
          title: {
            style: {
              fontSize: '15px',
              fontWeight: 600,
              color: '#2c3e50',
            },
          },
          awarder: {
            style: {
              fontSize: '14px',
              color: '#3498db',
            },
          },
          date: {
            style: {
              fontSize: '13px',
              color: '#7f8c8d',
            },
          },
          summary: {
            style: {
              fontSize: '14px',
              lineHeight: '1.6',
              color: '#34495e',
              marginTop: '8px',
            },
          },
        },
      },
    },
    extracurricularActivities: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#3498db',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '16px',
        },
      },
      item: {
        style: {
          marginBottom: '8px',
          padding: '8px',
          backgroundColor: '#f8f9fa',
          borderRadius: '4px',
        },
        fields: {
          activity: {
            style: {
              fontSize: '14px',
              color: '#34495e',
              lineHeight: '1.5',
            },
          },
        },
      },
    },
    socialWorks: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#3498db',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '16px',
        },
      },
      item: {
        style: {
          marginBottom: '8px',
          padding: '8px',
          backgroundColor: '#f8f9fa',
          borderRadius: '4px',
        },
        fields: {
          work: {
            style: {
              fontSize: '14px',
              color: '#34495e',
              lineHeight: '1.5',
            },
          },
        },
      },
    },
    references: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#3498db',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '16px',
        },
      },
      item: {
        style: {
          marginBottom: '16px',
          padding: '12px',
          backgroundColor: '#f8f9fa',
          borderRadius: '6px',
        },
        fields: {
          name: {
            style: {
              fontSize: '15px',
              fontWeight: 600,
              color: '#2c3e50',
            },
          },
          position: {
            style: {
              fontSize: '14px',
              color: '#3498db',
            },
          },
          company: {
            style: {
              fontSize: '14px',
              color: '#34495e',
            },
          },
          contact: {
            style: {
              fontSize: '14px',
              color: '#34495e',
            },
          },
        },
      },
    },
  },

  // Temp3 with horizontal line at top of skills section
  temp3: {
    skills: {
      layout: 'bullet-list',
      topLine: {
        show: true,
        style: {
          width: '100%',
          height: '2px',
          background: '#2ca58d',
          margin: '0 0 16px 0',
          borderRadius: '2px',
          opacity: 0.7,
        }
      },
      header: {
        type: 'sectionHeading',
        position: 'left', // Header on left side
        style: {
          color: '#2ca58d',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '0px',
          borderBottom: 'none', // Remove underline from heading
          paddingBottom: '0px',
          display: 'inline-block',
          width: '150px',
          flexShrink: 0,
        },
      },
      container: {
        display: 'flex',
        gap: '32px',
        alignItems: 'flex-start',
        marginTop: '0px',
      },
      skillsGrid: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '8px 24px',
        flex: 1,
        lineHeight: 1.4,
      },
      item: {
        type: 'bullet-item',
        style: {
          padding: '4px 0',
          fontSize: '14px',
          color: '#333',
          cursor: 'pointer',
          position: 'relative',
          paddingLeft: '16px',
          lineHeight: '1.4',
        },
        activeStyle: {
          backgroundColor: 'rgba(44, 165, 141, 0.1)',
          outline: '1px dashed #2ca58d',
          borderRadius: '2px',
        },
        hoverEffects: false,
        bullet: {
          content: '•',
          style: {
            position: 'absolute',
            left: '0',
            top: '4px',
            color: '#333',
            fontWeight: 'bold',
            fontSize: '14px',
          }
        }
      },
      emptyState: {
        message: 'Click "Add" to add your first skill',
        style: {
          color: '#666',
          fontStyle: 'italic',
          fontSize: '14px',
          textAlign: 'left',
          padding: '8px 0',
          gridColumn: '1 / -1',
        },
      },
    },
    experience: {
      layout: 'horizontal-split',
      customComponent: 'ExperienceItemTemp3',
      header: {
        type: 'sectionHeading',
        position: 'left',
        style: {
          color: '#2ca58d',
          fontWeight: 900,
          fontSize: 18,
          letterSpacing: 0.8,
          textTransform: 'uppercase',
          marginTop: 10,
          marginBottom: 6,
          lineHeight: 1.2,
          width: '18%',
          flexShrink: 0,
          textAlign: 'left',
          fontFamily: 'Arial, sans-serif',
        },
      },
      container: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '24px',
        width: '100%',
      },
      divider: {
        show: true,
        style: {
          width: '100%',
          height: 3,
          background: '#2ca58d',
          borderRadius: 1,
          opacity: 0.9,
          marginBottom: 16,
        },
      },
      contentArea: {
        style: {
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        },
      },
      item: {
        type: 'custom',
        style: {
          marginBottom: '20px',
        },
        activeStyle: {
          border: '2px solid #2ca58d',
          borderRadius: 8,
          padding: '12px',
          backgroundColor: 'rgba(44, 165, 141, 0.03)',
        },
      },
    },
    education: {
      layout: 'timeline',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#2ca58d',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '20px',
        },
      },
      container: {
        style: {
          position: 'relative',
          marginTop: '20px',
        },
      },
      timeline: {
        line: {
          style: {
            position: 'absolute',
            left: '12px',
            top: '0',
            bottom: '0',
            width: '2px',
            backgroundColor: '#2ca58d',
            opacity: 0.3,
          },
        },
        dot: {
          style: {
            position: 'absolute',
            left: '8px',
            top: '8px',
            width: '10px',
            height: '10px',
            backgroundColor: '#2ca58d',
            borderRadius: '50%',
            border: '2px solid white',
            boxShadow: '0 0 0 1px #2ca58d',
            zIndex: 1,
          },
        },
      },
      item: {
        style: {
          position: 'relative',
          paddingLeft: '40px',
          marginBottom: '24px',
          cursor: 'pointer',
        },
        activeStyle: {
          backgroundColor: 'rgba(44, 165, 141, 0.05)',
          outline: '1px dashed #2ca58d',
          borderRadius: '4px',
          padding: '8px',
          paddingLeft: '48px',
          marginLeft: '-8px',
        },
        fields: {
          degree: {
            style: {
              fontSize: '16px',
              fontWeight: 600,
              color: '#333',
              marginBottom: '4px',
            },
          },
          school: {
            style: {
              fontSize: '15px',
              color: '#2ca58d',
              fontWeight: 500,
              marginBottom: '4px',
            },
          },
          location: {
            style: {
              fontSize: '14px',
              color: '#666',
              marginBottom: '4px',
            },
          },
          date: {
            style: {
              fontSize: '14px',
              color: '#666',
              marginBottom: '8px',
              fontStyle: 'italic',
            },
          },
          achievements: {
            style: {
              fontSize: '14px',
              lineHeight: '1.6',
              marginTop: '8px',
              color: '#333',
              fontStyle: 'italic',
            },
          },
        },
      },
    },
    projects: {
      layout: 'timeline',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#2ca58d',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '20px',
        },
      },
      container: {
        style: {
          position: 'relative',
          marginTop: '20px',
        },
      },
      timeline: {
        line: {
          style: {
            position: 'absolute',
            left: '12px',
            top: '0',
            bottom: '0',
            width: '2px',
            backgroundColor: '#2ca58d',
            opacity: 0.3,
          },
        },
        dot: {
          style: {
            position: 'absolute',
            left: '8px',
            top: '8px',
            width: '10px',
            height: '10px',
            backgroundColor: '#2ca58d',
            borderRadius: '50%',
            border: '2px solid white',
            boxShadow: '0 0 0 1px #2ca58d',
            zIndex: 1,
          },
        },
      },
      item: {
        style: {
          position: 'relative',
          paddingLeft: '40px',
          marginBottom: '24px',
          cursor: 'pointer',
        },
        activeStyle: {
          backgroundColor: 'rgba(44, 165, 141, 0.05)',
          outline: '1px dashed #2ca58d',
          borderRadius: '4px',
          padding: '8px',
          paddingLeft: '48px',
          marginLeft: '-8px',
        },
        fields: {
          title: {
            style: {
              fontSize: '16px',
              fontWeight: 600,
              color: '#333',
              marginBottom: '4px',
            },
          },
          description: {
            style: {
              fontSize: '15px',
              lineHeight: '1.6',
              color: '#333',
              marginBottom: '8px',
            },
          },
          technologies: {
            style: {
              fontSize: '14px',
              color: '#2ca58d',
              fontStyle: 'italic',
              marginBottom: '4px',
            },
          },
          url: {
            style: {
              fontSize: '14px',
              color: '#0077cc',
              textDecoration: 'underline',
            },
          },
        },
      },
    },
    certifications: {
      layout: 'timeline',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#2ca58d',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '20px',
        },
      },
      container: {
        style: {
          position: 'relative',
          marginTop: '20px',
        },
      },
      timeline: {
        line: {
          style: {
            position: 'absolute',
            left: '12px',
            top: '0',
            bottom: '0',
            width: '2px',
            backgroundColor: '#2ca58d',
            opacity: 0.3,
          },
        },
        dot: {
          style: {
            position: 'absolute',
            left: '8px',
            top: '8px',
            width: '10px',
            height: '10px',
            backgroundColor: '#2ca58d',
            borderRadius: '50%',
            border: '2px solid white',
            boxShadow: '0 0 0 1px #2ca58d',
            zIndex: 1,
          },
        },
      },
      item: {
        style: {
          position: 'relative',
          paddingLeft: '40px',
          marginBottom: '24px',
          cursor: 'pointer',
        },
        activeStyle: {
          backgroundColor: 'rgba(44, 165, 141, 0.05)',
          outline: '1px dashed #2ca58d',
          borderRadius: '4px',
          padding: '8px',
          paddingLeft: '48px',
          marginLeft: '-8px',
        },
        fields: {
          name: {
            style: {
              fontSize: '16px',
              fontWeight: 600,
              color: '#333',
              marginBottom: '4px',
            },
          },
          authority: {
            style: {
              fontSize: '15px',
              color: '#2ca58d',
              fontWeight: 500,
              marginBottom: '4px',
            },
          },
          date: {
            style: {
              fontSize: '14px',
              color: '#666',
              marginBottom: '8px',
              fontStyle: 'italic',
            },
          },
          description: {
            style: {
              fontSize: '15px',
              lineHeight: '1.6',
              color: '#333',
            },
          },
        },
      },
    },
    extracurricularActivities: {
      layout: 'timeline',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#2ca58d',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '20px',
        },
      },
      container: {
        style: {
          position: 'relative',
          marginTop: '20px',
        },
      },
      timeline: {
        line: {
          style: {
            position: 'absolute',
            left: '12px',
            top: '0',
            bottom: '0',
            width: '2px',
            backgroundColor: '#2ca58d',
            opacity: 0.3,
          },
        },
        dot: {
          style: {
            position: 'absolute',
            left: '8px',
            top: '8px',
            width: '10px',
            height: '10px',
            backgroundColor: '#2ca58d',
            borderRadius: '50%',
            border: '2px solid white',
            boxShadow: '0 0 0 1px #2ca58d',
            zIndex: 1,
          },
        },
      },
      item: {
        style: {
          position: 'relative',
          paddingLeft: '40px',
          marginBottom: '24px',
          cursor: 'pointer',
        },
        activeStyle: {
          backgroundColor: 'rgba(44, 165, 141, 0.05)',
          outline: '1px dashed #2ca58d',
          borderRadius: '4px',
          padding: '8px',
          paddingLeft: '48px',
          marginLeft: '-8px',
        },
        fields: {
          activity: {
            style: {
              fontSize: '15px',
              lineHeight: '1.6',
              color: '#333',
              outline: 'none',
            },
          },
        },
      },
    },
    socialWorks: {
      layout: 'timeline',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#2ca58d',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '20px',
        },
      },
      container: {
        style: {
          position: 'relative',
          marginTop: '20px',
        },
      },
      timeline: {
        line: {
          style: {
            position: 'absolute',
            left: '12px',
            top: '0',
            bottom: '0',
            width: '2px',
            backgroundColor: '#2ca58d',
            opacity: 0.3,
          },
        },
        dot: {
          style: {
            position: 'absolute',
            left: '8px',
            top: '8px',
            width: '10px',
            height: '10px',
            backgroundColor: '#2ca58d',
            borderRadius: '50%',
            border: '2px solid white',
            boxShadow: '0 0 0 1px #2ca58d',
            zIndex: 1,
          },
        },
      },
      item: {
        style: {
          position: 'relative',
          paddingLeft: '40px',
          marginBottom: '24px',
          cursor: 'pointer',
        },
        activeStyle: {
          backgroundColor: 'rgba(44, 165, 141, 0.05)',
          outline: '1px dashed #2ca58d',
          borderRadius: '4px',
          padding: '8px',
          paddingLeft: '48px',
          marginLeft: '-8px',
        },
        fields: {
          work: {
            style: {
              fontSize: '15px',
              lineHeight: '1.6',
              color: '#333',
              outline: 'none',
            },
          },
        },
      },
    },
    personalInformation: {
      layout: 'sidebar',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#2ca58d',
          fontSize: 22,
          fontWeight: 700,
          marginBottom: 12,
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        },
      },
      item: {
        style: {
          padding: '4px 0',
        },
        fields: {
          firstName: {
            style: { fontSize: 20, fontWeight: 700, color: '#2ca58d' },
            placeholder: 'First Name',
          },
          lastName: {
            style: { fontSize: 20, fontWeight: 700, color: '#2ca58d' },
            placeholder: 'Last Name',
          },
          position: {
            style: { fontSize: 16, fontWeight: 500, color: '#3a4a6b' },
            placeholder: 'Position',
          },
          email: {
            style: { fontSize: 14, color: '#444' },
            placeholder: 'Email',
          },
          phone: {
            style: { fontSize: 14, color: '#444' },
            placeholder: 'Phone',
          },
          address: {
            style: { fontSize: 14, color: '#444' },
            placeholder: 'Address',
          },
          linkedin: {
            style: { fontSize: 14, color: '#0077b5' },
            placeholder: 'LinkedIn URL',
          },
          GitHub: {
            style: { fontSize: 14, color: '#333' },
            placeholder: 'GitHub URL',
          },
          Portfolio: {
            style: { fontSize: 14, color: '#333' },
            placeholder: 'Portfolio URL',
          },
        },
      },
    },
    summary: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#2ca58d',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '16px',
        },
      },
      style: {
        fontSize: '15px',
        lineHeight: '1.6',
        color: '#333',
      },
    },
    awards: {
      layout: 'timeline',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#2ca58d',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '20px',
        },
      },
      timeline: {
        line: {
          show: true,
          style: {
            position: 'absolute',
            left: '12px',
            top: '0',
            bottom: '0',
            width: '2px',
            backgroundColor: '#2ca58d',
            opacity: 0.3,
          },
        },
        dot: {
          show: true,
          style: {
            position: 'absolute',
            left: '8px',
            top: '8px',
            width: '10px',
            height: '10px',
            backgroundColor: '#2ca58d',
            borderRadius: '50%',
            border: '2px solid white',
            boxShadow: '0 0 0 1px #2ca58d',
            zIndex: 1,
          },
        },
      },
      item: {
        style: {
          position: 'relative',
          paddingLeft: '40px',
          marginBottom: '24px',
        },
        fields: {
          title: {
            style: {
              fontSize: '16px',
              fontWeight: 600,
              color: '#333',
              marginBottom: '4px',
            },
          },
          awarder: {
            style: {
              fontSize: '15px',
              color: '#2ca58d',
              fontWeight: 500,
              marginBottom: '4px',
            },
          },
          date: {
            style: {
              fontSize: '14px',
              color: '#666',
              marginBottom: '8px',
              fontStyle: 'italic',
            },
          },
          summary: {
            style: {
              fontSize: '14px',
              lineHeight: '1.6',
              color: '#333',
            },
          },
        },
      },
    },
    interests: {
      layout: 'bullet-list',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#2ca58d',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '16px',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          marginTop: '8px',
          lineHeight: '1.6',
          minHeight: '20px',
        },
      },
      item: {
        style: {
          background: 'transparent',
          borderRadius: 4,
          padding: '2px 8px',
          minWidth: 60,
          cursor: 'pointer',
          outline: 'none',
          transition: 'background 0.2s, outline 0.2s',
          display: 'inline-block',
          color: '#222',
          position: 'relative',
          paddingLeft: '12px',
        },
        bullet: {
          content: '•',
          color: '#2ca58d',
          fontSize: '16px',
          position: 'absolute',
          left: '0',
          top: '0',
        },
        fields: {
          interest: {
            style: {
              fontSize: '15px',
              color: '#222',
              minWidth: '60px',
              display: 'inline-block',
            },
            placeholder: 'Click to edit interest...',
          },
        },
      },
    },
    languages: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#2ca58d',
          fontSize: '16px',
          fontWeight: 600,
          marginBottom: '16px',
          textTransform: 'uppercase',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          marginTop: '8px',
          lineHeight: '1.6',
        },
      },
      item: {
        style: {
          padding: '2px 0',
          cursor: 'pointer',
          display: 'inline-block',
          fontSize: '14px',
          fontWeight: 400,
          minWidth: '80px',
          minHeight: '24px',
          verticalAlign: 'bottom',
          transition: 'all 0.2s ease',
          color: '#333',
        },
        activeStyle: {
          borderBottom: '2px solid #2ca58d',
          background: 'rgba(44,165,141,0.1)',
        },
      },
    },
  },

  // Temp4 - Minimal and clean design
  temp4: {
    skills: {
      layout: 'minimal-list',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#222',
          fontSize: '14px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '12px',
          borderBottom: '1px solid #ddd',
          paddingBottom: '4px',
          display: 'inline-block',
        },
      },
      container: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '4px 12px',
        marginTop: '12px',
        lineHeight: 1.5,
      },
      item: {
        type: 'minimal-text',
        style: {
          fontSize: '14px',
          color: '#333',
          cursor: 'pointer',
          padding: '2px 4px',
          borderRadius: '2px',
          position: 'relative',
        },
        activeStyle: {
          backgroundColor: 'rgba(34, 34, 34, 0.05)',
          outline: '1px solid #ddd',
        },
        separator: {
          content: '•',
          style: {
            margin: '0 8px',
            color: '#ccc',
            fontSize: '12px',
          }
        },
        hoverEffects: false,
      },
      emptyState: {
        message: 'Click "Add" to add your first skill',
        style: {
          color: '#666',
          fontStyle: 'italic',
          fontSize: '14px',
          textAlign: 'left',
          padding: '8px 0',
        },
      },
    },
    experience: {
      layout: 'minimal',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#222',
          fontSize: '14px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '12px',
          borderBottom: '1px solid #ddd',
          paddingBottom: '4px',
          display: 'inline-block',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          marginTop: '12px',
        },
      },
      item: {
        style: {
          cursor: 'pointer',
          padding: '4px',
          borderRadius: '2px',
        },
        activeStyle: {
          backgroundColor: 'rgba(34, 34, 34, 0.05)',
          outline: '1px solid #ddd',
        },
        fields: {
          jobTitle: {
            style: {
              fontSize: '15px',
              fontWeight: 600,
              color: '#222',
              marginBottom: '2px',
            },
          },
          companyName: {
            style: {
              fontSize: '14px',
              color: '#666',
              marginBottom: '2px',
            },
          },
          location: {
            style: {
              fontSize: '13px',
              color: '#888',
              marginBottom: '4px',
            },
          },
          date: {
            style: {
              fontSize: '13px',
              color: '#888',
              marginBottom: '6px',
              fontStyle: 'italic',
            },
          },
          description: {
            style: {
              fontSize: '14px',
              lineHeight: '1.5',
              color: '#444',
            },
          },
        },
      },
    },
    education: {
      layout: 'minimal',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#222',
          fontSize: '14px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '12px',
          borderBottom: '1px solid #ddd',
          paddingBottom: '4px',
          display: 'inline-block',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          marginTop: '12px',
        },
      },
      item: {
        style: {
          cursor: 'pointer',
          padding: '4px',
          borderRadius: '2px',
        },
        activeStyle: {
          backgroundColor: 'rgba(34, 34, 34, 0.05)',
          outline: '1px solid #ddd',
        },
        fields: {
          degree: {
            style: {
              fontSize: '15px',
              fontWeight: 600,
              color: '#222',
              marginBottom: '2px',
            },
          },
          school: {
            style: {
              fontSize: '14px',
              color: '#666',
              marginBottom: '2px',
            },
          },
          location: {
            style: {
              fontSize: '13px',
              color: '#888',
              marginBottom: '4px',
            },
          },
          date: {
            style: {
              fontSize: '13px',
              color: '#888',
              marginBottom: '6px',
              fontStyle: 'italic',
            },
          },
          achievements: {
            style: {
              fontSize: '13px',
              lineHeight: '1.5',
              marginTop: '4px',
              color: '#666',
              fontStyle: 'italic',
            },
          },
        },
      },
    },
    projects: {
      layout: 'minimal',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#222',
          fontSize: '14px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '12px',
          borderBottom: '1px solid #ddd',
          paddingBottom: '4px',
          display: 'inline-block',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          marginTop: '12px',
        },
      },
      item: {
        style: {
          cursor: 'pointer',
          padding: '4px',
          borderRadius: '2px',
        },
        activeStyle: {
          backgroundColor: 'rgba(34, 34, 34, 0.05)',
          outline: '1px solid #ddd',
        },
        fields: {
          title: {
            style: {
              fontSize: '15px',
              fontWeight: 600,
              color: '#222',
              marginBottom: '2px',
            },
          },
          description: {
            style: {
              fontSize: '14px',
              lineHeight: '1.5',
              color: '#444',
              marginBottom: '4px',
            },
          },
          technologies: {
            style: {
              fontSize: '13px',
              color: '#888',
              fontStyle: 'italic',
              marginBottom: '2px',
            },
          },
          url: {
            style: {
              fontSize: '13px',
              color: '#0077cc',
              textDecoration: 'underline',
            },
          },
        },
      },
    },
    certifications: {
      layout: 'minimal',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#222',
          fontSize: '14px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '12px',
          borderBottom: '1px solid #ddd',
          paddingBottom: '4px',
          display: 'inline-block',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          marginTop: '12px',
        },
      },
      item: {
        style: {
          cursor: 'pointer',
          padding: '4px',
          borderRadius: '2px',
        },
        activeStyle: {
          backgroundColor: 'rgba(34, 34, 34, 0.05)',
          outline: '1px solid #ddd',
        },
        fields: {
          name: {
            style: {
              fontSize: '15px',
              fontWeight: 600,
              color: '#222',
              marginBottom: '2px',
            },
          },
          authority: {
            style: {
              fontSize: '14px',
              color: '#666',
              marginBottom: '2px',
            },
          },
          date: {
            style: {
              fontSize: '13px',
              color: '#888',
              marginBottom: '6px',
              fontStyle: 'italic',
            },
          },
          description: {
            style: {
              fontSize: '14px',
              lineHeight: '1.5',
              color: '#444',
            },
          },
        },
      },
    },
    extracurricularActivities: {
      layout: 'minimal',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#222',
          fontSize: '14px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '12px',
          borderBottom: '1px solid #ddd',
          paddingBottom: '4px',
          display: 'inline-block',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          marginTop: '12px',
        },
      },
      item: {
        style: {
          cursor: 'pointer',
          padding: '4px',
          borderRadius: '2px',
        },
        activeStyle: {
          backgroundColor: 'rgba(34, 34, 34, 0.05)',
          outline: '1px solid #ddd',
        },
        fields: {
          activity: {
            style: {
              fontSize: '14px',
              lineHeight: '1.5',
              color: '#444',
              outline: 'none',
            },
          },
        },
      },
    },
    socialWorks: {
      layout: 'minimal',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#222',
          fontSize: '14px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '12px',
          borderBottom: '1px solid #ddd',
          paddingBottom: '4px',
          display: 'inline-block',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          marginTop: '12px',
        },
      },
      item: {
        style: {
          cursor: 'pointer',
          padding: '4px',
          borderRadius: '2px',
        },
        activeStyle: {
          backgroundColor: 'rgba(34, 34, 34, 0.05)',
          outline: '1px solid #ddd',
        },
        fields: {
          work: {
            style: {
              fontSize: '14px',
              lineHeight: '1.5',
              color: '#444',
              outline: 'none',
            },
          },
        },
      },
    },
    languages: {
      layout: 'minimal',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#333333',
          fontSize: '16px',
          fontWeight: 600,
          marginBottom: '8px',
          textTransform: 'none',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexWrap: 'wrap',
          gap: '6px',
          marginTop: '6px',
        },
      },
      item: {
        style: {
          padding: '4px 8px',
          fontSize: '13px',
          fontWeight: 400,
          color: '#666',
          backgroundColor: '#f5f5f5',
          border: '1px solid #e0e0e0',
          borderRadius: '4px',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
        },
        activeStyle: {
          color: '#333',
          backgroundColor: '#fff',
          borderColor: '#bbb',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        },
      },
    },
    personalInformation: {
      layout: 'header',
      style: {
        backgroundColor: '#fff',
        color: '#222',
        nameFontSize: 26,
        nameFontWeight: 300,
        nameColor: '#222',
        subtitleFontSize: 16,
        subtitleFontWeight: 400,
        subtitleColor: '#666',
        infoFontSize: 14,
        infoColor: '#444',
        spacing: 20,
        headingVisible: false,
        minWidth: '100%',
        borderBottom: '1px solid #e0e0e0',
        paddingBottom: '16px',
      },
    },
    summary: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#222',
          fontSize: '16px',
          fontWeight: 300,
          letterSpacing: '2px',
          textTransform: 'uppercase',
          marginBottom: '16px',
        },
      },
      style: {
        fontSize: '14px',
        lineHeight: '1.7',
        color: '#444',
      },
    },
    awards: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#222',
          fontSize: '16px',
          fontWeight: 300,
          letterSpacing: '2px',
          textTransform: 'uppercase',
          marginBottom: '16px',
        },
      },
      item: {
        style: {
          marginBottom: '16px',
          paddingBottom: '12px',
          borderBottom: '1px solid #f0f0f0',
        },
        fields: {
          title: {
            style: {
              fontSize: '16px',
              fontWeight: 500,
              color: '#222',
              marginBottom: '4px',
            },
          },
          awarder: {
            style: {
              fontSize: '14px',
              color: '#666',
              marginBottom: '4px',
            },
          },
          date: {
            style: {
              fontSize: '13px',
              color: '#888',
              marginBottom: '8px',
            },
          },
          summary: {
            style: {
              fontSize: '14px',
              lineHeight: '1.6',
              color: '#444',
            },
          },
        },
      },
    },
    interests: {
      layout: 'simple-list',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#222',
          fontSize: '16px',
          fontWeight: 300,
          letterSpacing: '2px',
          textTransform: 'uppercase',
          marginBottom: '16px',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexWrap: 'wrap',
          gap: '16px',
        },
      },
      item: {
        style: {
          fontSize: '14px',
          color: '#444',
          padding: '4px 0',
        },
        fields: {
          interest: {
            style: {
              fontSize: '14px',
              color: '#444',
            },
          },
        },
      },
    },
    references: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#222',
          fontSize: '16px',
          fontWeight: 300,
          letterSpacing: '2px',
          textTransform: 'uppercase',
          marginBottom: '16px',
        },
      },
      item: {
        style: {
          marginBottom: '16px',
          paddingBottom: '12px',
          borderBottom: '1px solid #f0f0f0',
        },
        fields: {
          name: {
            style: {
              fontSize: '15px',
              fontWeight: 500,
              color: '#222',
              marginBottom: '4px',
            },
          },
          position: {
            style: {
              fontSize: '14px',
              color: '#666',
              marginBottom: '4px',
            },
          },
          company: {
            style: {
              fontSize: '14px',
              color: '#666',
              marginBottom: '4px',
            },
          },
          contact: {
            style: {
              fontSize: '14px',
              color: '#666',
            },
          },
        },
      },
    },
  },

  // Temp5 - Professional with pill-style headers
  temp5: {
    skills: {
      layout: 'grid',
      header: {
        type: 'pill',
        style: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '8px 20px',
          borderRadius: '25px',
          fontSize: '14px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          display: 'inline-block',
          marginBottom: '20px',
          boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
        },
      },
      container: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '12px',
        marginTop: '20px',
      },
      item: {
        type: 'professional-card',
        style: {
          background: '#f8f9fa',
          border: '1px solid #e9ecef',
          borderRadius: '8px',
          padding: '12px 16px',
          fontSize: '14px',
          fontWeight: 500,
          color: '#495057',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          textAlign: 'center',
        },
        activeStyle: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          transform: 'translateY(-2px)',
          boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)',
          border: '1px solid transparent',
        },
        hoverEffects: true,
      },
      emptyState: {
        message: 'Click "Add" to add your first skill',
        style: {
          color: '#6c757d',
          fontStyle: 'italic',
          fontSize: '14px',
          textAlign: 'center',
          padding: '30px 20px',
          border: '2px dashed #dee2e6',
          borderRadius: '8px',
          marginTop: '20px',
          gridColumn: '1 / -1',
        },
      },
    },
    experience: {
      layout: 'professional',
      header: {
        type: 'pill',
        style: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '8px 20px',
          borderRadius: '25px',
          fontSize: '14px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          display: 'inline-block',
          marginBottom: '20px',
          boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          marginTop: '20px',
        },
      },
      item: {
        style: {
          background: '#ffffff',
          border: '1px solid #e9ecef',
          borderRadius: '12px',
          padding: '20px',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        },
        activeStyle: {
          borderColor: '#667eea',
          boxShadow: '0 8px 25px rgba(102, 126, 234, 0.15)',
          transform: 'translateY(-2px)',
          background: '#fafafb',
        },
        fields: {
          jobTitle: {
            style: {
              fontSize: '18px',
              fontWeight: 600,
              color: '#212529',
              marginBottom: '6px',
            },
          },
          companyName: {
            style: {
              fontSize: '16px',
              color: '#667eea',
              fontWeight: 500,
              marginBottom: '6px',
            },
          },
          location: {
            style: {
              fontSize: '14px',
              color: '#6c757d',
              marginBottom: '8px',
            },
          },
          date: {
            style: {
              fontSize: '14px',
              color: '#6c757d',
              marginBottom: '12px',
              fontStyle: 'italic',
            },
          },
          description: {
            style: {
              fontSize: '15px',
              lineHeight: '1.6',
              color: '#495057',
            },
          },
        },
      },
    },
    education: {
      layout: 'professional',
      header: {
        type: 'pill',
        style: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '8px 20px',
          borderRadius: '25px',
          fontSize: '14px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          display: 'inline-block',
          marginBottom: '20px',
          boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          marginTop: '20px',
        },
      },
      item: {
        style: {
          background: '#ffffff',
          border: '1px solid #e9ecef',
          borderRadius: '12px',
          padding: '20px',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        },
        activeStyle: {
          borderColor: '#667eea',
          boxShadow: '0 8px 25px rgba(102, 126, 234, 0.15)',
          transform: 'translateY(-2px)',
          background: '#fafafb',
        },
        fields: {
          degree: {
            style: {
              fontSize: '18px',
              fontWeight: 600,
              color: '#212529',
              marginBottom: '6px',
            },
          },
          school: {
            style: {
              fontSize: '16px',
              color: '#667eea',
              fontWeight: 500,
              marginBottom: '6px',
            },
          },
          location: {
            style: {
              fontSize: '14px',
              color: '#6c757d',
              marginBottom: '8px',
            },
          },
          date: {
            style: {
              fontSize: '14px',
              color: '#6c757d',
              marginBottom: '12px',
              fontStyle: 'italic',
            },
          },
          achievements: {
            style: {
              fontSize: '15px',
              lineHeight: '1.6',
              marginTop: '8px',
              color: '#495057',
              fontStyle: 'italic',
            },
          },
        },
      },
    },
    projects: {
      layout: 'professional',
      header: {
        type: 'pill',
        style: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '8px 20px',
          borderRadius: '25px',
          fontSize: '14px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          display: 'inline-block',
          marginBottom: '20px',
          boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          marginTop: '20px',
        },
      },
      item: {
        style: {
          background: '#ffffff',
          border: '1px solid #e9ecef',
          borderRadius: '12px',
          padding: '20px',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        },
        activeStyle: {
          borderColor: '#667eea',
          boxShadow: '0 8px 25px rgba(102, 126, 234, 0.15)',
          transform: 'translateY(-2px)',
          background: '#fafafb',
        },
        fields: {
          title: {
            style: {
              fontSize: '18px',
              fontWeight: 600,
              color: '#212529',
              marginBottom: '6px',
            },
          },
          description: {
            style: {
              fontSize: '15px',
              lineHeight: '1.6',
              color: '#495057',
              marginBottom: '8px',
            },
          },
          technologies: {
            style: {
              fontSize: '14px',
              color: '#667eea',
              fontStyle: 'italic',
              marginBottom: '4px',
            },
          },
          url: {
            style: {
              fontSize: '14px',
              color: '#0077cc',
              textDecoration: 'underline',
            },
          },
        },
      },
    },
    certifications: {
      layout: 'professional',
      header: {
        type: 'pill',
        style: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '8px 20px',
          borderRadius: '25px',
          fontSize: '14px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          display: 'inline-block',
          marginBottom: '20px',
          boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          marginTop: '20px',
        },
      },
      item: {
        style: {
          background: '#ffffff',
          border: '1px solid #e9ecef',
          borderRadius: '12px',
          padding: '20px',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        },
        activeStyle: {
          borderColor: '#667eea',
          boxShadow: '0 8px 25px rgba(102, 126, 234, 0.15)',
          transform: 'translateY(-2px)',
          background: '#fafafb',
        },
        fields: {
          name: {
            style: {
              fontSize: '18px',
              fontWeight: 600,
              color: '#212529',
              marginBottom: '6px',
            },
          },
          authority: {
            style: {
              fontSize: '16px',
              color: '#667eea',
              fontWeight: 500,
              marginBottom: '6px',
            },
          },
          date: {
            style: {
              fontSize: '14px',
              color: '#6c757d',
              marginBottom: '12px',
              fontStyle: 'italic',
            },
          },
          description: {
            style: {
              fontSize: '15px',
              lineHeight: '1.6',
              color: '#495057',
            },
          },
        },
      },
    },
    extracurricularActivities: {
      layout: 'professional',
      header: {
        type: 'pill',
        style: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '8px 20px',
          borderRadius: '25px',
          fontSize: '14px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          display: 'inline-block',
          marginBottom: '20px',
          boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          marginTop: '20px',
        },
      },
      item: {
        style: {
          background: '#ffffff',
          border: '1px solid #e9ecef',
          borderRadius: '12px',
          padding: '20px',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        },
        activeStyle: {
          borderColor: '#667eea',
          boxShadow: '0 8px 25px rgba(102, 126, 234, 0.15)',
          transform: 'translateY(-2px)',
          background: '#fafafb',
        },
        fields: {
          activity: {
            style: {
              fontSize: '15px',
              lineHeight: '1.6',
              color: '#495057',
              outline: 'none',
            },
          },
        },
      },
    },
    socialWorks: {
      layout: 'professional',
      header: {
        type: 'pill',
        style: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '8px 20px',
          borderRadius: '25px',
          fontSize: '14px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          display: 'inline-block',
          marginBottom: '20px',
          boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          marginTop: '20px',
        },
      },
      item: {
        style: {
          background: '#ffffff',
          border: '1px solid #e9ecef',
          borderRadius: '12px',
          padding: '20px',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        },
        activeStyle: {
          borderColor: '#667eea',
          boxShadow: '0 8px 25px rgba(102, 126, 234, 0.15)',
          transform: 'translateY(-2px)',
          background: '#fafafb',
        },
        fields: {
          work: {
            style: {
              fontSize: '15px',
              lineHeight: '1.6',
              color: '#495057',
              outline: 'none',
            },
          },
        },
      },
    },
    awards: {
      layout: 'professional',
      header: {
        type: 'pill',
        style: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '8px 20px',
          borderRadius: '25px',
          fontSize: '14px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          display: 'inline-block',
          marginBottom: '20px',
          boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          marginTop: '20px',
        },
      },
      item: {
        style: {
          background: '#ffffff',
          border: '1px solid #e9ecef',
          borderRadius: '12px',
          padding: '20px',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        },
        activeStyle: {
          borderColor: '#667eea',
          boxShadow: '0 8px 25px rgba(102, 126, 234, 0.15)',
          transform: 'translateY(-2px)',
          background: '#fafafb',
        },
        fields: {
          title: {
            style: {
              fontSize: '18px',
              fontWeight: 600,
              color: '#212529',
              marginBottom: '6px',
            },
          },
          awarder: {
            style: {
              fontSize: '16px',
              color: '#667eea',
              fontWeight: 500,
              marginBottom: '6px',
            },
          },
          date: {
            style: {
              fontSize: '14px',
              color: '#6c757d',
              marginBottom: '8px',
              fontStyle: 'italic',
            },
          },
          summary: {
            style: {
              fontSize: '15px',
              lineHeight: '1.6',
              color: '#495057',
            },
          },
        },
      },
    },
    interests: {
      layout: 'cards',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#c19578',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '16px',
          borderBottom: '2px solid #c19578',
          paddingBottom: '6px',
          display: 'inline-block',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          marginTop: '16px',
        },
      },
      item: {
        style: {
          background: '#fafafa',
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          padding: '8px 16px',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          fontSize: '14px',
          color: '#333',
        },
        activeStyle: {
          borderColor: '#c19578',
          backgroundColor: '#fff',
          color: '#c19578',
        },
        fields: {
          interest: {
            style: {
              fontSize: '14px',
              color: '#333',
            },
          },
        },
      },
    },
    awards: {
      layout: 'cards',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#c19578',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '16px',
          borderBottom: '2px solid #c19578',
          paddingBottom: '6px',
          display: 'inline-block',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          marginTop: '16px',
        },
      },
      item: {
        style: {
          padding: '16px',
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          backgroundColor: '#fafafa',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        },
        activeStyle: {
          borderColor: '#c19578',
          backgroundColor: '#fff',
          boxShadow: '0 4px 12px rgba(193, 149, 120, 0.2)',
          transform: 'translateY(-2px)',
        },
        fields: {
          title: {
            style: {
              fontSize: '16px',
              fontWeight: 600,
              color: '#333',
              marginBottom: '4px',
            },
          },
          awarder: {
            style: {
              fontSize: '15px',
              color: '#c19578',
              fontWeight: 500,
              marginBottom: '4px',
            },
          },
          date: {
            style: {
              fontSize: '14px',
              color: '#666',
              marginBottom: '8px',
              fontStyle: 'italic',
            },
          },
          summary: {
            style: {
              fontSize: '15px',
              lineHeight: '1.6',
              color: '#333',
            },
          },
        },
      },
    },
    references: {
      layout: 'cards',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#c19578',
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '16px',
          borderBottom: '2px solid #c19578',
          paddingBottom: '6px',
          display: 'inline-block',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          marginTop: '16px',
        },
      },
      item: {
        style: {
          padding: '16px',
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          backgroundColor: '#fafafa',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        },
        activeStyle: {
          borderColor: '#c19578',
          backgroundColor: '#fff',
          boxShadow: '0 4px 12px rgba(193, 149, 120, 0.2)',
          transform: 'translateY(-2px)',
        },
        fields: {
          name: {
            style: {
              fontSize: '16px',
              fontWeight: 600,
              color: '#333',
              marginBottom: '4px',
            },
          },
          position: {
            style: {
              fontSize: '15px',
              color: '#c19578',
              fontWeight: 500,
              marginBottom: '4px',
            },
          },
          company: {
            style: {
              fontSize: '14px',
              color: '#666',
              marginBottom: '4px',
            },
          },
          contact: {
            style: {
              fontSize: '14px',
              color: '#666',
            },
          },
        },
      },
    },
    languages: {
      layout: 'professional',
      header: {
        type: 'pill',
        style: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '8px 20px',
          borderRadius: '25px',
          fontSize: '14px',
          fontWeight: 600,
          letterSpacing: '0.5px',
          textTransform: 'uppercase',
          display: 'inline-block',
          marginBottom: '16px',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexWrap: 'wrap',
          gap: '10px',
          marginTop: '12px',
        },
      },
      item: {
        style: {
          background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
          padding: '8px 16px',
          borderRadius: '20px',
          fontSize: '14px',
          fontWeight: 500,
          color: '#2c3e50',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          border: '2px solid transparent',
        },
        activeStyle: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          transform: 'translateY(-2px)',
          boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
        },
      },
    },
    personalInformation: {
      layout: 'header',
      style: {
        backgroundColor: '#ffffff',
        color: '#212529',
        nameFontSize: 30,
        nameFontWeight: 700,
        nameColor: '#212529',
        subtitleFontSize: 18,
        subtitleFontWeight: 500,
        subtitleColor: '#667eea',
        infoFontSize: 14,
        infoColor: '#495057',
        spacing: 24,
        headingVisible: false,
        minWidth: '100%',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        borderRadius: '15px',
        padding: '24px',
        boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
      },
    },
    summary: {
      layout: 'professional',
      header: {
        type: 'pill',
        style: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '8px 20px',
          borderRadius: '25px',
          fontSize: '14px',
          fontWeight: 600,
          letterSpacing: '0.5px',
          textTransform: 'uppercase',
          display: 'inline-block',
          marginBottom: '20px',
          boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
        },
      },
      container: {
        style: {
          background: '#ffffff',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          border: '1px solid #e9ecef',
        },
      },
      style: {
        fontSize: '15px',
        lineHeight: '1.7',
        color: '#495057',
      },
    },
    interests: {
      layout: 'professional',
      header: {
        type: 'pill',
        style: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '8px 20px',
          borderRadius: '25px',
          fontSize: '14px',
          fontWeight: 600,
          letterSpacing: '0.5px',
          textTransform: 'uppercase',
          display: 'inline-block',
          marginBottom: '16px',
          boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
        },
      },
      item: {
        style: {
          background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
          padding: '8px 16px',
          borderRadius: '20px',
          fontSize: '13px',
          fontWeight: 500,
          color: '#2c3e50',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
        },
        activeStyle: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          transform: 'translateY(-2px)',
          boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
        },
        fields: {
          interest: {
            style: {
              fontSize: '13px',
              color: 'inherit',
            },
          },
        },
      },
    },
    references: {
      layout: 'professional',
      header: {
        type: 'pill',
        style: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '8px 20px',
          borderRadius: '25px',
          fontSize: '14px',
          fontWeight: 600,
          letterSpacing: '0.5px',
          textTransform: 'uppercase',
          display: 'inline-block',
          marginBottom: '20px',
          boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
        },
      },
      item: {
        style: {
          background: '#ffffff',
          border: '1px solid #e9ecef',
          borderRadius: '12px',
          padding: '20px',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        },
        activeStyle: {
          borderColor: '#667eea',
          boxShadow: '0 8px 25px rgba(102, 126, 234, 0.15)',
          transform: 'translateY(-2px)',
          background: '#fafafb',
        },
        fields: {
          name: {
            style: {
              fontSize: '16px',
              fontWeight: 600,
              color: '#212529',
              marginBottom: '6px',
            },
          },
          position: {
            style: {
              fontSize: '14px',
              color: '#667eea',
              fontWeight: 500,
              marginBottom: '6px',
            },
          },
          company: {
            style: {
              fontSize: '14px',
              color: '#6c757d',
              marginBottom: '6px',
            },
          },
          contact: {
            style: {
              fontSize: '14px',
              color: '#6c757d',
            },
          },
        },
      },
    },
  },

  temp6: {
    personalInformation: {
      layout: 'header',
      style: {
        backgroundColor: '#1a1a2e',
        color: '#ffffff',
        nameFontSize: 28,
        nameFontWeight: 700,
        nameColor: '#ffffff',
        subtitleFontSize: 16,
        subtitleFontWeight: 400,
        subtitleColor: '#16c79a',
        infoFontSize: 13,
        infoColor: '#e0e0e0',
        spacing: 20,
        headingVisible: false,
        minWidth: '100%',
        borderRadius: '8px',
        padding: '20px',
      },
    },
    summary: {
      layout: 'modern',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#16c79a',
          fontSize: '14px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '12px',
          borderLeft: '4px solid #16c79a',
          paddingLeft: '12px',
        },
      },
      style: {
        fontSize: '14px',
        lineHeight: '1.7',
        color: '#444',
        fontStyle: 'italic',
      },
    },
    experience: {
      layout: 'timeline',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#16c79a',
          fontSize: '14px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '20px',
          borderLeft: '4px solid #16c79a',
          paddingLeft: '12px',
        },
      },
      container: {
        style: {
          position: 'relative',
          paddingLeft: '30px',
        },
      },
      timeline: {
        line: {
          show: true,
          style: {
            position: 'absolute',
            left: '15px',
            top: '0',
            bottom: '0',
            width: '2px',
            background: '#16c79a',
          },
        },
        dot: {
          show: true,
          style: {
            position: 'absolute',
            left: '10px',
            width: '12px',
            height: '12px',
            background: '#16c79a',
            borderRadius: '50%',
            border: '3px solid #ffffff',
            boxShadow: '0 0 0 2px #16c79a',
          },
        },
      },
      item: {
        style: {
          marginBottom: '24px',
          position: 'relative',
        },
        fields: {
          position: {
            style: {
              fontSize: '16px',
              fontWeight: 600,
              color: '#1a1a2e',
              marginBottom: '4px',
            },
          },
          company: {
            style: {
              fontSize: '14px',
              color: '#16c79a',
              fontWeight: 500,
              marginBottom: '4px',
            },
          },
          dates: {
            style: {
              fontSize: '12px',
              color: '#666',
              marginBottom: '8px',
            },
          },
          responsibilities: {
            style: {
              fontSize: '13px',
              lineHeight: '1.6',
              color: '#444',
            },
          },
        },
      },
    },
    education: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#16c79a',
          fontSize: '14px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '16px',
          borderLeft: '4px solid #16c79a',
          paddingLeft: '12px',
        },
      },
      item: {
        style: {
          marginBottom: '16px',
          padding: '12px',
          backgroundColor: '#f8f9fa',
          borderRadius: '6px',
        },
        fields: {
          degree: {
            style: {
              fontSize: '15px',
              fontWeight: 600,
              color: '#1a1a2e',
            },
          },
          institution: {
            style: {
              fontSize: '14px',
              color: '#16c79a',
              fontWeight: 500,
            },
          },
          dates: {
            style: {
              fontSize: '12px',
              color: '#666',
            },
          },
        },
      },
    },
    skills: {
      layout: 'pills',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#16c79a',
          fontSize: '14px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '16px',
          borderLeft: '4px solid #16c79a',
          paddingLeft: '12px',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
        },
      },
      item: {
        style: {
          background: '#16c79a',
          color: '#ffffff',
          padding: '6px 14px',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: 500,
        },
      },
    },
    projects: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#16c79a',
          fontSize: '14px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '16px',
          borderLeft: '4px solid #16c79a',
          paddingLeft: '12px',
        },
      },
      item: {
        style: {
          marginBottom: '16px',
          borderLeft: '3px solid #e0e0e0',
          paddingLeft: '12px',
        },
        fields: {
          title: {
            style: {
              fontSize: '15px',
              fontWeight: 600,
              color: '#1a1a2e',
            },
          },
          description: {
            style: {
              fontSize: '13px',
              color: '#444',
              lineHeight: '1.6',
            },
          },
          technologies: {
            style: {
              fontSize: '12px',
              color: '#16c79a',
              fontWeight: 500,
            },
          },
        },
      },
    },
    languages: {
      layout: 'progress',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#16c79a',
          fontSize: '14px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '16px',
          borderLeft: '4px solid #16c79a',
          paddingLeft: '12px',
        },
      },
      item: {
        style: {
          marginBottom: '12px',
        },
        progressBar: {
          style: {
            height: '6px',
            background: '#e0e0e0',
            borderRadius: '3px',
            overflow: 'hidden',
          },
          fill: {
            style: {
              background: '#16c79a',
              height: '100%',
              borderRadius: '3px',
            },
          },
        },
      },
    },
    certifications: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#16c79a',
          fontSize: '14px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '16px',
          borderLeft: '4px solid #16c79a',
          paddingLeft: '12px',
        },
      },
      item: {
        style: {
          marginBottom: '12px',
          padding: '10px',
          backgroundColor: '#f8f9fa',
          borderRadius: '4px',
        },
        fields: {
          name: {
            style: {
              fontSize: '15px',
              fontWeight: 600,
              color: '#1a1a2e',
            },
          },
          authority: {
            style: {
              fontSize: '14px',
              color: '#16c79a',
              fontWeight: 500,
            },
          },
          date: {
            style: {
              fontSize: '13px',
              color: '#666',
            },
          },
        },
      },
    },
    interests: {
      layout: 'pills',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#16c79a',
          fontSize: '14px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '16px',
          borderLeft: '4px solid #16c79a',
          paddingLeft: '12px',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
        },
      },
      item: {
        style: {
          background: '#16c79a',
          color: '#ffffff',
          padding: '6px 14px',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: 500,
        },
        fields: {
          interest: {
            style: {
              fontSize: '12px',
              color: '#ffffff',
            },
          },
        },
      },
    },
    awards: {
      layout: 'timeline',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#16c79a',
          fontSize: '14px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '20px',
          borderLeft: '4px solid #16c79a',
          paddingLeft: '12px',
        },
      },
      timeline: {
        line: {
          show: true,
          style: {
            position: 'absolute',
            left: '15px',
            top: '0',
            bottom: '0',
            width: '2px',
            background: '#16c79a',
          },
        },
        dot: {
          show: true,
          style: {
            position: 'absolute',
            left: '10px',
            width: '12px',
            height: '12px',
            background: '#16c79a',
            borderRadius: '50%',
            border: '3px solid #ffffff',
            boxShadow: '0 0 0 2px #16c79a',
          },
        },
      },
      item: {
        style: {
          marginBottom: '24px',
          position: 'relative',
          paddingLeft: '30px',
        },
        fields: {
          title: {
            style: {
              fontSize: '16px',
              fontWeight: 600,
              color: '#1a1a2e',
              marginBottom: '4px',
            },
          },
          awarder: {
            style: {
              fontSize: '14px',
              color: '#16c79a',
              fontWeight: 500,
              marginBottom: '4px',
            },
          },
          date: {
            style: {
              fontSize: '12px',
              color: '#666',
              marginBottom: '8px',
            },
          },
          summary: {
            style: {
              fontSize: '13px',
              lineHeight: '1.6',
              color: '#444',
            },
          },
        },
      },
    },
    extracurricularActivities: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#16c79a',
          fontSize: '14px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '16px',
          borderLeft: '4px solid #16c79a',
          paddingLeft: '12px',
        },
      },
      item: {
        style: {
          marginBottom: '8px',
          padding: '8px',
          backgroundColor: '#f8f9fa',
          borderRadius: '4px',
        },
        fields: {
          activity: {
            style: {
              fontSize: '14px',
              color: '#444',
              lineHeight: '1.5',
            },
          },
        },
      },
    },
    socialWorks: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#16c79a',
          fontSize: '14px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '16px',
          borderLeft: '4px solid #16c79a',
          paddingLeft: '12px',
        },
      },
      item: {
        style: {
          marginBottom: '8px',
          padding: '8px',
          backgroundColor: '#f8f9fa',
          borderRadius: '4px',
        },
        fields: {
          work: {
            style: {
              fontSize: '14px',
              color: '#444',
              lineHeight: '1.5',
            },
          },
        },
      },
    },
    references: {
      layout: 'standard',
      header: {
        type: 'sectionHeading',
        style: {
          color: '#16c79a',
          fontSize: '14px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '16px',
          borderLeft: '4px solid #16c79a',
          paddingLeft: '12px',
        },
      },
      item: {
        style: {
          marginBottom: '16px',
          padding: '12px',
          backgroundColor: '#f8f9fa',
          borderRadius: '6px',
        },
        fields: {
          name: {
            style: {
              fontSize: '15px',
              fontWeight: 600,
              color: '#1a1a2e',
            },
          },
          position: {
            style: {
              fontSize: '14px',
              color: '#16c79a',
            },
          },
          company: {
            style: {
              fontSize: '14px',
              color: '#444',
            },
          },
          contact: {
            style: {
              fontSize: '14px',
              color: '#444',
            },
          },
        },
      },
    },
  },

  temp7: {
    personalInformation: {
      layout: 'sidebar',
      style: {
        backgroundColor: '#2c3e50',
        color: '#ffffff',
        nameFontSize: 24,
        nameFontWeight: 700,
        nameColor: '#ffffff',
        subtitleFontSize: 14,
        subtitleFontWeight: 400,
        subtitleColor: '#e74c3c',
        infoFontSize: 12,
        infoColor: '#bdc3c7',
        spacing: 16,
        padding: '20px',
        borderRadius: '0 0 20px 0',
      },
    },
    summary: {
      layout: 'boxed',
      header: {
        type: 'pill',
        style: {
          background: '#e74c3c',
          color: '#ffffff',
          padding: '8px 20px',
          borderRadius: '25px',
          fontSize: '12px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          display: 'inline-block',
          marginBottom: '16px',
        },
      },
      container: {
        style: {
          background: '#f8f9fa',
          padding: '16px',
          borderRadius: '8px',
          border: '1px solid #e9ecef',
        },
      },
      style: {
        fontSize: '14px',
        lineHeight: '1.6',
        color: '#495057',
      },
    },
    experience: {
      layout: 'cards',
      header: {
        type: 'pill',
        style: {
          background: '#e74c3c',
          color: '#ffffff',
          padding: '8px 20px',
          borderRadius: '25px',
          fontSize: '12px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          display: 'inline-block',
          marginBottom: '20px',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        },
      },
      item: {
        style: {
          background: '#ffffff',
          border: '1px solid #e9ecef',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          position: 'relative',
          overflow: 'hidden',
        },
        activeStyle: {
          borderColor: '#e74c3c',
          boxShadow: '0 4px 20px rgba(231, 76, 60, 0.2)',
        },
        fields: {
          position: {
            style: {
              fontSize: '16px',
              fontWeight: 600,
              color: '#2c3e50',
              marginBottom: '4px',
            },
          },
          company: {
            style: {
              fontSize: '14px',
              color: '#e74c3c',
              fontWeight: 500,
              marginBottom: '8px',
            },
          },
          dates: {
            style: {
              fontSize: '12px',
              color: '#7f8c8d',
              marginBottom: '12px',
            },
          },
          responsibilities: {
            style: {
              fontSize: '13px',
              lineHeight: '1.7',
              color: '#34495e',
            },
          },
        },
      },
    },
    education: {
      layout: 'timeline',
      header: {
        type: 'pill',
        style: {
          background: '#e74c3c',
          color: '#ffffff',
          padding: '8px 20px',
          borderRadius: '25px',
          fontSize: '12px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          display: 'inline-block',
          marginBottom: '20px',
        },
      },
      timeline: {
        line: {
          show: true,
          style: {
            background: '#e74c3c',
            width: '3px',
          },
        },
        dot: {
          show: true,
          style: {
            background: '#e74c3c',
            border: '3px solid #ffffff',
            width: '14px',
            height: '14px',
          },
        },
      },
      item: {
        fields: {
          degree: {
            style: {
              fontSize: '15px',
              fontWeight: 600,
              color: '#2c3e50',
            },
          },
          institution: {
            style: {
              fontSize: '14px',
              color: '#e74c3c',
            },
          },
        },
      },
    },
    skills: {
      layout: 'rating',
      header: {
        type: 'pill',
        style: {
          background: '#e74c3c',
          color: '#ffffff',
          padding: '8px 20px',
          borderRadius: '25px',
          fontSize: '12px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          display: 'inline-block',
          marginBottom: '16px',
        },
      },
      item: {
        style: {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '12px',
          padding: '8px 0',
          borderBottom: '1px solid #ecf0f1',
        },
        rating: {
          style: {
            display: 'flex',
            gap: '4px',
          },
          star: {
            style: {
              width: '12px',
              height: '12px',
              background: '#e74c3c',
              borderRadius: '2px',
            },
            empty: {
              style: {
                background: '#ecf0f1',
              },
            },
          },
        },
      },
    },
    projects: {
      layout: 'grid',
      header: {
        type: 'pill',
        style: {
          background: '#e74c3c',
          color: '#ffffff',
          padding: '8px 20px',
          borderRadius: '25px',
          fontSize: '12px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          display: 'inline-block',
          marginBottom: '20px',
        },
      },
      container: {
        style: {
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '16px',
        },
      },
      item: {
        style: {
          background: '#ffffff',
          border: '2px solid #ecf0f1',
          borderRadius: '8px',
          padding: '16px',
          transition: 'all 0.3s ease',
        },
        activeStyle: {
          borderColor: '#e74c3c',
          transform: 'translateY(-4px)',
          boxShadow: '0 8px 20px rgba(231, 76, 60, 0.2)',
        },
      },
    },
    languages: {
      layout: 'circular',
      header: {
        type: 'pill',
        style: {
          background: '#e74c3c',
          color: '#ffffff',
          padding: '8px 20px',
          borderRadius: '25px',
          fontSize: '12px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          display: 'inline-block',
          marginBottom: '16px',
        },
      },
      item: {
        circle: {
          style: {
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            border: '4px solid #ecf0f1',
            position: 'relative',
          },
          progress: {
            style: {
              stroke: '#e74c3c',
              strokeWidth: 4,
            },
          },
        },
      },
    },
    summary: {
      layout: 'boxed',
      header: {
        type: 'pill',
        style: {
          background: '#e74c3c',
          color: '#ffffff',
          padding: '8px 20px',
          borderRadius: '25px',
          fontSize: '12px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          display: 'inline-block',
          marginBottom: '16px',
        },
      },
      container: {
        style: {
          background: '#f8f9fa',
          padding: '16px',
          borderRadius: '8px',
          border: '1px solid #e9ecef',
        },
      },
      style: {
        fontSize: '14px',
        lineHeight: '1.6',
        color: '#495057',
      },
    },
    certifications: {
      layout: 'cards',
      header: {
        type: 'pill',
        style: {
          background: '#e74c3c',
          color: '#ffffff',
          padding: '8px 20px',
          borderRadius: '25px',
          fontSize: '12px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          display: 'inline-block',
          marginBottom: '20px',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        },
      },
      item: {
        style: {
          background: '#ffffff',
          border: '1px solid #e9ecef',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        },
        activeStyle: {
          borderColor: '#e74c3c',
          boxShadow: '0 4px 20px rgba(231, 76, 60, 0.2)',
        },
        fields: {
          name: {
            style: {
              fontSize: '16px',
              fontWeight: 600,
              color: '#2c3e50',
              marginBottom: '4px',
            },
          },
          authority: {
            style: {
              fontSize: '14px',
              color: '#e74c3c',
              fontWeight: 500,
              marginBottom: '8px',
            },
          },
          date: {
            style: {
              fontSize: '12px',
              color: '#7f8c8d',
            },
          },
        },
      },
    },
    interests: {
      layout: 'tags',
      header: {
        type: 'pill',
        style: {
          background: '#e74c3c',
          color: '#ffffff',
          padding: '8px 20px',
          borderRadius: '25px',
          fontSize: '12px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          display: 'inline-block',
          marginBottom: '16px',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexWrap: 'wrap',
          gap: '10px',
        },
      },
      item: {
        style: {
          background: '#ecf0f1',
          padding: '6px 12px',
          borderRadius: '15px',
          fontSize: '13px',
          color: '#2c3e50',
          border: '1px solid transparent',
          transition: 'all 0.2s ease',
        },
        activeStyle: {
          borderColor: '#e74c3c',
          background: '#fff',
          color: '#e74c3c',
        },
        fields: {
          interest: {
            style: {
              fontSize: '13px',
              color: 'inherit',
            },
          },
        },
      },
    },
  },

  temp8: {
    personalInformation: {
      layout: 'header',
      style: {
        backgroundColor: '#ffffff',
        color: '#2d3748',
        nameFontSize: 30,
        nameFontWeight: 800,
        nameColor: '#2d3748',
        subtitleFontSize: 16,
        subtitleFontWeight: 500,
        subtitleColor: '#805ad5',
        infoFontSize: 14,
        infoColor: '#4a5568',
        spacing: 24,
        borderBottom: '3px solid #805ad5',
        paddingBottom: '20px',
      },
    },
    summary: {
      layout: 'quote',
      header: {
        type: 'elegant',
        style: {
          color: '#805ad5',
          fontSize: '18px',
          fontWeight: 300,
          fontFamily: 'serif',
          marginBottom: '20px',
          position: 'relative',
          paddingBottom: '10px',
        },
        decorator: {
          style: {
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '40px',
            height: '2px',
            background: '#805ad5',
          },
        },
      },
      container: {
        style: {
          position: 'relative',
          paddingLeft: '20px',
          fontStyle: 'italic',
        },
        quote: {
          style: {
            position: 'absolute',
            left: '0',
            top: '0',
            fontSize: '48px',
            color: '#e2e8f0',
            fontFamily: 'serif',
            lineHeight: '1',
          },
        },
      },
      style: {
        fontSize: '16px',
        lineHeight: '1.8',
        color: '#4a5568',
      },
    },
    experience: {
      layout: 'elegant',
      header: {
        type: 'elegant',
        style: {
          color: '#805ad5',
          fontSize: '18px',
          fontWeight: 300,
          fontFamily: 'serif',
          marginBottom: '24px',
          position: 'relative',
          paddingBottom: '10px',
        },
        decorator: {
          style: {
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '40px',
            height: '2px',
            background: '#805ad5',
          },
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
        },
      },
      item: {
        style: {
          paddingLeft: '20px',
          borderLeft: '1px solid #e2e8f0',
          position: 'relative',
        },
        decorator: {
          style: {
            position: 'absolute',
            left: '-5px',
            top: '8px',
            width: '10px',
            height: '10px',
            background: '#805ad5',
            borderRadius: '50%',
          },
        },
        fields: {
          position: {
            style: {
              fontSize: '18px',
              fontWeight: 600,
              color: '#2d3748',
              marginBottom: '4px',
            },
          },
          company: {
            style: {
              fontSize: '15px',
              color: '#805ad5',
              fontWeight: 500,
              marginBottom: '6px',
            },
          },
          dates: {
            style: {
              fontSize: '13px',
              color: '#718096',
              marginBottom: '12px',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
            },
          },
          responsibilities: {
            style: {
              fontSize: '14px',
              lineHeight: '1.7',
              color: '#4a5568',
            },
          },
        },
      },
    },
    education: {
      layout: 'elegant',
      header: {
        type: 'elegant',
        style: {
          color: '#805ad5',
          fontSize: '18px',
          fontWeight: 300,
          fontFamily: 'serif',
          marginBottom: '24px',
          position: 'relative',
          paddingBottom: '10px',
        },
        decorator: {
          style: {
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '40px',
            height: '2px',
            background: '#805ad5',
          },
        },
      },
      item: {
        style: {
          marginBottom: '20px',
          padding: '16px',
          background: '#f7fafc',
          borderRadius: '8px',
          borderLeft: '4px solid #805ad5',
        },
        fields: {
          degree: {
            style: {
              fontSize: '16px',
              fontWeight: 600,
              color: '#2d3748',
            },
          },
          institution: {
            style: {
              fontSize: '14px',
              color: '#805ad5',
              fontWeight: 500,
            },
          },
        },
      },
    },
    skills: {
      layout: 'elegant-tags',
      header: {
        type: 'elegant',
        style: {
          color: '#805ad5',
          fontSize: '18px',
          fontWeight: 300,
          fontFamily: 'serif',
          marginBottom: '20px',
          position: 'relative',
          paddingBottom: '10px',
        },
        decorator: {
          style: {
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '40px',
            height: '2px',
            background: '#805ad5',
          },
        },
      },
      container: {
        style: {
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
        },
      },
      item: {
        style: {
          background: '#ffffff',
          border: '2px solid #e2e8f0',
          padding: '8px 16px',
          borderRadius: '6px',
          fontSize: '13px',
          fontWeight: 500,
          color: '#4a5568',
          transition: 'all 0.2s ease',
        },
        activeStyle: {
          borderColor: '#805ad5',
          background: '#f7fafc',
          color: '#805ad5',
        },
      },
    },
    projects: {
      layout: 'showcase',
      header: {
        type: 'elegant',
        style: {
          color: '#805ad5',
          fontSize: '18px',
          fontWeight: 300,
          fontFamily: 'serif',
          marginBottom: '24px',
          position: 'relative',
          paddingBottom: '10px',
        },
        decorator: {
          style: {
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '40px',
            height: '2px',
            background: '#805ad5',
          },
        },
      },
      item: {
        style: {
          background: '#ffffff',
          border: '1px solid #e2e8f0',
          borderRadius: '12px',
          padding: '24px',
          marginBottom: '20px',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
        },
        fields: {
          title: {
            style: {
              fontSize: '18px',
              fontWeight: 600,
              color: '#2d3748',
              marginBottom: '8px',
            },
          },
          description: {
            style: {
              fontSize: '14px',
              lineHeight: '1.7',
              color: '#4a5568',
            },
          },
        },
      },
    },
    languages: {
      layout: 'elegant-list',
      header: {
        type: 'elegant',
        style: {
          color: '#805ad5',
          fontSize: '18px',
          fontWeight: 300,
          fontFamily: 'serif',
          marginBottom: '20px',
          position: 'relative',
          paddingBottom: '10px',
        },
        decorator: {
          style: {
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '40px',
            height: '2px',
            background: '#805ad5',
          },
        },
      },
      item: {
        style: {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '12px 0',
          borderBottom: '1px solid #e2e8f0',
          fontSize: '14px',
          color: '#4a5568',
        },
      },
    },
    certifications: {
      layout: 'elegant',
      header: {
        type: 'elegant',
        style: {
          color: '#805ad5',
          fontSize: '18px',
          fontWeight: 300,
          fontFamily: 'serif',
          marginBottom: '24px',
          position: 'relative',
          paddingBottom: '10px',
        },
        decorator: {
          style: {
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '40px',
            height: '2px',
            background: '#805ad5',
          },
        },
      },
      item: {
        style: {
          marginBottom: '20px',
          padding: '16px',
          background: '#f7fafc',
          borderRadius: '8px',
          borderLeft: '4px solid #805ad5',
        },
        fields: {
          name: {
            style: {
              fontSize: '16px',
              fontWeight: 600,
              color: '#2d3748',
            },
          },
          authority: {
            style: {
              fontSize: '14px',
              color: '#805ad5',
              fontWeight: 500,
            },
          },
          date: {
            style: {
              fontSize: '13px',
              color: '#718096',
            },
          },
        },
      },
    },
    interests: {
      layout: 'elegant-tags',
      header: {
        type: 'elegant',
        style: {
          color: '#805ad5',
          fontSize: '18px',
          fontWeight: 300,
          fontFamily: 'serif',
          marginBottom: '20px',
          position: 'relative',
          paddingBottom: '10px',
        },
        decorator: {
          style: {
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '40px',
            height: '2px',
            background: '#805ad5',
          },
        },
      },
      container: {
        style: {
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
        },
      },
      item: {
        style: {
          background: '#ffffff',
          border: '2px solid #e2e8f0',
          padding: '8px 16px',
          borderRadius: '6px',
          fontSize: '13px',
          fontWeight: 500,
          color: '#4a5568',
          transition: 'all 0.2s ease',
        },
        activeStyle: {
          borderColor: '#805ad5',
          background: '#f7fafc',
          color: '#805ad5',
        },
        fields: {
          interest: {
            style: {
              fontSize: '13px',
              color: 'inherit',
            },
          },
        },
      },
    },
    awards: {
      layout: 'elegant',
      header: {
        type: 'elegant',
        style: {
          color: '#805ad5',
          fontSize: '18px',
          fontWeight: 300,
          fontFamily: 'serif',
          marginBottom: '24px',
          position: 'relative',
          paddingBottom: '10px',
        },
        decorator: {
          style: {
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '40px',
            height: '2px',
            background: '#805ad5',
          },
        },
      },
      item: {
        style: {
          background: '#ffffff',
          border: '1px solid #e2e8f0',
          borderRadius: '12px',
          padding: '24px',
          marginBottom: '20px',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
        },
        fields: {
          title: {
            style: {
              fontSize: '18px',
              fontWeight: 600,
              color: '#2d3748',
              marginBottom: '8px',
            },
          },
          awarder: {
            style: {
              fontSize: '15px',
              color: '#805ad5',
              fontWeight: 500,
              marginBottom: '6px',
            },
          },
          date: {
            style: {
              fontSize: '13px',
              color: '#718096',
              marginBottom: '12px',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
            },
          },
          summary: {
            style: {
              fontSize: '14px',
              lineHeight: '1.7',
              color: '#4a5568',
            },
          },
        },
      },
    },
    extracurricularActivities: {
      layout: 'elegant',
      header: {
        type: 'elegant',
        style: {
          color: '#805ad5',
          fontSize: '18px',
          fontWeight: 300,
          fontFamily: 'serif',
          marginBottom: '20px',
          position: 'relative',
          paddingBottom: '10px',
        },
        decorator: {
          style: {
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '40px',
            height: '2px',
            background: '#805ad5',
          },
        },
      },
      item: {
        style: {
          marginBottom: '16px',
          padding: '12px',
          background: '#f7fafc',
          borderRadius: '8px',
        },
        fields: {
          activity: {
            style: {
              fontSize: '14px',
              color: '#4a5568',
              lineHeight: '1.7',
            },
          },
        },
      },
    },
    socialWorks: {
      layout: 'elegant',
      header: {
        type: 'elegant',
        style: {
          color: '#805ad5',
          fontSize: '18px',
          fontWeight: 300,
          fontFamily: 'serif',
          marginBottom: '20px',
          position: 'relative',
          paddingBottom: '10px',
        },
        decorator: {
          style: {
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '40px',
            height: '2px',
            background: '#805ad5',
          },
        },
      },
      item: {
        style: {
          marginBottom: '16px',
          padding: '12px',
          background: '#f7fafc',
          borderRadius: '8px',
        },
        fields: {
          work: {
            style: {
              fontSize: '14px',
              color: '#4a5568',
              lineHeight: '1.7',
            },
          },
        },
      },
    },
    references: {
      layout: 'elegant',
      header: {
        type: 'elegant',
        style: {
          color: '#805ad5',
          fontSize: '18px',
          fontWeight: 300,
          fontFamily: 'serif',
          marginBottom: '24px',
          position: 'relative',
          paddingBottom: '10px',
        },
        decorator: {
          style: {
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '40px',
            height: '2px',
            background: '#805ad5',
          },
        },
      },
      item: {
        style: {
          background: '#ffffff',
          border: '1px solid #e2e8f0',
          borderRadius: '12px',
          padding: '24px',
          marginBottom: '20px',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
        },
        fields: {
          name: {
            style: {
              fontSize: '16px',
              fontWeight: 600,
              color: '#2d3748',
              marginBottom: '4px',
            },
          },
          position: {
            style: {
              fontSize: '14px',
              color: '#805ad5',
              fontWeight: 500,
              marginBottom: '4px',
            },
          },
          company: {
            style: {
              fontSize: '14px',
              color: '#718096',
              marginBottom: '4px',
            },
          },
          contact: {
            style: {
              fontSize: '14px',
              color: '#718096',
            },
          },
        },
      },
    },
  },

  temp9: {
    personalInformation: {
      layout: 'creative',
      style: {
        backgroundColor: '#f0f4f8',
        color: '#2d3748',
        nameFontSize: 32,
        nameFontWeight: 900,
        nameColor: '#ff6b6b',
        subtitleFontSize: 18,
        subtitleFontWeight: 600,
        subtitleColor: '#4ecdc4',
        infoFontSize: 14,
        infoColor: '#6c7293',
        spacing: 20,
        padding: '24px',
        borderRadius: '20px 0 20px 0',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
      },
    },
    summary: {
      layout: 'creative',
      header: {
        type: 'creative',
        style: {
          background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontSize: '20px',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '2px',
          marginBottom: '16px',
        },
      },
      container: {
        style: {
          background: '#ffffff',
          padding: '20px',
          borderRadius: '15px',
          boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
          border: '2px solid #f0f4f8',
        },
      },
      style: {
        fontSize: '15px',
        lineHeight: '1.8',
        color: '#4a5568',
      },
    },
    experience: {
      layout: 'creative-cards',
      header: {
        type: 'creative',
        style: {
          background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontSize: '20px',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '2px',
          marginBottom: '24px',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
        },
      },
      item: {
        style: {
          background: '#ffffff',
          borderRadius: '20px',
          padding: '24px',
          boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
          border: '1px solid #e2e8f0',
          position: 'relative',
          overflow: 'hidden',
        },
        decorator: {
          style: {
            position: 'absolute',
            top: '0',
            right: '0',
            width: '80px',
            height: '80px',
            background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
            borderRadius: '0 0 0 80px',
            opacity: '0.1',
          },
        },
        activeStyle: {
          transform: 'translateY(-4px)',
          boxShadow: '0 12px 35px rgba(255, 107, 107, 0.2)',
        },
        fields: {
          position: {
            style: {
              fontSize: '18px',
              fontWeight: 700,
              color: '#2d3748',
              marginBottom: '6px',
            },
          },
          company: {
            style: {
              fontSize: '15px',
              color: '#4ecdc4',
              fontWeight: 600,
              marginBottom: '8px',
            },
          },
          dates: {
            style: {
              fontSize: '13px',
              color: '#a0aec0',
              marginBottom: '12px',
              fontWeight: 500,
            },
          },
          responsibilities: {
            style: {
              fontSize: '14px',
              lineHeight: '1.7',
              color: '#4a5568',
            },
          },
        },
      },
    },
    education: {
      layout: 'creative',
      header: {
        type: 'creative',
        style: {
          background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontSize: '20px',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '2px',
          marginBottom: '20px',
        },
      },
      item: {
        style: {
          background: '#ffffff',
          borderRadius: '15px',
          padding: '20px',
          marginBottom: '16px',
          boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
          borderLeft: '5px solid #4ecdc4',
        },
        fields: {
          degree: {
            style: {
              fontSize: '16px',
              fontWeight: 700,
              color: '#2d3748',
            },
          },
          institution: {
            style: {
              fontSize: '14px',
              color: '#4ecdc4',
              fontWeight: 600,
            },
          },
        },
      },
    },
    skills: {
      layout: 'creative-bubbles',
      header: {
        type: 'creative',
        style: {
          background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontSize: '20px',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '2px',
          marginBottom: '20px',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          justifyContent: 'flex-start',
        },
      },
      item: {
        style: {
          background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
          color: '#ffffff',
          padding: '10px 20px',
          borderRadius: '25px',
          fontSize: '13px',
          fontWeight: 600,
          boxShadow: '0 4px 15px rgba(255, 107, 107, 0.3)',
          transition: 'all 0.3s ease',
        },
        activeStyle: {
          transform: 'scale(1.05)',
          boxShadow: '0 6px 20px rgba(255, 107, 107, 0.4)',
        },
      },
    },
    projects: {
      layout: 'creative-showcase',
      header: {
        type: 'creative',
        style: {
          background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontSize: '20px',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '2px',
          marginBottom: '24px',
        },
      },
      container: {
        style: {
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
        },
      },
      item: {
        style: {
          background: '#ffffff',
          borderRadius: '20px',
          padding: '24px',
          boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
          border: '2px solid #f0f4f8',
          transition: 'all 0.3s ease',
        },
        activeStyle: {
          borderColor: '#4ecdc4',
          transform: 'translateY(-6px)',
          boxShadow: '0 15px 40px rgba(78, 205, 196, 0.2)',
        },
      },
    },
    languages: {
      layout: 'creative-progress',
      header: {
        type: 'creative',
        style: {
          background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontSize: '20px',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '2px',
          marginBottom: '20px',
        },
      },
      item: {
        style: {
          marginBottom: '16px',
          padding: '12px',
          background: '#ffffff',
          borderRadius: '10px',
          boxShadow: '0 3px 10px rgba(0,0,0,0.05)',
        },
        progressBar: {
          style: {
            height: '8px',
            background: '#f0f4f8',
            borderRadius: '10px',
            overflow: 'hidden',
            marginTop: '8px',
          },
          fill: {
            style: {
              background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
              height: '100%',
              borderRadius: '10px',
              transition: 'width 0.3s ease',
            },
          },
        },
      },
    },
    certifications: {
      layout: 'creative',
      header: {
        type: 'creative',
        style: {
          background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontSize: '20px',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '2px',
          marginBottom: '20px',
        },
      },
      item: {
        style: {
          background: '#ffffff',
          borderRadius: '15px',
          padding: '20px',
          marginBottom: '16px',
          boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
          borderLeft: '5px solid #4ecdc4',
        },
        fields: {
          name: {
            style: {
              fontSize: '16px',
              fontWeight: 700,
              color: '#2d3748',
            },
          },
          authority: {
            style: {
              fontSize: '14px',
              color: '#4ecdc4',
              fontWeight: 600,
            },
          },
          date: {
            style: {
              fontSize: '13px',
              color: '#a0aec0',
              fontWeight: 500,
            },
          },
        },
      },
    },
    interests: {
      layout: 'creative-bubbles',
      header: {
        type: 'creative',
        style: {
          background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontSize: '20px',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '2px',
          marginBottom: '20px',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
        },
      },
      item: {
        style: {
          background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
          color: '#ffffff',
          padding: '10px 20px',
          borderRadius: '25px',
          fontSize: '13px',
          fontWeight: 600,
          boxShadow: '0 4px 15px rgba(255, 107, 107, 0.3)',
          transition: 'all 0.3s ease',
        },
        activeStyle: {
          transform: 'scale(1.05)',
          boxShadow: '0 6px 20px rgba(255, 107, 107, 0.4)',
        },
        fields: {
          interest: {
            style: {
              fontSize: '13px',
              color: '#ffffff',
            },
          },
        },
      },
    },
    awards: {
      layout: 'creative-showcase',
      header: {
        type: 'creative',
        style: {
          background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontSize: '20px',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '2px',
          marginBottom: '24px',
        },
      },
      item: {
        style: {
          background: '#ffffff',
          borderRadius: '20px',
          padding: '24px',
          boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
          border: '2px solid #f0f4f8',
          transition: 'all 0.3s ease',
          marginBottom: '20px',
        },
        activeStyle: {
          borderColor: '#4ecdc4',
          transform: 'translateY(-6px)',
          boxShadow: '0 15px 40px rgba(78, 205, 196, 0.2)',
        },
        fields: {
          title: {
            style: {
              fontSize: '18px',
              fontWeight: 700,
              color: '#2d3748',
              marginBottom: '6px',
            },
          },
          awarder: {
            style: {
              fontSize: '15px',
              color: '#4ecdc4',
              fontWeight: 600,
              marginBottom: '8px',
            },
          },
          date: {
            style: {
              fontSize: '13px',
              color: '#a0aec0',
              marginBottom: '12px',
              fontWeight: 500,
            },
          },
          summary: {
            style: {
              fontSize: '14px',
              lineHeight: '1.7',
              color: '#4a5568',
            },
          },
        },
      },
    },
    extracurricularActivities: {
      layout: 'creative',
      header: {
        type: 'creative',
        style: {
          background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontSize: '20px',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '2px',
          marginBottom: '20px',
        },
      },
      item: {
        style: {
          background: '#ffffff',
          borderRadius: '15px',
          padding: '20px',
          marginBottom: '16px',
          boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
          borderLeft: '5px solid #4ecdc4',
        },
        fields: {
          activity: {
            style: {
              fontSize: '14px',
              color: '#4a5568',
              lineHeight: '1.8',
            },
          },
        },
      },
    },
    socialWorks: {
      layout: 'creative',
      header: {
        type: 'creative',
        style: {
          background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontSize: '20px',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '2px',
          marginBottom: '20px',
        },
      },
      item: {
        style: {
          background: '#ffffff',
          borderRadius: '15px',
          padding: '20px',
          marginBottom: '16px',
          boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
          borderLeft: '5px solid #4ecdc4',
        },
        fields: {
          work: {
            style: {
              fontSize: '14px',
              color: '#4a5568',
              lineHeight: '1.8',
            },
          },
        },
      },
    },
    references: {
      layout: 'creative-showcase',
      header: {
        type: 'creative',
        style: {
          background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontSize: '20px',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '2px',
          marginBottom: '24px',
        },
      },
      container: {
        style: {
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
        },
      },
      item: {
        style: {
          background: '#ffffff',
          borderRadius: '20px',
          padding: '24px',
          boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
          border: '2px solid #f0f4f8',
          transition: 'all 0.3s ease',
        },
        activeStyle: {
          borderColor: '#4ecdc4',
          transform: 'translateY(-6px)',
          boxShadow: '0 15px 40px rgba(78, 205, 196, 0.2)',
        },
        fields: {
          name: {
            style: {
              fontSize: '18px',
              fontWeight: 700,
              color: '#2d3748',
              marginBottom: '6px',
            },
          },
          position: {
            style: {
              fontSize: '15px',
              color: '#4ecdc4',
              fontWeight: 600,
              marginBottom: '8px',
            },
          },
          company: {
            style: {
              fontSize: '14px',
              color: '#6c7293',
              marginBottom: '8px',
            },
          },
          contact: {
            style: {
              fontSize: '14px',
              color: '#6c7293',
            },
          },
        },
      },
    },
  },

  temp10: {
    personalInformation: {
      layout: 'minimalist',
      style: {
        backgroundColor: '#ffffff',
        color: '#1a202c',
        nameFontSize: 28,
        nameFontWeight: 300,
        nameColor: '#1a202c',
        subtitleFontSize: 14,
        subtitleFontWeight: 400,
        subtitleColor: '#718096',
        infoFontSize: 13,
        infoColor: '#4a5568',
        spacing: 16,
        borderBottom: '1px solid #e2e8f0',
        paddingBottom: '24px',
        marginBottom: '32px',
      },
    },
    summary: {
      layout: 'minimalist',
      header: {
        type: 'minimalist',
        style: {
          color: '#1a202c',
          fontSize: '16px',
          fontWeight: 700,
          letterSpacing: '3px',
          textTransform: 'uppercase',
          marginBottom: '20px',
          position: 'relative',
          paddingBottom: '8px',
          borderBottom: '2px solid #1a202c',
          width: '100%',
          display: 'block',
        },
        line: {
          style: {
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '100%',
            height: '1px',
            background: '#1a202c',
          },
        },
      },
      style: {
        fontSize: '15px',
        lineHeight: '1.8',
        color: '#4a5568',
        fontWeight: 300,
      },
    },
    experience: {
      layout: 'minimalist',
      header: {
        type: 'minimalist',
        style: {
          color: '#1a202c',
          fontSize: '16px',
          fontWeight: 700,
          letterSpacing: '3px',
          textTransform: 'uppercase',
          marginBottom: '20px',
          position: 'relative',
          paddingBottom: '8px',
          borderBottom: '2px solid #1a202c',
          width: '100%',
          display: 'block',
        },
        line: {
          style: {
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '24px',
            height: '1px',
            background: '#1a202c',
          },
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '32px',
        },
      },
      item: {
        style: {
          paddingBottom: '24px',
          borderBottom: '1px solid #f7fafc',
        },
        fields: {
          position: {
            style: {
              fontSize: '16px',
              fontWeight: 500,
              color: '#1a202c',
              marginBottom: '4px',
              letterSpacing: '0.5px',
            },
          },
          company: {
            style: {
              fontSize: '14px',
              color: '#718096',
              fontWeight: 400,
              marginBottom: '6px',
              letterSpacing: '0.5px',
            },
          },
          dates: {
            style: {
              fontSize: '12px',
              color: '#a0aec0',
              marginBottom: '16px',
              fontWeight: 400,
              letterSpacing: '1px',
              textTransform: 'uppercase',
            },
          },
          responsibilities: {
            style: {
              fontSize: '14px',
              lineHeight: '1.8',
              color: '#4a5568',
              fontWeight: 300,
            },
          },
        },
      },
    },
    projects: {
      layout: 'minimalist',
      header: {
        type: 'minimalist',
        style: {
          color: '#1a202c',
          fontSize: '16px',
          fontWeight: 700,
          letterSpacing: '3px',
          textTransform: 'uppercase',
          // marginBottom: '20px',
          position: 'relative',
          // paddingBottom: '8px',
          borderBottom: '2px solid #1a202c',
          width: '100%',
          display: 'block',
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
        },
      },
      item: {
        style: {
          // paddingBottom: '20px',
          borderBottom: '1px solid #f7fafc',
        },
        fields: {
          title: {
            style: {
              fontSize: '15px',
              fontWeight: 600,
              color: '#1a202c',
              marginBottom: '8px',
              letterSpacing: '0.5px',
            },
          },
          description: {
            style: {
              fontSize: '14px',
              color: '#4a5568',
              lineHeight: '1.6',
              marginBottom: '8px',
            },
          },
          technologiesUsed: {
            style: {
              fontSize: '13px',
              color: '#718096',
              fontWeight: 400,
              marginBottom: '4px',
            },
          },
          url: {
            style: {
              fontSize: '13px',
              color: '#0066cc',
              textDecoration: 'underline',
            },
          },
        },
      },
    },
    education: {
      layout: 'minimalist',
      header: {
        type: 'minimalist',
        style: {
          color: '#1a202c',
          fontSize: '16px',
          fontWeight: 400,
          letterSpacing: '3px',
          textTransform: 'uppercase',
          marginBottom: '24px',
          position: 'relative',
          paddingBottom: '8px',
        },
        line: {
          style: {
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '24px',
            height: '1px',
            background: '#1a202c',
          },
        },
      },
      item: {
        style: {
          marginBottom: '20px',
          paddingBottom: '16px',
          borderBottom: '1px solid #f7fafc',
        },
        fields: {
          degree: {
            style: {
              fontSize: '15px',
              fontWeight: 500,
              color: '#1a202c',
              letterSpacing: '0.5px',
            },
          },
          institution: {
            style: {
              fontSize: '13px',
              color: '#718096',
              fontWeight: 400,
              letterSpacing: '0.5px',
            },
          },
          dates: {
            style: {
              fontSize: '12px',
              color: '#a0aec0',
              fontWeight: 400,
              letterSpacing: '1px',
              textTransform: 'uppercase',
            },
          },
        },
      },
    },
    skills: {
      layout: 'minimalist-list',
      header: {
        type: 'minimalist',
        style: {
          color: '#1a202c',
          fontSize: '16px',
          fontWeight: 400,
          letterSpacing: '3px',
          textTransform: 'uppercase',
          marginBottom: '20px',
          position: 'relative',
          paddingBottom: '8px',
        },
        line: {
          style: {
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '24px',
            height: '1px',
            background: '#1a202c',
          },
        },
      },
      container: {
        style: {
          display: 'flex',
          flexWrap: 'wrap',
          gap: '16px 24px',
        },
      },
      item: {
        style: {
          fontSize: '14px',
          color: '#4a5568',
          fontWeight: 400,
          letterSpacing: '0.5px',
          padding: '4px 0',
          borderBottom: '1px solid transparent',
          transition: 'border-color 0.2s ease',
        },
        activeStyle: {
          borderBottomColor: '#1a202c',
          color: '#1a202c',
        },
      },
    },
    projects: {
      layout: 'minimalist',
      header: {
        type: 'minimalist',
        style: {
          color: '#1a202c',
          fontSize: '16px',
          fontWeight: 400,
          letterSpacing: '3px',
          textTransform: 'uppercase',
          marginBottom: '32px',
          position: 'relative',
          paddingBottom: '8px',
        },
        line: {
          style: {
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '24px',
            height: '1px',
            background: '#1a202c',
          },
        },
      },
      item: {
        style: {
          marginBottom: '28px',
          paddingBottom: '20px',
          borderBottom: '1px solid #f7fafc',
        },
        fields: {
          title: {
            style: {
              fontSize: '16px',
              fontWeight: 500,
              color: '#1a202c',
              marginBottom: '8px',
              letterSpacing: '0.5px',
            },
          },
          description: {
            style: {
              fontSize: '14px',
              lineHeight: '1.8',
              color: '#4a5568',
              fontWeight: 300,
            },
          },
          technologies: {
            style: {
              fontSize: '12px',
              color: '#718096',
              marginTop: '8px',
              letterSpacing: '0.5px',
              textTransform: 'uppercase',
            },
          },
        },
      },
    },
    languages: {
      layout: 'minimalist-simple',
      header: {
        type: 'minimalist',
        style: {
          color: '#1a202c',
          fontSize: '16px',
          fontWeight: 400,
          letterSpacing: '3px',
          textTransform: 'uppercase',
          marginBottom: '20px',
          position: 'relative',
          paddingBottom: '8px',
        },
        line: {
          style: {
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '24px',
            height: '1px',
            background: '#1a202c',
          },
        },
      },
      container: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        },
      },
      item: {
        style: {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '14px',
          color: '#4a5568',
          fontWeight: 400,
          letterSpacing: '0.5px',
          paddingBottom: '8px',
          borderBottom: '1px solid #f7fafc',
        },
        level: {
          style: {
            fontSize: '12px',
            color: '#a0aec0',
            letterSpacing: '1px',
            textTransform: 'uppercase',
          },
        },
      },
    },
    certifications: {
      layout: 'minimalist',
      header: {
        type: 'minimalist',
        style: {
          color: '#1a202c',
          fontSize: '16px',
          fontWeight: 400,
          letterSpacing: '3px',
          textTransform: 'uppercase',
          marginBottom: '20px',
          position: 'relative',
          paddingBottom: '8px',
        },
        line: {
          style: {
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '24px',
            height: '1px',
            background: '#1a202c',
          },
        },
      },
      item: {
        style: {
          marginBottom: '20px',
          paddingBottom: '16px',
          borderBottom: '1px solid #f7fafc',
        },
        fields: {
          name: {
            style: {
              fontSize: '15px',
              fontWeight: 500,
              color: '#1a202c',
              letterSpacing: '0.5px',
            },
          },
          authority: {
            style: {
              fontSize: '13px',
              color: '#718096',
              fontWeight: 400,
              letterSpacing: '0.5px',
            },
          },
          date: {
            style: {
              fontSize: '12px',
              color: '#a0aec0',
              fontWeight: 400,
              letterSpacing: '1px',
              textTransform: 'uppercase',
            },
          },
        },
      },
    },
    interests: {
      layout: 'minimalist-simple',
      header: {
        type: 'minimalist',
        style: {
          color: '#1a202c',
          fontSize: '16px',
          fontWeight: 400,
          letterSpacing: '3px',
          textTransform: 'uppercase',
          marginBottom: '20px',
          position: 'relative',
          paddingBottom: '8px',
        },
        line: {
          style: {
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '24px',
            height: '1px',
            background: '#1a202c',
          },
        },
      },
      container: {
        style: {
          display: 'flex',
          flexWrap: 'wrap',
          gap: '16px 24px',
        },
      },
      item: {
        style: {
          fontSize: '14px',
          color: '#4a5568',
          fontWeight: 400,
          letterSpacing: '0.5px',
          padding: '4px 0',
          borderBottom: '1px solid transparent',
          transition: 'border-color 0.2s ease',
        },
        activeStyle: {
          borderBottomColor: '#1a202c',
          color: '#1a202c',
        },
        fields: {
          interest: {
            style: {
              fontSize: '14px',
              color: 'inherit',
              letterSpacing: '0.5px',
            },
          },
        },
      },
    },
    awards: {
      layout: 'minimalist',
      header: {
        type: 'minimalist',
        style: {
          color: '#1a202c',
          fontSize: '16px',
          fontWeight: 400,
          letterSpacing: '3px',
          textTransform: 'uppercase',
          marginBottom: '32px',
          position: 'relative',
          paddingBottom: '8px',
        },
        line: {
          style: {
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '24px',
            height: '1px',
            background: '#1a202c',
          },
        },
      },
      item: {
        style: {
          marginBottom: '28px',
          paddingBottom: '20px',
          borderBottom: '1px solid #f7fafc',
        },
        fields: {
          title: {
            style: {
              fontSize: '16px',
              fontWeight: 500,
              color: '#1a202c',
              marginBottom: '8px',
              letterSpacing: '0.5px',
            },
          },
          awarder: {
            style: {
              fontSize: '14px',
              color: '#718096',
              fontWeight: 400,
              letterSpacing: '0.5px',
              marginBottom: '6px',
            },
          },
          date: {
            style: {
              fontSize: '12px',
              color: '#a0aec0',
              fontWeight: 400,
              letterSpacing: '1px',
              textTransform: 'uppercase',
              marginBottom: '12px',
            },
          },
          summary: {
            style: {
              fontSize: '14px',
              lineHeight: '1.8',
              color: '#4a5568',
              fontWeight: 300,
            },
          },
        },
      },
    },
    extracurricularActivities: {
      layout: 'minimalist',
      header: {
        type: 'minimalist',
        style: {
          color: '#1a202c',
          fontSize: '16px',
          fontWeight: 400,
          letterSpacing: '3px',
          textTransform: 'uppercase',
          marginBottom: '20px',
          position: 'relative',
          paddingBottom: '8px',
        },
        line: {
          style: {
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '24px',
            height: '1px',
            background: '#1a202c',
          },
        },
      },
      item: {
        style: {
          marginBottom: '20px',
          paddingBottom: '16px',
          borderBottom: '1px solid #f7fafc',
        },
        fields: {
          activity: {
            style: {
              fontSize: '14px',
              lineHeight: '1.8',
              color: '#4a5568',
              fontWeight: 300,
            },
          },
        },
      },
    },
    socialWorks: {
      layout: 'minimalist',
      header: {
        type: 'minimalist',
        style: {
          color: '#1a202c',
          fontSize: '16px',
          fontWeight: 400,
          letterSpacing: '3px',
          textTransform: 'uppercase',
          marginBottom: '20px',
          position: 'relative',
          paddingBottom: '8px',
        },
        line: {
          style: {
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '24px',
            height: '1px',
            background: '#1a202c',
          },
        },
      },
      item: {
        style: {
          marginBottom: '20px',
          paddingBottom: '16px',
          borderBottom: '1px solid #f7fafc',
        },
        fields: {
          work: {
            style: {
              fontSize: '14px',
              lineHeight: '1.8',
              color: '#4a5568',
              fontWeight: 300,
            },
          },
        },
      },
    },
    references: {
      layout: 'minimalist',
      header: {
        type: 'minimalist',
        style: {
          color: '#1a202c',
          fontSize: '16px',
          fontWeight: 400,
          letterSpacing: '3px',
          textTransform: 'uppercase',
          marginBottom: '32px',
          position: 'relative',
          paddingBottom: '8px',
        },
        line: {
          style: {
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '24px',
            height: '1px',
            background: '#1a202c',
          },
        },
      },
      item: {
        style: {
          marginBottom: '28px',
          paddingBottom: '20px',
          borderBottom: '1px solid #f7fafc',
        },
        fields: {
          name: {
            style: {
              fontSize: '16px',
              fontWeight: 500,
              color: '#1a202c',
              marginBottom: '8px',
              letterSpacing: '0.5px',
            },
          },
          position: {
            style: {
              fontSize: '14px',
              color: '#718096',
              fontWeight: 400,
              letterSpacing: '0.5px',
              marginBottom: '6px',
            },
          },
          company: {
            style: {
              fontSize: '14px',
              color: '#718096',
              fontWeight: 400,
              letterSpacing: '0.5px',
              marginBottom: '6px',
            },
          },
          contact: {
            style: {
              fontSize: '14px',
              color: '#718096',
              fontWeight: 400,
              letterSpacing: '0.5px',
            },
          },
        },
      },
    },
  },
};

// Helper function to get config with fallback
export const getTemplateConfig = (templateId, component) => {
  const config = templateConfigs[templateId]?.[component];
  if (!config) {
    logger.warn(`No config found for template ${templateId}, component ${component}. Falling back to temp1.`);
    return templateConfigs.temp1[component];
  }
  return config;
};


// ...existing code...

export const getFullTemplateConfig = (templateId) => {
  const config = templateConfigs[templateId];
  if (!config) {
    logger.warn(`No config found for template ${templateId}. Falling back to temp1.`);
    return templateConfigs.temp1;
  }
  return config;
};

//

// Helper function to merge styles
export const mergeStyles = (baseStyle, overrideStyle) => {
  return { ...baseStyle, ...overrideStyle };
};