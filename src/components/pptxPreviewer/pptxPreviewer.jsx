import React, { useEffect, useRef, useState } from 'react';
import {
  Box,
  Button,
  Drawer,
  IconButton,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
// import TopicINtroSlides from './slides/topic_intro_slides';
import ComprehensivePresentationOutlineGenerator from './slides/ComprehensivePresentationOutlineGenerator';
import DetailedContentSummaryGenerator from './slides/DetailedContentSummaryGenerator';
import KeyAspectsPresentationGenerator from './slides/KeyAspectsPresentationGenerator';
import BenefitSectionsPresentationGenerator from './slides/BenefitSectionsPresentationGenerator';
import KeyAspectsPresentationGeneratorWithImage from './slides/KeyAspectsPresentationGeneratorWithImage';
import DetailedContentSummaryGeneratorwithimage from './slides/DetailedContentSummaryGeneratorwithimage';
import Structured5WHContentGenerator from './slides/Structured5WHContentGenerator';
import ProsAndConsPresentationGenerator from './slides/ProsAndConsPresentationGenerator';
import ConclusionContentSummaryGenerator from './slides/ConclusionContentSummaryGenerator';
import Topic_intro_slides from './slides/topic_intro_slides';
import CloudDownloadTwoToneIcon from '@mui/icons-material/CloudDownloadTwoTone';
import StructuredContentGenerator from './slides/StructuredContentGenerator';
// import { position } from 'stylis';
import LiveTvTwoToneIcon from '@mui/icons-material/LiveTvTwoTone';
import MenuIcon from '@mui/icons-material/Menu';
import { Iconify } from '../iconify';
// import ShareTwoToneIcon from '@mui/icons-material/ShareTwoTone';
import PlayCircleFilledTwoToneIcon from '@mui/icons-material/PlayCircleFilledTwoTone';
import { AccountDrawer } from 'src/layouts/components/account-drawer';
import { SettingsButton } from 'src/layouts/components/settings-button';
// import { Searchbar } from 'src/layouts/components/searchbar';
import { _account } from 'src/layouts/config-nav-account';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import FaceRetouchingNaturalSharpIcon from '@mui/icons-material/FaceRetouchingNaturalSharp';
import PresentationModal from './presentationModal';
import PptTemplateModal from './pptTemplateModal';
import AiWritingModal from '../aiWriting/AiWritingModal';
import HumanizeModal from '../humanizeModal/HumanizeModal';
import AiImageGeneratorModal from '../aiImageGeneratorModal/AiImageGeneratorModal';
import thankyou from './slides/thankyou';
import FiveKeyAspectsContentGenerator from './slides/FiveKeyAspectsContentGenerator';
import { useNavigate, useParams } from 'react-router';
import { ConfirmDialog } from '../custom-dialog';
import { useDispatch } from 'react-redux';
// import { postPPTDetails } from 'src/redux/aiToolsReducer/action';
import useDownloadPPTX from 'src/hooks/useDownloadPptx';
// import Gama1 from './slides/gama1';
// import Gama2 from './slides/Gama2';
// import Gama3 from './slides/Gama3';
// import Gama4 from './slides/Gama4';
// import Gama5 from './slides/Gama5';
// import Gama6 from './slides/Gama6';
// import Gama7 from './slides/Gama7';
// import Gama8 from './slides/Gama8';
// import Gama9 from './slides/Gama9';
// import Gama10 from './slides/Gama10';
// import Gama11 from './slides/Gama11';
// import Gama12 from './slides/Gama12';
import four_content_without_imageprompt from './slides/four_content_without_imageprompt';
import two_content_with_single_imageprompt from './slides/two_content_with_single_imageprompt';
import three_content_with_imageprompt from './slides/three_content_with_imageprompt';
import two_content_with_imageprompt from './slides/two_content_with_imageprompt';
import two_content_without_imageprompt from './slides/two_content_without_imageprompt';
import three_content_without_imageprompt from './slides/three_content_without_imageprompt';
import three_content_with_single_imageprompt from './slides/three_content_with_single_imageprompt';
import StructuredContentSummaryGenerator from './slides/StructuredContentSummaryGenerator';
import AllSectionContent from './slides/all_section_content';
import single_section_slides from './slides/single_section_slides';
import { logger } from 'src/utils/logger';
const API_KEY = import.meta.env.VITE_API_BASE_URL;

// Mapping slide names to components
const slideComponents = {
  // TopicINtroSlides,
  BenefitSectionsPresentationGenerator,
  ComprehensivePresentationOutlineGenerator,
  ConclusionContentSummaryGenerator,
  DetailedContentSummaryGenerator,
  DetailedContentSummaryGeneratorwithimage,
  FiveKeyAspectsContentGenerator,
  KeyAspectsPresentationGenerator,
  KeyAspectsPresentationGeneratorWithImage,
  ProsAndConsPresentationGenerator,
  Structured5WHContentGenerator,
  StructuredContentGenerator,
  StructuredContentSummaryGenerator,
  thankyou,

  two_content_with_imageprompt,
  two_content_without_imageprompt,
  two_content_with_single_imageprompt,
  three_content_without_imageprompt,
  three_content_with_imageprompt,
  three_content_with_single_imageprompt,
  four_content_without_imageprompt,
};

const PptxPreviewer = () => {
  const { docs_id, user_id } = useParams();
  const [content, setContent] = useState(() => {
    const storedData = localStorage.getItem('pptData');
    return storedData ? JSON.parse(storedData) : null;
  });
  const sectionRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [selectedSlide, setSelectedSlide] = useState(0);
  const lastNavRef = useRef(null);

  // Wrapper to set selected slide with a source marker so we only auto-scroll
  const setSelectedSlideSource = (index, source = 'thumbnail') => {
    lastNavRef.current = source;
    setSelectedSlide(index);
  };
  const [finalPptData, setFinalPptData] = useState(() => {
    const storedData = localStorage.getItem('pptData');
    return storedData ? JSON.parse(storedData) : null;
  });
  // API call function
  const fetchToolData = async (userId, docsId) => {
    try {
      setIsLoading(true);
      const toolName = 'ppt_data'; // You can adjust this based on your needs
      const url = `${API_KEY}get/tools/data/?user_id=${userId}&docs_type=${toolName}&docs_id=${docsId}`;
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      logger.log("API Response:", data);

      // Check if we have valid data
      if (data?.data?.[0]?.ppt_json) {
        const pptJson = data.data[0].ppt_json;
        pptJson.docs_id = docs_id;
        const pptData = data.data[0].ppt_json;
        logger.log("Setting content:", pptData);
        setContent(pptData);
        setFinalPptData(pptData);
        logger.log("Template name:", pptData?.tempName);
        // Store in localStorage for future use
        localStorage.setItem('pptData', JSON.stringify(pptData));
      } else {
        logger.error("Invalid API response structure:", data);
        setContent(null);
        setFinalPptData(null);
      }
      return data;
    } catch (error) {
      logger.error("Error fetching tool data:", error);
      // Set some default state or show error message
      setContent(null);
      setFinalPptData(null);
    } finally {
      setIsLoading(false);
    }
  };

  // Call API when docs_id or user_id is available
  useEffect(() => {
    if (docs_id && user_id && !finalPptData) {
      logger.log("Calling API with docs_id:", docs_id, "and user_id:", user_id);
      fetchToolData(user_id, docs_id);
    }
  }, [docs_id, user_id]);
  const [selectedTemplate, setSelectedTemplate] = useState(() => {
    const storedData = localStorage.getItem('pptData');
    const parsedData = storedData ? JSON.parse(storedData) : null;
    return parsedData?.tempName || null;
  }); // State to store selected template
  // Update selectedTemplate when content or finalPptData changes
  useEffect(() => {
    const templateName = content?.tempName || finalPptData?.tempName;
    if (templateName && !selectedTemplate) {
      logger.log("Setting selectedTemplate from data:", templateName);
      setSelectedTemplate(templateName);
    }
  }, [content, finalPptData, selectedTemplate]);
  const [isLoading, setIsLoading] = useState(() => {
    const storedData = localStorage.getItem('pptData');
    return !storedData && docs_id && user_id;
  });

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const isMediumScreen = useMediaQuery(theme.breakpoints.down('md')); // Tablets (medium screens)

  const [isModalOpen, setIsModalOpen] = useState(false); // State to control modal visibility
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false); // State to control template modal visibility
  const [isAiWritingModalOpen, setIsAiWritingModalOpen] = useState(false); // State to control AI writing modal visibility
  const [isAiImageGeneratorModalOpen, setIsAiImageGeneratorModalOpen] = useState(false); // State to control AI writing modal visibility
  const [isHumanizeModalOpen, setIsHumanizeModalOpen] = useState(false);
  const [scale, setScale] = useState(1);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState(null);
  const [isReload, setIsReload] = useState(false);
  let slideCounter = finalPptData?.section?.[0]?.['Section_1'] !== '' ? 2 : 1;
  // logger.log("selected slide:", selectedSlide)
  // logger.log("slideCounter:", slideCounter)

  const scrollContainerRef = useRef(null);
  // logger.log('finalPptData:', finalPptData);
  useEffect(() => {
    // Only scroll the slide list when selection came from the thumbnail navigation
    if (lastNavRef.current !== 'thumbnail') return;
    if (scrollContainerRef.current) {
      const spacing = finalPptData?.section?.[0]?.['Section_1'] !== '' ? 8 : 6;
      scrollContainerRef.current.scrollTo({
        top:
          finalPptData?.section?.[0]?.['Section_1'] !== ''
            ? selectedSlide * 482 + selectedSlide * 8
            : selectedSlide * 515 + selectedSlide * 10,
        behavior: 'smooth', // Smooth scrolling effect
      });
    }
    // clear the marker so subsequent internal clicks won't trigger scroll
    lastNavRef.current = null;
  }, [selectedSlide, finalPptData]);

  // Handle Zoom In/Out using Mouse Wheel + Ctrl
  useEffect(() => {
    // Dynamically adjust scale based on window width
    const handleResize = () => {
      // logger.log('Window width:', window.innerWidth);

      const baseWidth = 1440; // Default laptop screen width
      const currentWidth = window.innerWidth;
      const newScale = currentWidth / baseWidth;
      if (windowWidth <= baseWidth) {
        setScale(newScale);
      } else {
        setScale(1);
      }
    };

    handleResize(); // Set initial scale
    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // logger.log('finalPptData:', finalPptData);
  // logger.log('selectedTemplate:', selectedTemplate);

  useEffect(() => {
    // Hide toolbar
    const toolbar = document.querySelector('.MuiToolbar-root.MuiToolbar-regular');
    if (toolbar) toolbar.style.display = 'none';

    // Change padding of .MuiBox-root.css-19midj6
    const boxDiv = document.querySelector('.MuiBox-root.css-19midj6');
    if (boxDiv) boxDiv.style.padding = '0px';

    return () => {
      // Restore styles when leaving the page
      if (toolbar) toolbar.style.display = '';
      if (boxDiv) boxDiv.style.padding = '';
    };
  }, []);

  const handleScrollToSection = () => {
    sectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const handleBeforeUnload = (event) => {
      // Remove event.returnValue to prevent the browser warning
      event.preventDefault();
      setIsReload(true);
      setConfirmOpen(true);
    };

    const handlePopState = () => {
      setPendingNavigation(-1); // -1 means going back
      setConfirmOpen(true);
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('popstate', handlePopState);
    window.history.pushState(null, null, window.location.pathname);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const handleNavigation = (path) => {
    setPendingNavigation(path);
    setConfirmOpen(true);
  };

  const handleConfirm = () => {
    downloadPPTX(finalPptData, selectedTemplate, false);
    if (pendingNavigation !== null) {
      navigate(pendingNavigation);
    } else if (isReload) {
      window.location.href = window.location.href; // Reload page manually
    }
    setConfirmOpen(false);
    setPendingNavigation(null);
    setIsReload(false);
  };

  const handleCancel = () => {
    setConfirmOpen(false);
    setPendingNavigation(null);
    setIsReload(false);
    window.history.pushState(null, null, window.location.pathname); // Prevent unwanted back navigation
  };

  const [windowHeight, setWindowHeight] = useState(window.innerHeight);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowHeight(window.innerHeight);
    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const [menuOpen, setMenuOpen] = useState(false);

  const downloadPPTX = useDownloadPPTX(); // ✅ Get the function, no arguments here

  const handleDownload = () => {
    downloadPPTX(finalPptData, selectedTemplate, true); // ✅ Pass arguments here
  };

  // Show loading or empty state if data is not available
  if (!finalPptData || isLoading) {
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          background: 'linear-gradient(354deg, rgba(2,0,36,1) 0%, rgba(9,9,121,1) 35%, rgba(0,212,255,1) 100%)'
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Iconify
            icon="eos-icons:loading"
            sx={{ color: 'white', fontSize: '2rem' }}
          />
          <Typography variant="h6" color="white">
            {isLoading ? 'Loading presentation...' : 'Initializing presentation...'}
          </Typography>
        </Box>
        {docs_id && user_id && (
          <Typography variant="body2" color="rgba(255, 255, 255, 0.7)" sx={{ mt: 1 }}>
            {isLoading ? `Fetching data for document: ${docs_id}` : 'Please wait...'}
          </Typography>
        )}
      </Box>
    );
  }

  return (
    <Box>
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          height: isSmallScreen ? '60px' : '50px',
          padding: '0 20px',
          // border:'1px solid red'
        }}
      >
        {/* Left Section - Title */}
        {!isSmallScreen && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <LiveTvTwoToneIcon />
            <Typography variant="body2" sx={{ fontSize: '16px', fontWeight: 'bold' }}>
              {content?.title_text}
            </Typography>
          </Box>
        )}

        {/* Right Section - Buttons */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            ...(isSmallScreen && { width: '100%' }),
          }}
        >
          {/* 🌟 Hamburger Menu (Only on Mobile) */}
          {isSmallScreen && (
            <IconButton onClick={() => setMenuOpen(true)}>
              <MenuIcon />
            </IconButton>
          )}

          {/* ✅ Always Visible: Account, Download, Notification */}

          {/* Create New Button */}
          {!isSmallScreen && (
            <IconButton
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                height: 30,
                borderRadius: 1,
                backgroundColor: '#1e1e1e',
                color: 'white',
                '&:hover': { backgroundColor: 'grey' },
              }}
              onClick={() => handleNavigation('/ai-tools/ppt-generator')}
            >
              <Iconify icon="material-symbols:create-new-folder" color="#fff" width={20} />
              <Typography variant="body2" fontWeight="bold" fontSize="12px">
                Create New
              </Typography>
            </IconButton>
          )}

          {/* All Files Button */}
          {!isSmallScreen && (
            <IconButton
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                height: 30,
                borderRadius: 1,
                backgroundColor: '#1e1e1e',
                color: 'white',
                '&:hover': { backgroundColor: 'grey' },
              }}
              onClick={() => handleNavigation('/all-files/ppt-generator')}
            >
              <Iconify icon="solar:folder-with-files-bold-duotone" color="#fff" width={20} />
              <Typography variant="body2" fontWeight="bold" fontSize="12px">
                All Files
              </Typography>
            </IconButton>
          )}
          {/* Presentation Button */}
          {!isSmallScreen && (
            <IconButton
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                height: 30,
                borderRadius: 1,
                backgroundColor: '#42ccb4',
                color: 'white',
                '&:hover': { backgroundColor: '#3ab19e' },
              }}
              onClick={() => setIsModalOpen(true)} // Open modal on click
            >
              <PlayCircleFilledTwoToneIcon fontSize="small" />
              <Typography variant="body2" fontWeight="bold" fontSize="12px">
                Presentation
              </Typography>
            </IconButton>
          )}

          {/* <IconButton
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              height: 30,
              borderRadius: 1,
              backgroundColor: '#42ccb4',
              color: 'white',
              '&:hover': { backgroundColor: '#3ab19e' },
            }}
          >
            <ShareTwoToneIcon fontSize="small" />
            <Typography variant="body2" fontWeight="bold" fontSize="12px">
              Share
            </Typography>
          </IconButton> */}
          {/* <Button onClick={handleDownload}>Click</Button> */}

          <IconButton
            variant="contained"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              height: 30,
              borderRadius: 1,
              backgroundColor: '#42ccb4',
              color: 'white',
              '&:hover': { backgroundColor: '#3ab19e' }, // Slight hover effect
            }}
            onClick={handleDownload}
          >
            <CloudDownloadTwoToneIcon fontSize="small" />
            <Typography variant="body2" fontWeight="bold" fontSize="12px">
              Download PPTX
            </Typography>
          </IconButton>

          {/* <DownloadPPTX response={finalPptData} selectedTemplate={selectedTemplate} /> */}
          <SettingsButton data-slot="settings" />
          <AccountDrawer data-slot="account" data={_account} />
        </Box>

        {/* 📌 Mobile Drawer for Extra Actions */}
        <Drawer anchor="right" open={menuOpen} onClose={() => setMenuOpen(false)}>
          <Box sx={{ width: 200, padding: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
            {/* Create New */}
            <IconButton
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                height: 30,
                borderRadius: 1,
                backgroundColor: '#1e1e1e',
                color: 'white',
                '&:hover': { backgroundColor: 'grey' },
              }}
              onClick={() => handleNavigation('/all-files/ppt-generator')}
            >
              <Iconify icon="material-symbols:create-new-folder" color="#fff" width={20} />
              <Typography variant="body2" fontWeight="bold" fontSize="12px">
                Create New
              </Typography>
            </IconButton>

            {/* All Files */}
            <IconButton
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                height: 30,
                borderRadius: 1,
                backgroundColor: '#1e1e1e',
                color: 'white',
                '&:hover': { backgroundColor: 'grey' },
              }}
              onClick={() => handleNavigation('/all-files/ppt-generator')}
            >
              <Iconify icon="solar:folder-with-files-bold-duotone" color="#fff" width={20} />
              <Typography variant="body2" fontWeight="bold" fontSize="12px">
                All Files
              </Typography>
            </IconButton>

            {/* Presentation */}
            {/* <IconButton
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                height: 30,
                borderRadius: 1,
                backgroundColor: '#42ccb4',
                color: 'white',
                '&:hover': { backgroundColor: '#3ab19e' },
              }}
              onClick={() => setIsModalOpen(true)} // Open modal on click
            >
              <PlayCircleFilledTwoToneIcon fontSize="small" />
              <Typography variant="body2" fontWeight="bold" fontSize="12px">
                Presentation
              </Typography>
            </IconButton> */}
          </Box>
        </Drawer>
      </Box>
      <Box
        style={{
          display: 'flex',
          backgroundImage:
            'linear-gradient(354deg, rgba(2,0,36,1) 0%, rgba(9,9,121,1) 35%, rgba(0,212,255,1) 100%)',
          height: isSmallScreen ? 'calc(100vh - 60px)' : 'calc(100vh - 107px)',
          ...(isMediumScreen && { height: 'calc(100vh - 50px)' }),
        }}
      >
        {/* Left Playground Box */}
        <Box
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexDirection: isSmallScreen ? 'column' : 'row',
          }}
        >
          {/* Slide Thumbnail List */}

          {!isSmallScreen && (
            <Box
              style={{
                paddingLeft: '20px',
                display: 'flex',
                justifyContent: 'flex-start',
                alignItems: 'center',
                width: '27%',
                height: '100%',
                zIndex: 1,
              }}
            >
              <Box
                style={{
                  border: '1px solid rgba(255, 255, 255, 0.4)',
                  width: '180px',
                  padding: '10px',
                  overflowY: 'auto',
                  alignItems: 'center',
                  backdropFilter: 'blur(100px)',
                  background: 'rgba(255, 255, 255, 0.4)',
                  borderRadius: '10px',
                  boxShadow: '0 4px 10px rgba(0, 0, 0, 0.4)',
                  height: '95%',
                  scrollbarWidth: 'none',
                  msOverflowStyle: 'none',
                  position: 'relative',
                  left: '0px',
                }}
              >
                <Box
                  style={{
                    transform: 'scale(0.185)', // Auto scales based on width ratio
                    transformOrigin: 'top left', // Ensures proper scaling
                    height: '100%',
                    pointerEvents: 'auto', // Enables interactions
                    cursor: 'pointer',
                  }}
                  onKeyDown={(e) => e.preventDefault()} // Prevents keypress events
                  onInput={(e) => e.preventDefault()} // Stops content editing
                // contentEditable={false}
                >
                  <Topic_intro_slides
                    finalPptData={finalPptData}
                    setFinalPptData={setFinalPptData}
                    selectedTemplate={selectedTemplate}
                    setSelectedSlide={setSelectedSlideSource}
                  />
                  {finalPptData?.section?.[0]?.['Section_1'] !== '' && (
                    <AllSectionContent
                      finalPptData={finalPptData}
                      setFinalPptData={setFinalPptData}
                      selectedTemplate={selectedTemplate}
                      setSelectedSlide={setSelectedSlideSource}
                    />
                  )}
                  {/* {finalPptData && finalPptData?.section[0]['Section_1'] !== '' &&
                    AllSectionContent(
                      finalPptData,
                      setFinalPptData,
                      selectedTemplate,
                      setSelectedSlide
                    )} */}
                  {finalPptData?.section?.map((sec, i) => (
                    <React.Fragment key={i}>
                      {/* Log and increment for each section */}
                      {sec && sec[`Section_${i + 1}`] !== '' && (
                        <>
                          <single_section_slides
                            content={finalPptData?.all_content[i]}
                            i={i}
                            setFinalPptJson={setFinalPptData}
                            selectedTemplate={selectedTemplate}
                            setSelectedSlide={setSelectedSlideSource}
                            slideCounter={slideCounter++}
                          />
                          {/* {finalPptData && single_section_slides(
                            finalPptData?.all_content[i],
                            i,
                            setFinalPptData,
                            selectedTemplate,
                            setSelectedSlide,
                            slideCounter++
                          )} */}

                        </>
                      )}
                      {/* {slideCounter++} */}

                      {/* Map through subsections and update slideCounter correctly */}
                      {sec &&
                        sec[`Section_${i + 1}`] !== '' &&
                        sec?.subsection?.map((subsec, index) => {
                          const SlideComponent = slideComponents[subsec?.slidsName];

                            return SlideComponent ? (
                            <SlideComponent
                              key={`${i}-${index}`}
                              finalPptData={finalPptData}
                              setFinalPptData={setFinalPptData}
                              index={index}
                              i={i}
                              content={subsec}
                              parentScale={scale}
                              slideNumber={slideCounter++}
                              setSelectedSlide={setSelectedSlideSource}
                              slideCounter={slideCounter - 1}
                              selectedTemplate={selectedTemplate}
                            />
                          ) : null;
                        })}

                      {/* Render single slide when section content is empty */}
                      {sec &&
                        sec[`Section_${i + 1}`] === '' &&
                        (() => {
                          const SlideComponent = slideComponents[sec?.subsection[0]?.slidsName];
                          // logger.log('nice check:', SlideComponent);
                          // logger.log('nice check:', sec);
                            return SlideComponent ? (
                            <SlideComponent
                              key={`empty-slide-${i}`}
                              finalPptData={finalPptData}
                              setFinalPptData={setFinalPptData}
                              i={i}
                              content={sec.subsection[0]}
                              parentScale={scale}
                              slideNumber={slideCounter++}
                              setSelectedSlide={setSelectedSlideSource}
                              slideCounter={slideCounter - 1}
                              selectedTemplate={selectedTemplate}
                            />
                          ) : null;
                        })()}
                    </React.Fragment>
                  ))}
                </Box>
              </Box>
            </Box>
          )}

          {/* Slide view */}

          <Box
            sx={{
              width: isSmallScreen ? '850px' : '100%',
              ...(isMediumScreen && { width: '850px' }),
              position: 'fixed',
              ...(!isSmallScreen && { left: `calc(${windowWidth * 0.06}px)` }),
              // ...(isMediumScreen && { left:`calc(-${windowWidth * 0.555}px)`}) ,
              top: isSmallScreen && `calc(-${windowHeight * 0.33}px)`,
              overflowY: 'auto',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              height: isSmallScreen ? `calc(${windowHeight * 1.7}px)` : 'calc(100vh - 95px)',
              ...(isMediumScreen && { height: `calc(${windowHeight * 1.6}px)` }),
              margin: 'auto',
              transform: isSmallScreen ? 'scale(0.45)' : `scale(${scale - 0.1})`,
              transformOrigin: 'center center',
              transition: 'transform 0.2s ease-out',
              // border: '1px solid yellow',
            }}
            ref={scrollContainerRef}
          >
            <Topic_intro_slides
              finalPptData={finalPptData}
              setFinalPptData={setFinalPptData}
              selectedTemplate={selectedTemplate}
            />
            {finalPptData?.section?.[0]?.['Section_1'] !== '' && 
              <AllSectionContent
                finalPptData={finalPptData}
                setFinalPptData={setFinalPptData}
                selectedTemplate={selectedTemplate}
              />
            }
            {finalPptData?.section?.map((sec, i) => (
              <React.Fragment key={i}>
                {/* Render All_section_content if present */}
                {sec && sec[`Section_${i + 1}`] !== '' && (
                  <>
                    <single_section_slides
                      content={finalPptData?.all_content[i]}
                      i={i}
                      setFinalPptJson={setFinalPptData}
                      selectedTemplate={selectedTemplate}
                    />
                  </>
                )}

                {/* Render subsection slide components */}
                {sec &&
                  sec[`Section_${i + 1}`] !== '' &&
                  sec?.subsection?.map((subsec, index) => {
                    const SlideComponent = slideComponents[subsec?.slidsName];
                    return SlideComponent ? (
                      <SlideComponent
                        key={`slide-${i}-${index}`}
                        finalPptData={finalPptData}
                        setFinalPptData={setFinalPptData}
                        index={index}
                        i={i}
                        content={subsec}
                        parentScale={scale}
                        selectedTemplate={selectedTemplate}
                      />
                    ) : null;
                  })}

                {/* Render single slide when section content is empty */}
                {sec &&
                  sec[`Section_${i + 1}`] === '' &&
                  (() => {
                    const SlideComponent = slideComponents[sec?.subsection[0]?.slidsName];
                    // logger.log('nice check:', SlideComponent);
                    // logger.log('nice check:', sec);
                    return SlideComponent ? (
                      <SlideComponent
                        key={`empty-slide-${i}`}
                        finalPptData={finalPptData}
                        setFinalPptData={setFinalPptData}
                        i={i}
                        content={sec.subsection[0]}
                        parentScale={scale}
                        selectedTemplate={selectedTemplate}
                      />
                    ) : null;
                  })()}
              </React.Fragment>
            ))}
          </Box>

          <Box
            sx={{
              ...(isSmallScreen && { height: '100px' }),
              width: isSmallScreen ? '100%' : '8%',
              display: 'flex',
              justifyContent: 'flex-end',
              // border: '1px solid red',
              position: isSmallScreen && 'fixed',
              bottom: isSmallScreen && '0%',
            }}
          >
            <Box
              sx={{
                border: '1px solid rgba(255, 255, 255, 0.8)',
                width: isSmallScreen ? '95%' : '78px',
                margin: isSmallScreen && 'auto',
                padding: '20px 5px',
                overflowY: 'auto',
                display: 'flex',
                flexDirection: isSmallScreen ? 'row' : 'column',
                justifyContent: 'space-between',
                alignItems: 'center',
                backdropFilter: 'blur(100px)',
                background: 'rgba(255, 255, 255, 0.6)',
                borderRadius: '10px',
                boxShadow: '0 4px 10px rgba(0, 0, 0, 0.4)',
                height: isSmallScreen ? '100%' : '340px',
              }}
            >
              <Box
                onClick={() => setIsTemplateModalOpen(true)}
                sx={{ textAlign: 'center', cursor: 'pointer' }}
              >
                <Iconify
                  icon="mdi:color"
                  style={{
                    width: '30px',
                    height: '30px',
                    color: isTemplateModalOpen ? 'blue' : '#434343',
                  }}
                />
                <Typography
                  style={{
                    fontSize: '13px',
                    fontWeight: '600',
                    color: isTemplateModalOpen ? 'blue' : '#434343',
                  }}
                >
                  Template
                </Typography>
              </Box>
              <Box
                onClick={() => setIsAiImageGeneratorModalOpen(true)}
                sx={{ textAlign: 'center', cursor: 'pointer' }}
              >
                <Iconify
                  icon="mdi:image-plus"
                  style={{ width: '30px', height: '30px', color: '#434343' }}
                />
                <Typography style={{ fontSize: '13px', fontWeight: '600', color: '#434343' }}>
                  AI Image
                </Typography>
              </Box>
              <Box
                onClick={() => setIsAiWritingModalOpen(true)}
                sx={{ textAlign: 'center', cursor: 'pointer' }}
              >
                <AutoFixHighIcon
                  sx={{
                    width: '30px',
                    height: '30px',
                    color: isAiWritingModalOpen ? 'blue' : '#434343',
                  }}
                />
                <Typography
                  style={{
                    fontSize: '13px',
                    fontWeight: '600',
                    color: isAiWritingModalOpen ? 'blue' : '#434343',
                  }}
                >
                  AI Writing
                </Typography>
              </Box>
              <Box
                onClick={() => setIsHumanizeModalOpen(true)}
                sx={{ textAlign: 'center', cursor: 'pointer' }}
              >
                <FaceRetouchingNaturalSharpIcon
                  sx={{
                    width: '30px',
                    height: '30px',
                    color: isHumanizeModalOpen ? 'blue' : '#434343',
                  }}
                />
                <Typography
                  style={{
                    fontSize: '13px',
                    fontWeight: '600',
                    color: isHumanizeModalOpen ? 'blue' : '#434343',
                  }}
                >
                  Humanize
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
        {/* Right Tool Box */}
      </Box>

      {/* PPT Template Modal */}
      {isTemplateModalOpen && (
        <PptTemplateModal
          setIsTemplateModalOpen={setIsTemplateModalOpen}
          isTemplateModalOpen={isTemplateModalOpen}
          selectedTemplate={selectedTemplate}
          setSelectedTemplate={setSelectedTemplate}
        />
      )}
      {/* AI Image Generator Modal */}
      {isAiImageGeneratorModalOpen && (
        <AiImageGeneratorModal
          setIsAiImageGeneratorModalOpen={setIsAiImageGeneratorModalOpen}
          isAiImageGeneratorModalOpen={isAiImageGeneratorModalOpen}
        />
      )}
      {/* AI Writing Modal */}
      {isAiWritingModalOpen && (
        <AiWritingModal
          setIsAiWritingModalOpen={setIsAiWritingModalOpen}
          isAiWritingModalOpen={isAiWritingModalOpen}
        />
      )}
      {/* Humanize Modal */}
      {isHumanizeModalOpen && (
        <HumanizeModal
          setIsHumanizeModalOpen={setIsHumanizeModalOpen}
          isHumanizeModalOpen={isHumanizeModalOpen}
        />
      )}
      {/* Preview Presentation Modal */}
      {isModalOpen && (
        <PresentationModal
          content={content}
          setIsModalOpen={setIsModalOpen}
          isModalOpen={isModalOpen}
          slideComponents={slideComponents}
          selectedTemplate={selectedTemplate}
        />
      )}

      {/* Confirm Dialog */}
      <ConfirmDialog
        open={confirmOpen}
        onClose={handleCancel} // Default cancel button will handle this
        title="Unsaved Changes"
        content="You have unsaved changes. Do you want to save before leaving?"
        action={
          <Button variant="contained" color="primary" onClick={handleConfirm}>
            Save & Leave
          </Button>
        }
      />
    </Box>
  );
};

export default PptxPreviewer;
