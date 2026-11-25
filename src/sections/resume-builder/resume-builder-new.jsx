import React, { useCallback, useEffect, useState } from 'react';
import {
  Box,
  Button,
  Typography,
  Stack,
  TextField,
  InputAdornment,
  CircularProgress,
  Grid,
  Card,
  CardMedia,
  CardActions,
  IconButton,
  useTheme,
} from '@mui/material';
import CreditDeductionDialog from 'src/components/CreditDeductionDialog';
import { CloudUpload, LinkedIn, ArrowBack } from '@mui/icons-material';
import { ResumeEditor } from './resume-editor';
import * as pdfjsLib from 'pdfjs-dist/build/pdf';
import 'pdfjs-dist/build/pdf.worker.entry';
import { useDispatch, useSelector } from 'react-redux';
import { getAllPaidToolFiles, getUploadedResumeJson } from 'src/redux/aiToolsReducer/action';
import { useRouter } from 'src/routes/hooks';
import { useParams } from 'react-router';
import { SubscriptionModal } from 'src/components/subscriptionModal/subscriptionModal';
import AuthModal from 'src/components/authModal/authModal';
import { FileManagerNewFolderDialog } from '../file-manager/file-manager-new-folder-dialog';
import { useBoolean } from 'src/hooks/use-boolean';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import SideLabel from 'src/components/sideLabel/sideLabel';
import InsufficientCreditsDialog from 'src/components/InsufficientCreditsDialog';
import { toast } from 'sonner';
import { logger } from 'src/utils/logger';
pdfjsLib.GlobalWorkerOptions.workerSrc =
  window.location.origin + '/node_modules/pdfjs-dist/build/pdf.worker.entry.js';

