import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Box,
  Grid,
  Paper,
  Button,
  Switch,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Drawer,
  IconButton,
  Modal,
  Typography,
  Container,
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DescriptionIcon from '@mui/icons-material/Description';
import FormatPaintIcon from '@mui/icons-material/FormatPaint';
import TextFieldsIcon from '@mui/icons-material/TextFields';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DownloadIcon from '@mui/icons-material/Download';
import HistoryIcon from '@mui/icons-material/History';
import StarIcon from '@mui/icons-material/Star';
import CloseIcon from '@mui/icons-material/Close';
import ShareIcon from '@mui/icons-material/Share';
import CircularProgress from '@mui/material/CircularProgress';
import { useReactToPrint } from 'react-to-print';
import jsPDF from 'jspdf';
import { useTheme } from '@mui/material/styles';
import { useLocation, useParams } from 'react-router';
import { useRouter } from 'src/routes/hooks';
import Temp1 from './templates/temp1';
import Temp2 from './templates/temp2';
import Temp3 from './templates/temp3';
import Temp4 from './templates/temp4';
import Temp5 from './templates/temp5';
import Temp6 from './templates/temp6';
import Temp7 from './templates/temp7';
import Temp8 from './templates/temp8';
import Temp9 from './templates/temp9';
import Temp10 from './templates/temp10';
import EuropassTemplate from './templates/europass';
import { pdf, PDFDownloadLink } from '@react-pdf/renderer';
import { ResumeProvider } from './context/ResumeContext';
import { getAllPaidToolFiles, updateResume } from 'src/redux/aiToolsReducer/action';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import { getBlankSectionValue, initialResumeData } from './utils/data';
import ImproveTextPanel from './components/improveTextPanel';
import AtsCheckerPanel from './components/atsChecketPanel';
import TemplatePanel from './components/templatePanel';
import DesignPanel, { colorOptions } from './components/desingPanel';
import { FileManagerShareDialog } from '../file-manager/file-manager-share-dialog';
import JobRecommendationPanel from './components/JobRecommendationPanel';
import Temp1Download from './templates/downloadTemplates/temp1Download';
import Temp2Download from './templates/downloadTemplates/temp2Download';
import { DarkMode } from '@mui/icons-material';
import EuroPassDownload from './templates/downloadTemplates/euroPassDownload';
import { logger } from 'src/utils/logger';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import { useBoolean } from 'src/hooks/use-boolean';
import axios from 'axios';
import { FileManagerNewFolderDialog } from '../file-manager/file-manager-new-folder-dialog';
import InsufficientCreditsDialog from 'src/components/InsufficientCreditsDialog';
import { walletBalance, walletTransactionHistory } from 'src/redux/authReducer/action';

const API_KEY = import.meta.env.VITE_API_BASE_URL;
const RESUME_DATA_KEY = 'expedichat_resume_data';

