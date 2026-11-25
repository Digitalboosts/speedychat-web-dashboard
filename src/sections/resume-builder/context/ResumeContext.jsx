import React, { createContext, useContext, useState, useEffect } from 'react';
import { logger } from 'src/utils/logger';

const ResumeContext = createContext();
const RESUME_DATA_KEY = 'expedichat_resume_data';

export const useResumeData = () => {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResumeData must be used within a ResumeProvider');
  }
  return context;
};

// Utility functions for localStorage
const saveToLocalStorage = (data) => {
  try {
    localStorage.setItem(RESUME_DATA_KEY, JSON.stringify(data));
  } catch (error) {
    logger.error('Failed to save resume data to localStorage:', error);
  }
};

const loadFromLocalStorage = () => {
  try {
    const saved = localStorage.getItem(RESUME_DATA_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    logger.error('Failed to load resume data from localStorage:', error);
    return null;
  }
};

export const ResumeProvider = ({ children, resumeData, setResumeData }) => {
  // Load data from localStorage on component mount
  useEffect(() => {
    const savedData = loadFromLocalStorage();
    if (savedData && Object.keys(savedData).length > 0) {
      // Only load from localStorage if we don't already have data
      if (!resumeData || Object.keys(resumeData).length === 0) {
        logger.log('Loading resume data from localStorage:', savedData);
        setResumeData(savedData);
      }
    }
  }, []);

  // Save to localStorage whenever resumeData changes
  // useEffect(() => {
  //   if (resumeData && Object.keys(resumeData).length > 0) {
  //     logger.log('Saving resume data to localStorage:', resumeData);
  //     saveToLocalStorage(resumeData);
  //   }
  // }, [resumeData]);

  useEffect(() => {
    logger.log('ResumeContext resumeData updated:', resumeData);
  }, [resumeData]);
  const updateImage = (newImageUrl) => {
    logger.log("Updating image in ResumeContext:", newImageUrl);
    setResumeData((prev) => ({
      ...prev,
      image: newImageUrl,
    }));
  };
  logger.log('ResumeContext initialized with resumeData:', resumeData);

  // Log resumeData whenever it updates

  // Track which section is currently selected for focused editing / highlighting
  const [selectedSection, setSelectedSection] = useState(null);

  const updateSummary = (newSummary) => {
    setResumeData((prev) => ({
      ...prev,
      summary: newSummary,
    }));
  };

  const updatePersonalInformation = (newPersonalInfo) => {
    logger.log('Updating personal information in ResumeContext:', newPersonalInfo);
    setResumeData((prev) => ({
      ...prev,
      personalInformation: { ...prev.personalInformation, ...newPersonalInfo },
    }));
  };

  // Update personal information scoped to a specific template preview
  const updateTemplatePersonalInformation = (templateId, newPersonalInfo) => {
    logger.log('Updating personal information for template:', templateId, newPersonalInfo);
    if (!templateId) {
      updatePersonalInformation(newPersonalInfo);
      return;
    }
    setResumeData((prev) => {
      const templates = prev?.templates ? { ...prev.templates } : {};
      const prevTemplate = templates[templateId] ? { ...templates[templateId] } : {};
      const prevPersonal = prevTemplate.personalInformation
        ? { ...prevTemplate.personalInformation }
        : { ...(prev.personalInformation || {}) };

      const updatedTemplate = {
        ...prevTemplate,
        personalInformation: { ...prevPersonal, ...newPersonalInfo },
      };

      return {
        ...prev,
        templates: {
          ...templates,
          [templateId]: updatedTemplate,
        },
      };
    });
  };

  const updateExperience = (newExperience) => {
    setResumeData((prev) => ({
      ...prev,
      experience: newExperience,
    }));
  };

  const updateEducation = (newEducation) => {
    setResumeData((prev) => ({
      ...prev,
      education: newEducation,
    }));
  };

  const updateSkills = (newSkills) => {
    setResumeData((prev) => ({
      ...prev,
      skills: newSkills,
    }));
  };

  const updateProjects = (newProjects) => {
    setResumeData((prev) => ({
      ...prev,
      projects: newProjects,
    }));
  };

  const updateCertifications = (newCertifications) => {
    setResumeData((prev) => ({
      ...prev,
      certifications: newCertifications,
    }));
  };

  const updateLanguages = (newLanguages) => {
    setResumeData((prev) => ({
      ...prev,
      languages: newLanguages,
    }));
  };

  const updateExtracurricularActivities = (newActivities) => {
    setResumeData((prev) => ({
      ...prev,
      extracurricularActivities: newActivities,
    }));
  };

  const updateSocialWorks = (newSocialWorks) => {
    setResumeData((prev) => ({
      ...prev,
      socialWorks: newSocialWorks,
    }));
  };

  const updateInterests = (newInterests) => {
    setResumeData((prev) => ({
      ...prev,
      interests: newInterests,
    }));
  };

  const updateAwards = (newAwards) => {
    setResumeData((prev) => ({
      ...prev,
      awards: newAwards,
    }));
  };


  const updateReferences = (newReferences) => {
    setResumeData((prev) => ({
      ...prev,
      references: newReferences,
    }));
  };

  const updateCustomSection = (newCustomSection) => {
    setResumeData((prev) => ({
      ...prev,
      customSection: newCustomSection,
    }));
  };

  const updateField = (field, value) => {
    setResumeData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Utility functions for manual data management
  const clearLocalStorage = () => {
    try {
      localStorage.removeItem(RESUME_DATA_KEY);
      logger.log('Resume data cleared from localStorage');
    } catch (error) {
      logger.error('Failed to clear resume data from localStorage:', error);
    }
  };

  const manualSave = () => {
    if (resumeData) {
      saveToLocalStorage(resumeData);
      logger.log('Resume data manually saved to localStorage');
    }
  };

  return (
    <ResumeContext.Provider
      value={{
        resumeData,
        setResumeData,
        selectedSection,
        setSelectedSection,
        updateSummary,
        updatePersonalInformation,
        updateTemplatePersonalInformation,
        updateExperience,
        updateEducation,
        updateSkills,
        updateProjects,
        updateCertifications,
        updateLanguages,
        updateExtracurricularActivities,
        updateSocialWorks,
        updateInterests,
        updateAwards,
        updateReferences,
        updateCustomSection,
        updateField,
        updateImage,
        clearLocalStorage,
        manualSave,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
};