export const ResumeBuilderNew = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { id, userId } = useParams();
  const [step, setStep] = useState(id ? 5 : 0);
  const [loading, setLoading] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [file, setFile] = useState(null);
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [oldResumeData, setOldResumeData] = useState(null);
  const [pendingTemplate, setPendingTemplate] = useState(null);
  const [showCreditConfirmModal, setShowCreditConfirmModal] = useState(false);
  const [showInsufficientModal, setShowInsufficientModal] = useState(false);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  const [hasExistingResume, setHasExistingResume] = useState(null);
  const [authModalVisible, setAuthModalVisible] = useState(false);
  const [folderName, setFolderName] = useState('');
  const [creditAction, setCreditAction] = useState(''); // 'upload', 'linkedin', 'plain'
  const { token, allMessage, isAuth, activeSubscription } = useSelector(
    (store) => store.AuthReducer
  );
  console.log("oldResumeData:",oldResumeData)
  const amount = useSelector((store) => store.AuthReducer.account);
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === 'dark';
  const price = allMessage
    .filter((tool) => tool.tool_name === 'Resume Builder')
    .map((tool) => tool.price)[0];

  const TEMPLATES = Array.from({ length: 2 }, (_, i) => ({
    key: `template${i + 1}`,
    label: `Template ${i + 1}`,
    image: `/public/assets/template${i + 1}.png`,
    price: price,
  }));

  // Reset modals on step change
  useEffect(() => {
    setShowCreditConfirmModal(false);
    setShowInsufficientModal(false);
    setIsSubscriptionModalOpen(false);
    setAuthModalVisible(false);
  }, [step]);

  // Show welcome for 2 seconds, then move to step 1
  useEffect(() => {
    if (step === 0) {
      const timer = setTimeout(() => setStep(1), 2000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  async function validatePdfFile(file) {
    if (file.size > 50 * 1024 * 1024) {
      return { valid: false, message: 'File must be less than 50MB.' };
    }
    if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
      const arrayBuffer = await file.arrayBuffer();
      try {
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer, password: '' }).promise;
        if (pdf.numPages > 10) {
          return { valid: false, message: 'PDF must be less than 10 pages.' };
        }
      } catch (err) {
        if (err?.name === 'PasswordException') {
          return { valid: false, message: 'PDF must not be password protected.' };
        } else {
          return { valid: false, message: 'Failed to read PDF file.' };
        }
      }
    }
    return { valid: true };
  }

  async function uploadResumeToApi(file, token) {
    const formData = new FormData();
    formData.append('files', file);
    formData.append('template', selectedTemplate?.name || 'Sample');
    formData.append('template_charge', price);

    try {
      const resumeJson = await dispatch(getUploadedResumeJson(formData, token));
      setOldResumeData(resumeJson);
      return resumeJson;
    } catch (err) {
      alert('Failed to upload resume: ' + (err?.message || 'Unknown error'));
      return null;
    }
  }

  const goToStepWithLoader = (nextStep) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(nextStep);
    }, 1400);
  };

  const BackBtn = ({ to }) => (
    <IconButton
      onClick={() => {
        setStep(to);
        setShowCreditConfirmModal(false);
        setShowInsufficientModal(false);
        setIsSubscriptionModalOpen(false);
        setAuthModalVisible(false);
      }}
      sx={{
        position: 'absolute',
        top: 24,
        left: 0,
        bgcolor: 'color.primary',
        boxShadow: 1,
        zIndex: 10,
        '&:hover': { bgcolor: 'grey.100' },
      }}
      size="large"
    >
      <ArrowBack />
    </IconButton>
  );

  // Render step-specific content
  let stepContent = null;

  // Welcome (Step 0)
  if (step === 0) {
    stepContent = (
      <Box
        minHeight="calc(100vh - 130px)"
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
      >
        <Box mb={4} mt={6}>
          <Box
            sx={{
              width: 160,
              height: 160,
              borderRadius: '50%',
              overflow: 'visible',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto',
            }}
          >
            <img
              src="/assets/profile_img.jpeg"
              alt="avatar"
              style={{
                width: 140,
                height: 140,
                borderRadius: '50%',
                objectFit: 'cover',
                border: '6px solid #fff',
                boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
                zIndex: 2,
                position: 'relative',
              }}
            />
          </Box>
        </Box>
        <Typography variant="h4" fontWeight={600} mb={2} textAlign="center">
          Hello!
        </Typography>
        <Typography variant="h5" fontWeight={400} color="text.secondary" textAlign="center">
          I’m Sophia, your personal resume expert
        </Typography>
      </Box>
    );
  }

  // Step 1: Existing Resume?
  if (step === 1) {
    stepContent = (
      <Box
        minHeight="calc(100vh - 130px)"
        display="flex"
        flexDirection="column"
        alignItems="center"
        position="relative"
        margin={4}
      >
        <Box width="100%" maxWidth={500} mx="auto" mt={2} mb={4}>
          <Box display="flex" alignItems="center" justifyContent="center">
            <Box
              sx={{
                width: 40,
                height: 40,
                bgcolor: 'primary.main',
                color: '#fff',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
              }}
            >
              1
            </Box>
            <Box flex={1} height={4} bgcolor="primary.main" mx={1} borderRadius={2} />
            <Box
              sx={{
                width: 40,
                height: 40,
                bgcolor: '#e0e7ef',
                color: '#333',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
              }}
            >
              2
            </Box>
            <Box flex={1} height={4} bgcolor="#e0e7ef" mx={1} borderRadius={2} />
            <Box
              sx={{
                width: 40,
                height: 40,
                bgcolor: '#e0e7ef',
                color: '#333',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
              }}
            >
              3
            </Box>
          </Box>
        </Box>
        <Box mb={4}>
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="avatar"
            style={{
              width: 120,
              height: 120,
              borderRadius: '50%',
              objectFit: 'cover',
              background: '#fff',
              boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
            }}
          />
        </Box>
        <Typography variant="h4" fontWeight={700} mb={2} textAlign="center">
          Do you have an existing resume to use as a starting point?
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} mt={2}>
          <Button
            variant="contained"
            color="success"
            size="large"
            onClick={() => {
              setHasExistingResume(true);
              setStep(2);
            }}
            sx={{ minWidth: 120, fontWeight: 600, fontSize: 18 }}
          >
            Yes
          </Button>
          <Button
            variant="contained"
            color="primary"
            size="large"
            onClick={() => {
              setHasExistingResume(false);
              setStep(2);
            }}
            sx={{ minWidth: 120, fontWeight: 600, fontSize: 18 }}
          >
            No
          </Button>
        </Stack>
      </Box>
    );
  }

  // Step 2: Template Selection (used for BOTH flows)
  if (step === 2) {
    stepContent = (
      <Box
        minHeight="calc(100vh - 130px)"
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        position="relative"
        margin={4}
      >
        <BackBtn to={1} />
        <Box width="100%" maxWidth={500} mx="auto" mt={10} mb={4}>
          <Box display="flex" alignItems="center" justifyContent="center">
            <Box
              sx={{
                width: 40,
                height: 40,
                bgcolor: 'primary.main',
                color: '#fff',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
              }}
            >
              1
            </Box>
            <Box flex={1} height={4} bgcolor="primary.main" mx={1} borderRadius={2} />
            <Box
              sx={{
                width: 40,
                height: 40,
                bgcolor: 'primary.main',
                color: '#fff',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
              }}
            >
              2
            </Box>
            <Box flex={1} height={4} bgcolor="#e0e7ef" mx={1} borderRadius={2} />
            <Box
              sx={{
                width: 40,
                height: 40,
                bgcolor: '#e0e7ef',
                color: '#333',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
              }}
            >
              3
            </Box>
          </Box>
        </Box>
        <Box mb={4}>
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="avatar"
            style={{
              width: 120,
              height: 120,
              borderRadius: '50%',
              objectFit: 'cover',
              background: '#fff',
              boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
            }}
          />
        </Box>
        <Typography variant="h5" fontWeight={600} mb={2} textAlign="center">
          Please select a template for your resume.
          <br />
          You can always change it later.
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, 1fr)',
              sm: 'repeat(3, 1fr)',
              md: 'repeat(4, 1fr)',
              lg: 'repeat(5, 1fr)',
            },
            gap: 3,
            py: 3,
          }}
        >
          {TEMPLATES.map((tpl) => (
            <Box
              key={tpl.key}
              onClick={() => {
                setPendingTemplate(tpl.key);
                setSelectedTemplate(tpl.key);
                setStep(3);
              }}
              sx={{
                textAlign: 'center',
                bgcolor: isDarkMode ? '#23272f' : '#fff',
                borderRadius: 2,
                boxShadow: isDarkMode
                  ? '0 2px 8px rgba(20,20,40,0.30)'
                  : '0 2px 8px rgba(60,60,120,0.10)',
                p: 2,
                transition: 'all 0.25s ease',
                border:
                  selectedTemplate === tpl.key ? '2px solid #42ccb4' : '1px solid transparent',
                cursor: 'pointer',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: isDarkMode
                    ? '0 8px 24px rgba(60,120,180,0.25)'
                    : '0 8px 24px rgba(80,80,180,0.15)',
                  borderColor: 'primary.main',
                },
              }}
            >
              <img
                src={tpl.image}
                alt={tpl.label}
                style={{
                  width: '100%',
                  maxWidth: 180,
                  height: 240,
                  objectFit: 'cover',
                  borderRadius: 6,
                  marginBottom: 16,
                  boxShadow: isDarkMode
                    ? '0 2px 8px rgba(20,20,40,0.30)'
                    : '0 2px 8px rgba(80,80,180,0.10)',
                }}
              />
              <Typography
                fontWeight={700}
                fontSize={16}
                color={isDarkMode ? 'secondary.light' : 'text.primary'}
                mb={1}
                sx={{ letterSpacing: 0.5 }}
              >
                {tpl.label}
              </Typography>
            </Box>
          ))}
        </Box>
        {!hasExistingResume && (
          <Button variant="text" color="primary" onClick={() => setStep(3)} sx={{ mt: 2 }}>
            Skip This Step
          </Button>
        )}
      </Box>
    );
  }

  // Step 3: Branch based on whether user has existing resume
  if (step === 3) {
    if (hasExistingResume === true) {
      // Explicitly check for true
      // Resume Upload UI
      stepContent = (
        <Box
          minHeight="calc(100vh - 130px)"
          display="flex"
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
          position="relative"
          margin={4}
        >
          <BackBtn to={2} />
          <Box width="100%" maxWidth={500} mx="auto" mt={10} mb={4}>
            <Box display="flex" alignItems="center" justifyContent="center">
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  bgcolor: 'primary.main',
                  color: '#fff',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                }}
              >
                1
              </Box>
              <Box flex={1} height={4} bgcolor="primary.main" mx={1} borderRadius={2} />
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  bgcolor: 'primary.main',
                  color: '#fff',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                }}
              >
                2
              </Box>
              <Box flex={1} height={4} bgcolor="primary.main" mx={1} borderRadius={2} />
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  bgcolor: 'primary.main',
                  color: '#fff',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                }}
              >
                3
              </Box>
            </Box>
          </Box>
          <Box mb={4}>
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="avatar"
              style={{
                width: 120,
                height: 120,
                borderRadius: '50%',
                objectFit: 'cover',
                background: '#fff',
                boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
              }}
            />
          </Box>
          <Typography variant="h5" fontWeight={600} mb={2} textAlign="center">
            Great. Please upload it for a quick start.
          </Typography>
          <Card
            sx={{
              mt: 3,
              p: 4,
              borderRadius: 2,
              boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
              minWidth: 350,
              maxWidth: 420,
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            {uploading ? (
              <>
                <Typography mb={2}>Your resume is uploading...</Typography>
                <Button
                  variant="contained"
                  color="inherit"
                  disabled
                  startIcon={<CloudUpload />}
                  sx={{ minWidth: 180, fontWeight: 700 }}
                >
                  Upload Resume
                </Button>
              </>
            ) : (
              <>
                <Typography mb={2}>
                  Drop your resume here or choose a file.
                  <br />
                  PDF and docs only.
                </Typography>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  style={{ display: 'none' }}
                  id="resume-upload"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;

                    // Validate file first
                    const result = await validatePdfFile(file);
                    if (!result.valid) {
                      toast.error(result.message);
                      return;
                    }

                    // Check authentication
                    if (!isAuth) {
                      setAuthModalVisible(true);
                      return;
                    }

                    // Check balance
                    if (amount < price) {
                      setShowInsufficientModal(true);
                      return;
                    }

                    // Store file temporarily
                    setFile(file);

                    // Show credit deduction confirmation for file upload
                    setCreditAction('upload');
                    setShowCreditConfirmModal(true);
                  }}
                />
                <label htmlFor="resume-upload">
                  <Button
                    variant="contained"
                    color="success"
                    component="span"
                    startIcon={<CloudUpload />}
                    sx={{ minWidth: 180, fontWeight: 700 }}
                  >
                    Upload Resume
                  </Button>
                </label>
              </>
            )}
          </Card>
          <Typography variant="caption" color="text.secondary" mt={2}>
            <span role="img" aria-label="lock">
              🔒
            </span>{' '}
            We never share your data with 3rd parties or use it for AI model training.
          </Typography>
        </Box>
      );
    } else if (hasExistingResume === false) {
      // Explicitly check for false
      // LinkedIn Import UI
      stepContent = (
        // <Box
        //   minHeight="calc(100vh - 130px)"
        //   display="flex"
        //   flexDirection="column"
        //   alignItems="center"
        //   position="relative"
        //   margin={4}
        // >
        //   <BackBtn to={2} />
        //   <Box width="100%" maxWidth={500} mx="auto" mt={10} mb={4}>
        //     <Box display="flex" alignItems="center" justifyContent="center">
        //       <Box
        //         sx={{
        //           width: 40,
        //           height: 40,
        //           bgcolor: 'primary.main',
        //           color: '#fff',
        //           borderRadius: '50%',
        //           display: 'flex',
        //           alignItems: 'center',
        //           justifyContent: 'center',
        //           fontWeight: 700,
        //         }}
        //       >
        //         1
        //       </Box>
        //       <Box flex={1} height={4} bgcolor="primary.main" mx={1} borderRadius={2} />
        //       <Box
        //         sx={{
        //           width: 40,
        //           height: 40,
        //           bgcolor: 'primary.main',
        //           color: '#fff',
        //           borderRadius: '50%',
        //           display: 'flex',
        //           alignItems: 'center',
        //           justifyContent: 'center',
        //           fontWeight: 700,
        //         }}
        //       >
        //         2
        //       </Box>
        //       <Box flex={1} height={4} bgcolor="primary.main" mx={1} borderRadius={2} />
        //       <Box
        //         sx={{
        //           width: 40,
        //           height: 40,
        //           bgcolor: 'primary.main',
        //           color: '#fff',
        //           borderRadius: '50%',
        //           display: 'flex',
        //           alignItems: 'center',
        //           justifyContent: 'center',
        //           fontWeight: 700,
        //         }}
        //       >
        //         3
        //       </Box>
        //     </Box>
        //   </Box>
        //   <Box mb={4}>
        //     <img
        //       src="https://randomuser.me/api/portraits/women/44.jpg"
        //       alt="avatar"
        //       style={{
        //         width: 120,
        //         height: 120,
        //         borderRadius: '50%',
        //         objectFit: 'cover',
        //         background: '#fff',
        //         boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
        //       }}
        //     />
        //   </Box>
        //   <Typography variant="h5" fontWeight={600} mb={4} textAlign="center">
        //     Would you like to save time by importing your LinkedIn?
        //   </Typography>
        //   <Box display="flex" alignItems="center" justifyContent="center" width="100%">
        //     <TextField
        //       placeholder="https://linkedin.com/in/..."
        //       value={linkedinUrl}
        //       onChange={(e) => setLinkedinUrl(e.target.value)}
        //       InputProps={{
        //         startAdornment: (
        //           <InputAdornment position="start">
        //             <LinkedIn color="primary" />
        //           </InputAdornment>
        //         ),
        //       }}
        //       sx={{ minWidth: 320, maxWidth: 400, mr: 2 }}
        //       size="medium"
        //     />
        //     <Button
        //       variant="contained"
        //       color="primary"
        //       disabled={!linkedinUrl}
        //       onClick={() => {
        //         // Check for sufficient credits first
        //         if (amount < price) {
        //           setShowInsufficientModal(true);
        //           return;
        //         }
        //         // Otherwise, proceed to import
        //         setCreditAction('linkedin');
        //         setShowCreditConfirmModal(true);
        //       }}
        //     >
        //       Import
        //     </Button>
        //   </Box>
        //   <Button
        //     variant="text"
        //     color="primary"
        //     onClick={() => {
        //       // First check if user is authenticated
        //       if (!isAuth) {
        //         setAuthModalVisible(true);
        //         return;
        //       }

        //       // Check for sufficient balance
        //       if (amount < price) {
        //         setShowInsufficientModal(true);
        //         return;
        //       }

        //       // Show credit deduction confirmation for file upload
        //       setCreditAction('plain');

        //       // Show credit deduction confirmation
        //       setShowCreditConfirmModal(true);
        //     }}
        //     sx={{ mt: 3 }}
        //   >
        //     Skip This Step
        //   </Button>
        // </Box>
        <Box
          minHeight="calc(100vh - 130px)"
          display="flex"
          flexDirection="column"
          alignItems="center"
          position="relative"
          margin={4}
        >
          <BackBtn to={2} />
          <Box width="100%" maxWidth={500} mx="auto" mt={10} mb={4}>
            <Box display="flex" alignItems="center" justifyContent="center">
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  bgcolor: 'primary.main',
                  color: '#fff',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                }}
              >
                1
              </Box>
              <Box flex={1} height={4} bgcolor="primary.main" mx={1} borderRadius={2} />
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  bgcolor: 'primary.main',
                  color: '#fff',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                }}
              >
                2
              </Box>
              <Box flex={1} height={4} bgcolor="primary.main" mx={1} borderRadius={2} />
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  bgcolor: 'primary.main',
                  color: '#fff',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                }}
              >
                3
              </Box>
            </Box>
          </Box>
          <Box mb={4}>
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="avatar"
              style={{
                width: 120,
                height: 120,
                borderRadius: '50%',
                objectFit: 'cover',
                background: '#fff',
                boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
              }}
            />
          </Box>
          <Typography variant="h5" fontWeight={600} mb={4} textAlign="center">
            You will start with a blank template.
          </Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={() => setStep(4)}
            sx={{ mt: 3, minWidth: 180, fontWeight: 600 }}
          >
            Continue
          </Button>
        </Box>
      );
    }
  }

  // Step 4: Loader before final editor (works for both flows)
  if (step === 4 || loading) {
    stepContent = (
      <Box
        minHeight="calc(100vh - 130px)"
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        position="relative"
      >
        <Box mb={4}>
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="avatar"
            style={{
              width: 120,
              height: 120,
              borderRadius: '50%',
              objectFit: 'cover',
              background: '#fff',
              boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
            }}
          />
        </Box>
        <Typography variant="h5" fontWeight={600} mb={2} textAlign="center">
          I now have enough to show you the first draft of your new resume.
        </Typography>
        <Typography variant="h5" fontWeight={500} mb={4} textAlign="center">
          Let’s take a look!
        </Typography>
        <CircularProgress size={48} color="primary" />
      </Box>
    );
  }

  // Handle auto-transition from loading to editor
  useEffect(() => {
    if (step === 4 || loading) {
      const timer = setTimeout(() => setStep(5), 1200);
      return () => clearTimeout(timer);
    }
  }, [step, loading]);

  // Step 5: Final Editor UI
  if (step === 5) {
    stepContent = (
      <Box
        minHeight="calc(100vh - 130px)"
        width="100%"
        // border="1px solid red"
      >
        <ResumeEditor oldResumeData={oldResumeData} setOldResumeData={setOldResumeData} />
      </Box>
    );
  }
  useEffect(() => {
    // If both id and userId are present, fetch using getAllPaidToolFiles
    if (id && userId) {
      (async () => {
        try {
          const response = await dispatch(
            getAllPaidToolFiles({ toolName: 'resume_data', docs_id: id, token: token })
          );
          setOldResumeData(response?.data?.data[0]?.resume_json);
          logger.log('Fetched resume data for id/userId:', response?.data?.data[0]?.resume_json);
        } catch (error) {
          logger.error('Error fetching resume data for id/userId:', error);
        }
      })();
    } else if (id) {
      // Normal flow: fetch resume data for just id (if needed)
      // ...existing code...
      // If you have another fetch logic for just id, place it here
    }
  }, [id, userId, token, dispatch]);
  return (
    <>
      {stepContent}

      {/* Credit Deduction Modal */}
      <CreditDeductionDialog
        open={showCreditConfirmModal}
        onClose={() => setShowCreditConfirmModal(false)}
        price={price}
        onConfirm={async () => {
          setShowCreditConfirmModal(false);
          switch (creditAction) {
            case 'upload':
              if (file) {
                setUploading(true);
                const apiResult = await uploadResumeToApi(file, token);
                setUploading(false);
                if (apiResult) {
                  setStep(4);
                  const docsId = apiResult?.data?.docs_id;
                  if (docsId) {
                    router.push(`/ai-tools/resume-builder/edit/${docsId}`);
                  }
                }
              }
              break;
            case 'linkedin':
              if (linkedinUrl) {
                goToStepWithLoader(5);
              }
              break;
            case 'plain':
              goToStepWithLoader(5);
              break;
            default:
              if (pendingTemplate) {
                setStep(3);
              } else {
                goToStepWithLoader(5);
              }
          }
          setCreditAction('');
        }}
        confirmText="Confirm"
      />

      {/* Insufficient Credit Modal */}
      <InsufficientCreditsDialog
        open={showInsufficientModal}
        onClose={() => setShowInsufficientModal(false)}
      />

      <AuthModal
        heading="Login to continue"
        description="Log in or sign up to access premium tools, file chat, AI Assistant, and more"
        isAuth={isAuth}
        visible={authModalVisible}
        onClose={() => setAuthModalVisible(false)}
        setAuthModalVisible={setAuthModalVisible}
      />

      <SideLabel price={price} unit="Resume" />
    </>
  );
};