export const ResumeEditor = ({ oldResumeData, setOldResumeData }) => {
  const location = useLocation();
  const { id, userId } = useParams();
  const initialFromState = location.state?.resumeData;
  const isEuroPass = location.state?.isEuroPass || false;
  const initialTemplate = location.state?.template || (isEuroPass ? 'europass' : 0);
  const [resumeData, setResumeData] = useState(initialFromState || oldResumeData);
  const { token, account } = useSelector((store) => store.AuthReducer);
  const dispatch = useDispatch();
  const router = useRouter();
  const theme = useTheme();
  const resumeRef = useRef();
  const isDarkMode = theme.palette.mode === 'dark';
  const [updateCounter, setUpdateCounter] = useState(0);
  const [addSectionOpen, setAddSectionOpen] = useState(false);
  const [selectedSection, setSelectedSection] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openPanel, setOpenPanel] = useState(null);
  const [shareModal, setShareModal] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadLink, setDownloadLink] = useState(null);
  const [showTextToolbar, setShowTextToolbar] = useState(false);
  const [isResumeDataAvailable, setIsResumeDataAvailable] = useState(oldResumeData?.data?.msg);
  const [selectedTemplate, setSelectedTemplate] = useState(initialTemplate);
  const [saving, setSaving] = useState(false);
  const [showRechargeModal, setShowRechargeModal] = useState(false);
  const [rechargeLoading, setRechargeLoading] = useState(false);
  const newFolder = useBoolean();
  const [folderName, setFolderName] = useState('');
  const [showInsufficientDialog, setShowInsufficientDialog] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);
  logger.log("selectedTemplate:", selectedTemplate)
  logger.log("id:", id)
  logger.log("userId:", userId)
  logger.log("token:", token)
  const [resumeSettings, setResumeSettings] = useState({
    showProfilePhoto: true,
    showSectionLines: true,
  });
  logger.log('Old Resume Data:', oldResumeData);
  logger.log('Initial From State:', initialFromState);
  logger.log('Current Resume Data:', resumeData);
  const templateNames = {
    0: 'temp1',
    1: 'temp2',
    2: 'temp3',
    3: 'temp4',
    4: 'temp5',
    5: 'temp6',
    6: 'temp7',
    7: 'temp8',
    8: 'temp9',
    9: 'temp10',
    europass: 'europass',
  };

  const templateComponents = {
    0: Temp1,
    1: Temp2,
    2: Temp3,
    3: Temp4,
    4: Temp5,
    5: Temp6,
    6: Temp7,
    7: Temp8,
    8: Temp9,
    9: Temp10,
    europass: EuropassTemplate,
  };

  const handleChangeFolderName = useCallback((event) => {
    setFolderName(event.target.value);
  }, []);

  // PDF Download handler for Temp1 template
  const handleDownload = async () => {
    if (!resumeData || !design) {
      logger.error('Missing resumeData or design props');
      alert('Cannot generate PDF: Missing required data.');
      return;
    }
    try {
      setDownloading(true);
      logger.log('Generating PDF with:', { resumeData, design, resumeSettings });
      let DownloadComponent = null;
      switch (selectedTemplate) {
        case 0:
        case 'temp1':
          DownloadComponent = (
            <Temp1Download data={resumeData} design={design} resumeSettings={resumeSettings} />
          );
          break;
        case 1:
        case 'temp2':
          DownloadComponent = (
            <Temp2Download data={resumeData} design={design} resumeSettings={resumeSettings} />
          );
          break;
        case 'europass':
          DownloadComponent = (
            <EuroPassDownload data={resumeData} design={design} resumeSettings={resumeSettings} />
          );
          break;
        // Add more cases for additional templates if needed
        default:
          alert('PDF download not supported for this template.');
          setDownloading(false);
          return;
      }

      const blob = await pdf(DownloadComponent).toBlob();
      logger.log('Generated blob:', blob);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'resume.pdf';
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      logger.error('PDF generation failed:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  useEffect(() => {
    const toolName ="resume_data"
    const url = `${API_KEY}get/tools/data/?user_id=${userId}&docs_type=${toolName}&docs_id=${id}`;

    if (id && userId) {
      (async () => {
        try {
          const response = await axios.get(url);
          logger.log("axios response:", response);

          setResumeData(response?.data?.data?.[0]?.resume_json);

          logger.log("Fetched resume data using URL:", response.data);
        } catch (error) {
          logger.error("Error fetching data:", error);
        }
      })();
    }
  }, [id, userId]);


  useEffect(() => {
    const fetchData = async () => {
      const response = await individualData(id);
      setUpdateCounter(response?.data[0]?.hit_count)
      logger.log('individualData response:', response.data[0]);
    };
    fetchData();
  }, [id]);
  // Update resumeData from oldResumeData
  useEffect(() => {
    if (oldResumeData && oldResumeData.data) {
      setResumeData(oldResumeData.data);
    }
  }, [oldResumeData]);

  // Design state initialization
  const getInitialDesign = () => {
    let dataSource =
      initialFromState ||
      oldResumeData?.data?.msg ||
      oldResumeData?.data ||
      oldResumeData ||
      resumeData;
    const designConfig = dataSource?.designPanelConfig || {
      pageMargins: 2,
      sectionSpacing: 3,
      color: colorOptions[0],
      fontStyle: 'Rubik',
      fontSize: 3,
      columnLayout: 1,
    };
    return {
      pageMargins: designConfig.pageMargins,
      sectionSpacing: designConfig.sectionSpacing,
      color: designConfig.color,
      fontStyle: designConfig.fontStyle,
      fontSize: designConfig.fontSize,
      columnLayout: designConfig.columnLayout,
    };
  };

  const [design, setDesign] = useState(getInitialDesign);

  useEffect(() => {
    setResumeData((prev) => ({
      ...prev,
      designPanelConfig: design,
    }));
  }, [design]);

  // Section handling
  const sectionOptions = [
    'personalInformation',
    'summary',
    'education',
    'experience',
    'skills',
    'projects',
    'certifications',
    'languages',
    'extracurricularActivities',
    'socialWorks',
    'interests',
    'awards',
    'references',
  ];

  const handleAddSection = (section) => {
    setSelectedSection(section);
    setAddSectionOpen(false);
    setResumeData((prev) => {
      if (Object.prototype.hasOwnProperty.call(prev, section)) {
        const val = prev[section];
        if (Array.isArray(val) && val.length > 0) {
          const blank = getBlankSectionValue(section);
          const itemToAdd = Array.isArray(blank) ? blank[0] : blank;
          return { ...prev, [section]: [...val, itemToAdd] };
        }
        if (val === null) {
          return { ...prev, [section]: getBlankSectionValue(section) };
        }
        return prev;
      }
      const updated = { ...prev, [section]: getBlankSectionValue(section) };
      const sectionNameMap = { ...(prev.sectionName || {}) };
      if (!sectionNameMap[section]) {
        const pretty =
          section === 'personalInformation'
            ? 'Personal Information'
            : section.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase());
        sectionNameMap[section] = pretty.trim();
        updated.sectionName = sectionNameMap;
      }
      return updated;
    });
  };

  const isSectionActive = (sectionKey) => {
    if (!resumeData) return false; // <-- Safeguard for null/undefined resumeData

    const sectionMapping = {
      personalInformation: 'personalInformation',
      summary: 'summary',
      education: 'education',
      experience: 'experience',
      skills: 'skills',
      projects: 'projects',
      certifications: 'certifications',
      languages: 'languages',
      extracurricularActivities: 'extracurricularActivities',
      socialWorks: 'socialWorks',
      interests: 'interests',
      awards: 'awards',
      references: 'references',
    };
    const dataKey = sectionMapping[sectionKey] || sectionKey;
    const sectionData = resumeData[dataKey];

    if (dataKey === 'summary') return Object.prototype.hasOwnProperty.call(resumeData, 'summary');
    if (sectionData !== undefined && sectionData !== null) {
      if (Array.isArray(sectionData)) return sectionData.length > 0;
      if (typeof sectionData === 'object') return Object.keys(sectionData).length > 0;
      if (typeof sectionData === 'string') return sectionData.trim() !== '';
      return !!sectionData;
    }
    return false;
  };

  const getSectionDisplayName = (sectionKey) => {
    const displayNames = {
      personalInformation: 'Personal Information',
      summary: 'Summary',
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
      references: 'References',
    };
    return displayNames[sectionKey] || sectionKey;
  };

  const handleResetResume = () => {
    let resetData = initialResumeData;
    if (oldResumeData) {
      resetData =
        oldResumeData.data?.msg || oldResumeData.data || oldResumeData.msg || oldResumeData;
    }
    setResumeData(resetData);
    try {
      localStorage.removeItem(RESUME_DATA_KEY);
    } catch (e) {
      logger.error('Error removing localStorage:', e);
    }
  };

  const handleUpdate = async () => {
    if (updateCounter < 10) {
      handleEditAndSave()
    } else {
      if (account > 25) {
        setShowRechargeModal(true);
      } else {

      }
    }
  };

  const handleRecharge = async () => {
    setRechargeLoading(true);
    try {
      logger.log('Starting recharge API call...');
      const response = await axios.post(
        `${API_KEY}/deductcredit/`,
        {
          reason: 'resume limit refill',
          amount: 25,
          transaction_type: 'Debited from',
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token.access}`,
          },
        }
      );
      logger.log('API response:', response);

      if (response.status !== 200) throw new Error('Recharge failed');
      // On success, refill the limit
      setUpdateCounter((prev) => prev + 10);
      toast.success('Limit refilled by 10!');
      setShowRechargeModal(false);
    } catch (error) {
      logger.error('Recharge error:', error);
      toast.error('Recharge failed. Please try again.');
    } finally {
      setRechargeLoading(false);
      logger.log('Recharge API call finished.');
    }
  };

  const individualData = async (docsId) => {
    try {
      const response = await fetch(
        `${API_KEY}get/tools/data/?docs_type=resume_data&docs_id=${docsId}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token.access}`,
          },
        }
      );
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const data = await response.json();
      setUpdateCounter(data?.data[0]?.hit_count)
      logger.log('Fetched data:', data);
      return data;
    } catch (error) {
      logger.error('Error fetching individual data:', error);
      return null;
    }
  };

  const handleEditAndSave = () => {
    setShowRechargeModal(false);
    setSaving(true);
    const dataWithTemplate = {
      ...resumeData,
      templateName: templateNames[selectedTemplate] || 'temp1',
      designPanelConfig: design,
    };
    const payload = { docs_id: id, json_resume: dataWithTemplate };
    dispatch(updateResume(payload, token))
      .then(() => {
        const response = individualData(id);
        dispatch(walletBalance(token))
        dispatch(walletTransactionHistory(token))
        logger.log("resindividualDataponse", response)
        toast.success(id ? 'Document updated successfully!' : 'Document saved successfully!');
      })
      .catch(() => {
        toast.error('Error saving document');
      })
      .finally(() => setSaving(false));
  };

  const handleCopy = (message) => {
    navigator.clipboard.writeText(message).then(
      () => toast.success('Text copied to clipboard!'),
      () => toast.error('Failed to copy text.')
    );
  };

  const sidebarContent = (
    <Grid
      item
      sx={{
        display: 'block',
        position: 'relative',
        height: '100%',
        zIndex: 2,
        width: '100%',
        maxWidth: { xs: '100%', md: '300px' },
      }}
    >
      <Paper
        elevation={2}
        sx={{
          p: { xs: 2, sm: 2, md: 3 },
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: { xs: 0.5, sm: 1, md: 1.5 },
          width: '100%',
          boxSizing: 'border-box',
          overflow: 'auto',
          position: 'relative',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            mb: 2,
            position: 'relative',
          }}
        >
          <Button
            variant="contained"
            sx={{
              bgcolor: '#23395d',
              color: '#fff',
              fontWeight: 600,
              fontSize: 16,
              borderRadius: 2,
              px: 3,
              py: 1.2,
              boxShadow: 'none',
              flex: 1,
              textAlign: 'left',
            }}
            onClick={() => setAddSectionOpen(true)}
          >
            Add section
          </Button>
          <IconButton
            onClick={() => setSidebarCollapsed((prev) => !prev)}
            sx={{
              ml: 1,
              bgcolor: '#fff',
              border: '1px solid #eee',
              boxShadow: 1,
              width: 36,
              height: 36,
            }}
            size="small"
          >
            {sidebarCollapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
          </IconButton>
        </Box>
        {isEuroPass && (
          <Box
            sx={{
              bgcolor: '#E3F2FD',
              color: '#1976D2',
              p: 2,
              borderRadius: 1,
              border: '1px solid #BBDEFB',
              mb: 1,
              textAlign: 'center',
            }}
          >
            <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
              📋 Euro Pass CV Mode
            </Typography>
            <Typography variant="caption" sx={{ color: '#666' }}>
              Standardized format - customization options are locked
            </Typography>
          </Box>
        )}
        <List>
          <ListItem
            button
            selected={openPanel === 'template'}
            onClick={() => !isEuroPass && setOpenPanel('template')}
            disabled={isEuroPass}
            sx={{ opacity: isEuroPass ? 0.5 : 1, cursor: isEuroPass ? 'not-allowed' : 'pointer' }}
          >
            <ListItemIcon>
              <DescriptionIcon />
            </ListItemIcon>
            <ListItemText primary="Templates" />
          </ListItem>
          <ListItem
            button
            selected={openPanel === 'design'}
            onClick={() => !isEuroPass && setOpenPanel('design')}
            disabled={isEuroPass}
            sx={{ opacity: isEuroPass ? 0.5 : 1, cursor: isEuroPass ? 'not-allowed' : 'pointer' }}
          >
            <ListItemIcon>
              <FormatPaintIcon />
            </ListItemIcon>
            <ListItemText primary="Design & Font" />
          </ListItem>
          <ListItem
            button
            selected={openPanel === 'improve'}
            onClick={() => !isEuroPass && setOpenPanel('improve')}
            disabled={isEuroPass}
            sx={{ opacity: isEuroPass ? 0.5 : 1, cursor: isEuroPass ? 'not-allowed' : 'pointer' }}
          >
            <ListItemIcon>
              <TextFieldsIcon />
            </ListItemIcon>
            <ListItemText primary="Improve text" />
          </ListItem>
          <ListItem button selected={openPanel === 'ats'} onClick={() => setOpenPanel('ats')}>
            <ListItemIcon>
              <CheckCircleIcon />
            </ListItemIcon>
            <ListItemText primary="Checker" />
          </ListItem>
          <ListItem
            button
            selected={openPanel === 'job'}
            onClick={() => !isEuroPass && setOpenPanel('job')}
            disabled={isEuroPass}
            sx={{ opacity: isEuroPass ? 0.5 : 1, cursor: isEuroPass ? 'not-allowed' : 'pointer' }}
          >
            <ListItemIcon>
              <StarIcon />
            </ListItemIcon>
            <ListItemText primary="Job Recommendation" />
          </ListItem>
          <ListItem button onClick={() => router.push('/ai-tools/resume-builder')}>
            <ListItemIcon>
              <HistoryIcon />
            </ListItemIcon>
            <ListItemText primary="History" />
          </ListItem>
        </List>
        <Divider sx={{ my: 2 }} />
        {/* <Button
          fullWidth
          variant="outlined"
          startIcon={<ShareIcon />}
          sx={{ mb: 1, color: '#7c3aed', borderColor: '#7c3aed' }}
          onClick={() => setShareModal(true)}
        >
          Share Resume
        </Button> */}
        <Button
          fullWidth
          variant="contained"
          sx={{ bgcolor: '#7c3aed' }}
          onClick={handleDownload}
          disabled={downloading}
        >
          {downloading ? (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '100%',
              }}
            >
              <CircularProgress size={24} sx={{ color: '#fff', mr: 1 }} />
              Preparing PDF...
            </Box>
          ) : (
            'Download Resume'
          )}
        </Button>
        {downloadLink && <Box sx={{ mt: 2, textAlign: 'center' }}>{downloadLink}</Box>}
        <Box sx={{}}>
          <Button
            size="medium"
            color="primary"
            variant="outlined"
            // onClick={handleEditAndSave}
            onClick={handleUpdate}
            disabled={saving}
            sx={{
              fontSize: '0.8rem',
              width: '100%',
            }}
          >
            {id ? 'Update Resume' : 'Save Resume'}
          </Button>
          {/* <Button
            sx={{ fontSize: '0.8rem' }}
            size="small"
            color="error"
            variant="outlined"
            onClick={handleResetResume}
          >
            Reset Resume
          </Button> */}
        </Box>
      </Paper>
    </Grid>
  );

  const templatePanelWidth = 370;
  const SidePanel = (
    <Drawer
      anchor="left"
      open={openPanel !== null}
      onClose={() => setOpenPanel(null)}
      variant="persistent"
      sx={{
        '& .MuiDrawer-paper': {
          width: templatePanelWidth,
          maxWidth: '100vw',
          boxShadow: 4,
          borderTopRightRadius: '16px',
          borderBottomRightRadius: '16px',
          zIndex: 1301,
          overflowY: 'auto',
        },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 3,
          pt: 0,
          pb: 0,
          borderBottom: '1px solid #f0f0f0',
        }}
      >
        <Box sx={{ fontWeight: 600, fontSize: 18, py: 2 }}>
          {openPanel === 'template' && 'Select a template'}
          {openPanel === 'design' && 'Design & Font'}
          {openPanel === 'improve' && 'Improve Text'}
          {openPanel === 'ats' && 'ATS Checker'}
          {openPanel === 'job' && 'Job Recommendation'}
        </Box>
        <IconButton onClick={() => setOpenPanel(null)}>
          <CloseIcon />
        </IconButton>
      </Box>
      <Box sx={{ flex: 1, overflowY: 'auto', px: 3, py: 2 }}>
        {openPanel === 'template' && (
          <TemplatePanel
            selectedTemplate={selectedTemplate}
            onSelectTemplate={(key) => setSelectedTemplate(key)}
          />
        )}
        {openPanel === 'design' && (
          <DesignPanel
            values={design}
            onChange={setDesign}
            showTextToolbar={showTextToolbar}
            onCloseTextToolbar={() => setShowTextToolbar(false)}
          />
        )}
        {openPanel === 'improve' && (
          <ImproveTextPanel resumeData={resumeData} setResumeData={setResumeData} />
        )}
        {openPanel === 'ats' && (
          <AtsCheckerPanel resumeData={resumeData} setResumeData={setResumeData} />
        )}
        {openPanel === 'job' && (
          <JobRecommendationPanel resumeData={resumeData} setResumeData={setResumeData} />
        )}
      </Box>
      {openPanel === 'template' && (
        <Box
          sx={{
            px: 3,
            pt: 2,
            pb: 2,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            borderTop: '1px solid #f0f0f0',
          }}
        >
          <Button
            variant="contained"
            sx={{
              bgcolor: '#16d89c',
              color: '#fff',
              fontWeight: 600,
              borderRadius: 2,
              width: '100%',
              py: 1.2,
              boxShadow: 'none',
              '&:hover': { bgcolor: '#13b87a' },
            }}
            onClick={() => setOpenPanel(null)}
          >
            Continue Editing
          </Button>
        </Box>
      )}
    </Drawer>
  );

  const TemplateComponent = templateComponents[selectedTemplate] || Temp1;

  return (
    <ResumeProvider resumeData={resumeData} setResumeData={setResumeData}>
      <Modal
        open={addSectionOpen}
        onClose={() => setAddSectionOpen(false)}
        aria-labelledby="add-section-modal-title"
        aria-describedby="add-section-modal-description"
      >
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: { xs: '95%', sm: '90%', md: '95%', lg: '1100px' },
            maxWidth: '1200px',
            maxHeight: { xs: '95vh', sm: '90vh', md: '85vh' },
            bgcolor: 'background.paper',
            boxShadow: 24,
            borderRadius: { xs: 2, sm: 3 },
            p: { xs: 2, sm: 2.5, md: 3 },
            outline: 'none',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <Box
            sx={{
              borderBottom: '1px solid',
              borderColor: 'divider',
              pb: { xs: 2, sm: 2.5, md: 3 },
              mb: { xs: 2, sm: 2.5, md: 3 },
            }}
          >
            <Typography
              variant="h5"
              component="h2"
              sx={{
                textAlign: 'center',
                fontWeight: 600,
                fontSize: { xs: '1.25rem', sm: '1.5rem' },
              }}
            >
              Add a new section
            </Typography>
          </Box>
          <Box
            sx={{
              flex: 1,
              overflow: 'auto',
              px: { xs: 1, sm: 2 },
              pb: { xs: 2, sm: 3 },
              '&::-webkit-scrollbar': {
                width: '8px',
              },
              '&::-webkit-scrollbar-thumb': {
                backgroundColor: 'rgba(0,0,0,0.2)',
                borderRadius: '4px',
              },
              '&::-webkit-scrollbar-track': {
                backgroundColor: 'rgba(0,0,0,0.05)',
              },
            }}
          >
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xs: 'repeat(auto-fill, minmax(130px, 1fr))',
                  sm: 'repeat(auto-fill, minmax(160px, 1fr))',
                  md: 'repeat(auto-fill, minmax(180px, 1fr))',
                  lg: 'repeat(auto-fill, minmax(200px, 1fr))',
                },
                gap: { xs: 1.5, sm: 2, md: 2.5 },
                justifyContent: 'center',
                alignItems: 'start',
              }}
            >
              {sectionOptions.map((section) => (
                <Box
                  key={section}
                  onClick={() => handleAddSection(section)}
                  sx={{
                    aspectRatio: '2/1',
                    background: isSectionActive(section) ? '#e8f5e8' : '#f7f8fa',
                    borderRadius: 2,
                    boxShadow: isSectionActive(section)
                      ? '0 2px 8px rgba(0,128,0,0.15)'
                      : '0 2px 8px rgba(0,0,0,0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    border: isSectionActive(section)
                      ? '2px solid #4caf50'
                      : '2px solid transparent',
                    transition: 'all 0.2s',
                    position: 'relative',
                    p: { xs: 1, sm: 1.5 },
                    '&:hover': {
                      border: isSectionActive(section)
                        ? '2px solid #4caf50'
                        : '2px solid #70bfffff',
                    },
                  }}
                >
                  {isSectionActive(section) && (
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 8,
                        right: 8,
                        width: { xs: 16, sm: 20 },
                        height: { xs: 16, sm: 20 },
                        background: '#4caf50',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: { xs: 10, sm: 12 },
                        color: 'white',
                        fontWeight: 'bold',
                      }}
                    >
                      ✓
                    </Box>
                  )}
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontSize: { xs: '0.875rem', sm: '1rem' },
                      color: isSectionActive(section) ? '#2e7d32' : '#23395d',
                      mb: 0.5,
                      textAlign: 'center',
                      lineHeight: 1.2,
                      px: 1,
                    }}
                  >
                    {getSectionDisplayName(section)}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: { xs: '0.75rem', sm: '0.875rem' },
                      color: isSectionActive(section) ? '#4caf50' : '#6c7a89',
                      textAlign: 'center',
                    }}
                  >
                    {isSectionActive(section) ? 'Already in template' : 'Add to resume'}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Modal>

      <Box
        sx={{
          minHeight: '100vh', // Allow page to grow beyond viewport
          bgcolor: isDarkMode ? '#28323d' : '#f7f8fa',
          width: '100%',
          maxWidth: '100vw',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Grid
          container
          spacing={{ xs: 2, sm: 2, md: 3 }}
          sx={{
            maxWidth: '1800px',
            margin: '0 auto',
            width: '100%',
            flex: 1,
            p: { xs: 2, sm: 2, md: 3 },
            minHeight: 'fit-content', // Allow grid to expand
          }}
        >
          {/* Sidebar for larger screens */}
          <Grid
            item
            xs={12}
            md={sidebarCollapsed ? 'auto' : 3.5}
            lg={sidebarCollapsed ? 'auto' : 3}
            sx={{
              display: { xs: 'none', md: 'block' },
              position: 'sticky',
              top: 0,
              minHeight: { xs: 'auto', md: '80vh' }, // Use minHeight instead of fixed height
              zIndex: 2,
              transition: 'all 0.3s ease',
              overflow: 'hidden',
              minWidth: sidebarCollapsed ? '48px' : { md: '280px', lg: '300px' },
              width: sidebarCollapsed ? '48px' : undefined,
              background: 'transparent',
            }}
          >
            <Box
              sx={{
                height: '100%',
                overflow: sidebarCollapsed ? 'visible' : 'auto',
                position: 'relative',
                bgcolor: 'transparent',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                pt: 2,
              }}
            >
              {/* Show collapse/expand button depending on state */}
              {sidebarCollapsed ? (
                <IconButton
                  onClick={() => setSidebarCollapsed(false)}
                  sx={{
                    bgcolor: '#fff',
                    border: '1px solid #eee',
                    boxShadow: 1,
                    width: 36,
                    height: 36,
                    mb: 1,
                  }}
                  size="small"
                >
                  <ChevronRightIcon />
                </IconButton>
              ) : (
                <Box sx={{ pt: 4, width: '100%' }}>
                  {sidebarContent}
                </Box>
              )}
            </Box>
          </Grid>
          {/* Main content area */}
          <Grid
            item
            xs={12}
            md={8.5}
            lg={9}
            sx={{
              position: 'relative',
              width: '100%',
              pl: { xs: 0, md: 2, lg: 3 },
              minHeight: 'calc(100vh - 32px)', // Minimum height but allow expansion
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* {!drawerOpen && (
              <Box
                sx={{
                  display: { xs: 'none', md: 'flex' },
                  alignItems: 'center',
                  mb: 2,
                }}
              >
                <IconButton onClick={() => setDrawerOpen(true)}>
                  <MoreVertIcon />
                </IconButton>
                <Typography variant="subtitle2" sx={{ ml: 1 }}>
                  Show Sidebar
                </Typography>
              </Box>
            )} */}
            <Box
              sx={{
                border: "1px solid blue",
                display: { xs: 'flex', md: 'none' },
                position: 'sticky',
                top: 0,
                left: 0,
                zIndex: 10,
                width: '100%',
                bgcolor: (theme) => (theme.palette.mode === 'dark' ? '#28323d' : '#f7f8fa'),
                py: 1,
                px: 2,
                borderBottom: '1px solid',
                borderColor: (theme) =>
                  theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
              }}
            >
              <IconButton
                onClick={() => setDrawerOpen(true)}
                size="large"
                sx={{
                  bgcolor: (theme) =>
                    theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
                  '&:hover': {
                    bgcolor: (theme) =>
                      theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                  },
                }}
              >
                <MoreVertIcon />
              </IconButton>
            </Box>
            <Box
              sx={{
                flex: 1,
                scrollbarWidth: 'thin',
                '&::-webkit-scrollbar': {
                  width: '8px',
                  height: '8px',
                },
                '&::-webkit-scrollbar-thumb': {
                  backgroundColor: 'rgba(0,0,0,0.2)',
                  borderRadius: '4px',
                  '&:horizontal': {
                    backgroundColor: 'rgba(0,0,0,0.3)',
                  },
                },
                '&::-webkit-scrollbar-track': {
                  backgroundColor: 'rgba(0,0,0,0.05)',
                },
                mt: 2,
                mx: 'auto',
                maxWidth: '100%',
                minHeight: 'fit-content', // Allow content to determine height
              }}
            >
              <Box
                ref={resumeRef}
                sx={{
                  minWidth: 'min-content',
                  width: '100%',
                  pb: 4,
                  display: 'flex',
                  justifyContent: 'center',
                  // border:"1px solid red"
                }}
              >
                <TemplateComponent
                  design={design}
                  resumeSettings={resumeSettings}
                  isResumeDataAvailable={isResumeDataAvailable}
                  data={resumeData}
                />
              </Box>
            </Box>
          </Grid>
        </Grid>
        {/* <Drawer
          anchor="left"
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: { xs: '85%', sm: '360px' },
              maxWidth: '400px',
            },
          }}
        >
          {sidebarContent}
        </Drawer> */}

        <Modal open={showRechargeModal} onClose={() => setShowRechargeModal(false)}>
          <Box
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              bgcolor: 'background.paper',
              p: 4,
              borderRadius: 2,
              boxShadow: 24,
              minWidth: 320,
              textAlign: 'center',
            }}
          >
            <Typography variant="h6" mb={2}>
              Refill Limit
            </Typography>
            <Typography mb={2}>
              Exchange <b>25 credits</b> to refill your resume update limit by <b>10</b>.
            </Typography>
            <Button
              variant="contained"
              color="primary"
              onClick={handleEditAndSave}
              disabled={rechargeLoading}
              sx={{ minWidth: 120 }}
            >
              {rechargeLoading ? <CircularProgress size={20} /> : 'Refill Now'}
            </Button>
            <Button
              variant="text"
              onClick={() => setShowRechargeModal(false)}
              sx={{ ml: 2 }}
            >
              Cancel
            </Button>
          </Box>
        </Modal>

        {SidePanel}
        <FileManagerShareDialog
          message="Hello message"
          link="my_url"
          open={shareModal}
          shared={false}
          onCopyLink={handleCopy}
          onClose={() => setShareModal(false)}
        />
        <FileManagerNewFolderDialog
          newFolder={newFolder}
          open={newFolder.value}
          onClose={newFolder.onFalse}
          title="Top Up Credits"
          onCreate={() => {
            newFolder.onFalse();
            setFolderName('');
            // logger.info('CREATE NEW FOLDER', folderName);
          }}
          folderName={folderName}
          onChangeFolderName={handleChangeFolderName}
          credit
        />
        {/* <CreditDeductionDialog
          open={showCreditDialog}
          onClose={() => setShowCreditDialog(false)}
          credits={totalpageNumber * price}
          wordCount={totalpageNumber}
          price={price}
          unitLabel="slide"
          description={`This presentation has ${noOfSlides} slides. Proceeding will deduct ${price * noOfSlides} credits (${price} credits/slide). Do you want to continue?`}
          onConfirm={() => {
            setShowCreditDialog(false);
            onSubmit();
          }}
        /> */}
        <InsufficientCreditsDialog
          open={showInsufficientDialog}
          onClose={() => setShowInsufficientDialog(false)}
        />
      </Box>
    </ResumeProvider>
  );
};
