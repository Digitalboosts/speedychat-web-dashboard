/**
 * Template Configuration System
 * Defines how components should render for each template
 */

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