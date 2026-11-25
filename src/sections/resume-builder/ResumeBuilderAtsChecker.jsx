import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Stack,
  CircularProgress,
  IconButton,
  Collapse,
  Grid,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Alert,
  Button,
  Divider
} from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import axios from 'axios';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import WarningIcon from '@mui/icons-material/Warning';
import PersonIcon from '@mui/icons-material/Person';
import SchoolIcon from '@mui/icons-material/School';
import WorkIcon from '@mui/icons-material/Work';
import CodeIcon from '@mui/icons-material/Code';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import LanguageIcon from '@mui/icons-material/Language';
import InterestsIcon from '@mui/icons-material/Interests';
import DescriptionIcon from '@mui/icons-material/Description';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { styled, useTheme } from '@mui/material/styles';
import { getUploadedResumeJson } from 'src/redux/aiToolsReducer/action';
import { walletBalance, walletTransactionHistory } from 'src/redux/authReducer/action';
import { logger } from 'src/utils/logger';

const StyledCard = styled(Card)(({ theme }) => ({
  height: '100%',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: theme.shadows[8],
  },
}));

const ScoreCircle = ({ score, size = 120 }) => {
  const theme = useTheme();
  const percentage = Math.round(score);
  const color = percentage >= 80 ? '#4CAF50' : percentage >= 60 ? '#FF9800' : '#F44336';

  return (
    <Box sx={{ position: 'relative', display: 'inline-flex' }}>
      <CircularProgress
        variant="determinate"
        value={100}
        size={size}
        thickness={4}
        sx={{ color: theme.palette.grey[200] }}
      />
      <CircularProgress
        variant="determinate"
        value={percentage}
        size={size}
        thickness={4}
        sx={{
          color,
          position: 'absolute',
          left: 0,
        }}
      />
      <Box
        sx={{
          top: 0,
          left: 0,
          bottom: 0,
          right: 0,
          position: 'absolute',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
        }}
      >
        <Typography variant="h3" component="div" color={color} fontWeight="bold">
          {percentage}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          /100
        </Typography>
      </Box>
    </Box>
  );
};

const SectionIcon = ({ section }) => {
  const iconProps = { sx: { fontSize: 20 } };
  switch (section) {
    case 'personalInformation': return <PersonIcon {...iconProps} />;
    case 'summary': return <DescriptionIcon {...iconProps} />;
    case 'education': return <SchoolIcon {...iconProps} />;
    case 'experience': return <WorkIcon {...iconProps} />;
    case 'skills': return <CodeIcon {...iconProps} />;
    case 'projects': return <CodeIcon {...iconProps} />;
    case 'additional': return <EmojiEventsIcon {...iconProps} />;
    case 'languages': return <LanguageIcon {...iconProps} />;
    case 'awards': return <EmojiEventsIcon {...iconProps} />;
    case 'interests': return <InterestsIcon {...iconProps} />;
    default: return <DescriptionIcon {...iconProps} />;
  }
};

const FeedbackItem = ({ feedback, index }) => {
  // Parse feedback type based on emoji/icon
  const isError = feedback.includes('❌');
  const isWarning = feedback.includes('⚠️');
  const isInfo = feedback.includes('💡');
  const isSuccess = feedback.includes('✅');

  // Determine severity
  const severity = isError ? 'error' : isWarning ? 'warning' : isInfo ? 'info' : 'success';
  const icon = isError ? <ErrorIcon /> : isWarning ? <WarningIcon /> : isInfo ? <WarningIcon /> : <CheckCircleIcon />;

  return (
    <Alert
      severity={severity}
      sx={{ mb: 1 }}
      icon={icon}
    >
      <Typography variant="body2">{feedback}</Typography>
    </Alert>
  );
};

const ResumeBuilderAtsChecker = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const theme = useTheme();
  const { token } = useSelector((store) => store.AuthReducer);
  const [expandedSections, setExpandedSections] = React.useState({});
  const [uploading, setUploading] = React.useState(false);
  const [uploadedFile, setUploadedFile] = React.useState(null);
  const [analysisData, setAnalysisData] = React.useState(null);
  const [resolving, setResolving] = React.useState(false);
  const fileInputRef = React.useRef(null);

  const { file, response } = location.state || {};

  // Use data from location state or uploaded analysis
  const data = response || analysisData;
  logger.log("data:", data);
  const currentFile = file || uploadedFile;

  const handleFileUpload = async (event) => {
    const selectedFile = event.target.files?.[0];
    if (!selectedFile) return;

    // Helper to reset file input
    const resetInput = () => {
      if (fileInputRef.current) fileInputRef.current.value = '';
    };

    // 1. File size check (max 10MB)
    if (selectedFile.size > 10 * 1024 * 1024) {
      toast.error('File must be less than 10MB.');
      resetInput();
      return;
    }

    // 2. Only allow PDF, DOC, DOCX
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
    if (!allowedTypes.includes(selectedFile.type)) {
      toast.error('Only PDF, DOC, and DOCX files are supported.');
      resetInput();
      return;
    }

    // 3. PDF-specific checks (corruption, page count)
    if (selectedFile.type === 'application/pdf') {
      try {
        const arrayBuffer = await selectedFile.arrayBuffer();
        const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer, password: '' }).promise;

        if (pdf.numPages > 5) {
          toast.error('PDF must be 5 pages or less.');
          resetInput();
          return;
        }
      } catch (err) {
        toast.error('PDF is corrupt or cannot be processed.');
        resetInput();
        return;
      }
    }

    setUploading(true);
    setUploadedFile(selectedFile);

    try {
      const formData = new FormData();
      formData.append('files', selectedFile);

      const apiResponse = await axios.post(
        `${API_KEY}get/ats/score/`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token?.access}`,
          },
        }
      );

      setAnalysisData(apiResponse.data.msg);
      toast.success('Resume analyzed successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to analyze resume');
      setUploadedFile(null);
    } finally {
      setUploading(false);
      resetInput();
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleNewAnalysis = () => {
    // Reset states and trigger file upload for new analysis
    setAnalysisData(null);
    setUploadedFile(null);
    fileInputRef.current?.click();
  };

  const handleResolveIssues = async () => {
    if (!currentFile || !data) return;

    setResolving(true);
    try {
      const formData = new FormData();
      formData.append('files', currentFile);
      formData.append('template', 'Sample');
      formData.append('template_charge', 50);

      const resumeJson = await dispatch(getUploadedResumeJson(formData, token));
      dispatch(walletBalance(token));
      dispatch(walletTransactionHistory(token));
      // Navigate to resume builder with the resolved resume ID
      logger.log('resumeJson:', resumeJson);
      if (!resumeJson) {
        toast.error('Failed to upload resume.');
        return;
      }
      setTimeout(() => {
        toast.success('Resume uploaded successfully!');
        // Instead of opening template modal, navigate directly if needed
        if (resumeJson && resumeJson.data && resumeJson.data.docs_id && resumeJson.data.msg) {
          navigate(`/ai-tools/resume-builder/edit/${resumeJson.data.docs_id}`, {
            state: {
              resumeData: resumeJson.data.msg,
              resumeId: resumeJson.data.docs_id,
              template: "temp1",
              atsScore: analysisData
            },
          });
        }
      }, 2000);
      return resumeJson;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to resolve issues');
    } finally {
      setResolving(false);
    }
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const getSectionLabel = (section) => {
    const labels = {
      personalInformation: 'Personal Information',
      summary: 'Summary',
      education: 'Education',
      experience: 'Experience',
      skills: 'Skills',
      projects: 'Projects',
      additional: 'Additional Sections',
      languages: 'Languages',
      awards: 'Awards & Certifications',
      interests: 'Interests & Hobbies'
    };
    return labels[section] || section;
  };

  const getRatingColor = (rating) => {
    switch (rating) {
      case 'A': return 'success.main';
      case 'B': return 'info.main';
      case 'C': return 'warning.main';
      case 'D': return 'error.main';
      case 'F': return 'error.dark';
      default: return 'text.primary';
    }
  };

  const getATSReadinessColor = (readiness) => {
    switch (readiness?.toLowerCase()) {
      case 'high': return 'success.main';
      case 'medium': return 'warning.main';
      case 'low': return 'error.main';
      default: return 'text.primary';
    }
  };

  // Show upload UI if no data is available and not currently uploading
  if (!currentFile || !data || !data.scores || !data.feedback) {
    if (uploading) {
      return (
        <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
          <CircularProgress size={60} />
          <Typography sx={{ mt: 2 }}>Analyzing your resume...</Typography>
        </Box>
      );
    }

    return (
      <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: '800px', margin: '0 auto', minHeight: '100vh' }}>
        {/* Header */}
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
          <Box>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              ATS Resume Checker
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Upload your resume to get an instant ATS compatibility score
            </Typography>
          </Box>
          <Button
            variant="outlined"
            onClick={() => navigate('/ai-tools/resume-builder')}
          >
            Back to Resume Builder
          </Button>
        </Stack>

        {/* Upload Section */}
        <Grid container spacing={4}>
          <Grid item xs={12}>
            <Card>
              <CardContent sx={{ textAlign: 'center', py: 6 }}>
                <Box sx={{ mb: 4 }}>
                  <CloudUploadIcon sx={{ fontSize: 80, color: 'primary.main', mb: 2 }} />
                  <Typography variant="h5" fontWeight="bold" gutterBottom>
                    Upload Your Resume
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                    Get an instant ATS compatibility score and detailed feedback to improve your resume
                  </Typography>
                </Box>

                <Button
                  variant="contained"
                  size="large"
                  startIcon={<CloudUploadIcon />}
                  onClick={handleUploadClick}
                  sx={{ mb: 2, px: 4, py: 1.5 }}
                >
                  Choose Resume File
                </Button>

                <Typography variant="caption" display="block" color="text.secondary">
                  Supports PDF, DOC, and DOCX files (Max 10MB)
                </Typography>

                {/* Hidden file input */}
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept=".pdf,.doc,.docx"
                  style={{ display: 'none' }}
                />
              </CardContent>
            </Card>
          </Grid>

          {/* Features */}
          <Grid item xs={12}>
            <Typography variant="h6" fontWeight="bold" sx={{ mb: 3 }}>
              What you'll get:
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={4}>
                <Card sx={{ height: '100%' }}>
                  <CardContent sx={{ textAlign: 'center', py: 3 }}>
                    <CheckCircleIcon sx={{ fontSize: 48, color: 'success.main', mb: 2 }} />
                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                      ATS Score
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Get an overall compatibility score showing how well your resume passes ATS systems
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} md={4}>
                <Card sx={{ height: '100%' }}>
                  <CardContent sx={{ textAlign: 'center', py: 3 }}>
                    <ErrorIcon sx={{ fontSize: 48, color: 'warning.main', mb: 2 }} />
                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                      Issue Detection
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Identify specific problems that might prevent your resume from being seen by recruiters
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} md={4}>
                <Card sx={{ height: '100%' }}>
                  <CardContent sx={{ textAlign: 'center', py: 3 }}>
                    <DescriptionIcon sx={{ fontSize: 48, color: 'info.main', mb: 2 }} />
                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                      Actionable Tips
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Receive detailed recommendations to optimize your resume for better ATS performance
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    );
  }

  const { scores, feedback, overall_analysis, total_weights } = data;
  const totalIssues = Object.values(feedback).reduce((sum, items) => sum + items.length, 0);
  const sectionsWithIssues = Object.entries(feedback).filter(([, items]) => items.length > 0).length;

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: '1400px', margin: '0 auto', minHeight: '100vh' }}>
      {/* Header */}
      <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'stretch', md: 'center' }} spacing={2} sx={{ mb: 4 }}>
        <Box>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            ATS Resume Analysis
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Complete analysis of {currentFile?.name}
          </Typography>
        </Box>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <Button
            variant="outlined"
            onClick={() => navigate('/ai-tools/resume-builder')}
          >
            Back to Resume Builder
          </Button>
          <Button
            variant="outlined"
            onClick={handleNewAnalysis}
            startIcon={<CloudUploadIcon />}
          >
            New Analysis
          </Button>
          <Button
            variant="contained"
            color="success"
            onClick={handleResolveIssues}
            disabled={resolving}
            startIcon={resolving ? <CircularProgress size={20} /> : <CheckCircleIcon />}
          >
            {resolving ? 'Fixing...' : 'Edit & Fix Resume'}
          </Button>
        </Stack>
      </Stack>

      {/* Score Overview */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={3}>
          <StyledCard>
            <CardContent sx={{ textAlign: 'center', py: 4 }}>
              <ScoreCircle score={scores.percentage} />
              <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
                Overall ATS Score
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {scores.total.toFixed(1)}/{scores.max_possible} points
              </Typography>
            </CardContent>
          </StyledCard>
        </Grid>

        <Grid item xs={12} md={3}>
          <StyledCard>
            <CardContent sx={{ py: 4 }}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography
                  variant="h2"
                  fontWeight="bold"
                  sx={{
                    color: getRatingColor(overall_analysis?.rating),
                    fontSize: '3rem',
                    mb: 1
                  }}
                >
                  {overall_analysis?.rating || 'N/A'}
                </Typography>
                <Typography variant="h6" gutterBottom>
                  Grade Rating
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {overall_analysis?.message || 'No rating available'}
                </Typography>
              </Box>
            </CardContent>
          </StyledCard>
        </Grid>

        <Grid item xs={12} md={3}>
          <StyledCard>
            <CardContent sx={{ py: 4 }}>
              <Box sx={{ textAlign: 'center' }}>
                <ErrorIcon sx={{ fontSize: 48, color: 'error.main', mb: 2 }} />
                <Typography variant="h4" fontWeight="bold" color="error.main">
                  {totalIssues}
                </Typography>
                <Typography variant="h6" gutterBottom>
                  Issues Found
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Across {sectionsWithIssues} sections
                </Typography>
              </Box>
            </CardContent>
          </StyledCard>
        </Grid>

        <Grid item xs={12} md={3}>
          <StyledCard>
            <CardContent sx={{ py: 4 }}>
              <Box sx={{ textAlign: 'center' }}>
                <CheckCircleIcon
                  sx={{
                    fontSize: 48,
                    color: getATSReadinessColor(overall_analysis?.ats_readiness),
                    mb: 2
                  }}
                />
                <Typography
                  variant="h6"
                  fontWeight="bold"
                  sx={{ color: getATSReadinessColor(overall_analysis?.ats_readiness) }}
                >
                  {overall_analysis?.ats_readiness || 'Unknown'}
                </Typography>
                <Typography variant="h6" gutterBottom>
                  ATS Readiness
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Current compatibility level
                </Typography>
              </Box>
            </CardContent>
          </StyledCard>
        </Grid>
      </Grid>

      {/* Top Priorities Section */}
      {overall_analysis?.top_priorities && overall_analysis.top_priorities.length > 0 && (
        <Card sx={{ mb: 4, bgcolor: 'error.light', color: 'error.contrastText' }}>
          <CardContent>
            <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
              <Box sx={{
                p: 1,
                borderRadius: 2,
                bgcolor: 'error.main',
                color: 'white'
              }}>
                <WarningIcon />
              </Box>
              <Typography variant="h6" fontWeight="bold">
                🚨 Top Priorities for Improvement
              </Typography>
            </Stack>
            <Typography variant="body1" sx={{ mb: 2, opacity: 0.9 }}>
              Focus on these areas first to make the biggest impact on your ATS score:
            </Typography>
            <Stack spacing={1}>
              {overall_analysis.top_priorities.map((priority, index) => (
                <Alert
                  key={index}
                  severity="error"
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.1)',
                    color: 'inherit',
                    '& .MuiAlert-icon': { color: 'inherit' }
                  }}
                >
                  <Typography variant="body2" fontWeight="bold">
                    {priority}
                  </Typography>
                </Alert>
              ))}
            </Stack>
          </CardContent>
        </Card>
      )}

      {/* ATS Parse Rate Info */}
      <Card sx={{ mb: 4, bgcolor: theme.palette.mode === 'dark' ? 'grey.900' : 'grey.50' }}>
        <CardContent>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
            <Box sx={{
              p: 1,
              borderRadius: 2,
              bgcolor: 'primary.main',
              color: 'white'
            }}>
              <DescriptionIcon />
            </Box>
            <Typography variant="h6" fontWeight="bold">
              ATS Parse Rate - {Math.round(scores.percentage)}%
            </Typography>
            <Chip
              label={scores.percentage >= 80 ? 'Excellent' : scores.percentage >= 60 ? 'Good' : 'Needs Improvement'}
              color={scores.percentage >= 80 ? 'success' : scores.percentage >= 60 ? 'warning' : 'error'}
            />
          </Stack>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
            An Applicant Tracking System (ATS) is used by employers to quickly scan job applications.
            A high parse rate ensures your resume is readable by these systems.
          </Typography>
          <LinearProgress
            variant="determinate"
            value={scores.percentage}
            sx={{
              height: 10,
              borderRadius: 5,
              bgcolor: 'grey.200',
              '& .MuiLinearProgress-bar': {
                bgcolor: scores.percentage >= 80 ? 'success.main' : scores.percentage >= 60 ? 'warning.main' : 'error.main'
              }
            }}
          />
        </CardContent>
      </Card>

      {/* Section Analysis */}
      <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>
        Section-wise Analysis
      </Typography>

      <Grid container spacing={3}>
        {Object.entries(scores)
          .filter(([key]) => !['total', 'max_possible', 'percentage'].includes(key))
          .map(([section, score]) => {
            const sectionFeedback = feedback[section] || [];
            const maxScore = total_weights?.[section] || 10;
            const sectionPercentage = Math.round((score / maxScore) * 100);
            const hasIssues = sectionFeedback.length > 0;

            return (
              <Grid item xs={12} md={6} lg={4} key={section}>
                <StyledCard>
                  <CardContent>
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      sx={{ mb: 2 }}
                    >
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Box sx={{
                          p: 1,
                          borderRadius: 2,
                          bgcolor: hasIssues ? 'error.light' : 'success.light',
                          color: hasIssues ? 'error.contrastText' : 'success.contrastText'
                        }}>
                          <SectionIcon section={section} />
                        </Box>
                        <Box>
                          <Typography variant="h6" fontWeight="bold">
                            {getSectionLabel(section)}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {score.toFixed(1)}/{maxScore} points • Weight: {total_weights?.[section] || 'N/A'}%
                          </Typography>
                        </Box>
                      </Stack>

                      <Box sx={{ textAlign: 'right' }}>
                        <Typography variant="h5" fontWeight="bold"
                          color={sectionPercentage >= 80 ? 'success.main' : sectionPercentage >= 60 ? 'warning.main' : 'error.main'}>
                          {sectionPercentage}%
                        </Typography>
                        <IconButton
                          onClick={() => toggleSection(section)}
                          size="small"
                        >
                          {expandedSections[section] ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                        </IconButton>
                      </Box>
                    </Stack>

                    <LinearProgress
                      variant="determinate"
                      value={sectionPercentage}
                      sx={{
                        mb: 2,
                        height: 6,
                        borderRadius: 3,
                        '& .MuiLinearProgress-bar': {
                          bgcolor: sectionPercentage >= 80 ? 'success.main' : sectionPercentage >= 60 ? 'warning.main' : 'error.main'
                        }
                      }}
                    />

                    <Collapse in={expandedSections[section]}>
                      <Divider sx={{ mb: 2 }} />
                      {sectionFeedback.length > 0 ? (
                        <Stack spacing={1}>
                          <Typography variant="subtitle2" fontWeight="bold" color="text.secondary">
                            Issues & Recommendations ({sectionFeedback.length}):
                          </Typography>
                          {sectionFeedback.map((feedbackItem, index) => (
                            <FeedbackItem key={index} feedback={feedbackItem} index={index} />
                          ))}
                        </Stack>
                      ) : (
                        <Alert severity="success" icon={<CheckCircleIcon />}>
                          <Typography variant="body2">
                            ✅ This section meets all ATS requirements. Great job!
                          </Typography>
                        </Alert>
                      )}
                    </Collapse>
                  </CardContent>
                </StyledCard>
              </Grid>
            );
          })}
      </Grid>

      {/* Action Cards */}
      <Box sx={{ mt: 6 }}>
        <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>
          Recommended Actions
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card sx={{ height: '100%', bgcolor: 'primary.light', color: 'primary.contrastText' }}>
              <CardContent sx={{ textAlign: 'center', py: 4 }}>
                <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
                  Optimize Your Resume
                </Typography>
                <Typography variant="body2" sx={{ mb: 3 }}>
                  Use our resume builder to fix the identified issues and improve your ATS score.
                </Typography>
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={() => navigate('/ai-tools/resume-builder')}
                >
                  Go to Resume Builder
                </Button>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card sx={{ height: '100%', bgcolor: 'success.light', color: 'success.contrastText' }}>
              <CardContent sx={{ textAlign: 'center', py: 4 }}>
                <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
                  Download Improved Resume
                </Typography>
                <Typography variant="body2" sx={{ mb: 3 }}>
                  Get an ATS-optimized version of your resume with our premium templates.
                </Typography>
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={handleResolveIssues}
                  disabled={resolving}
                  startIcon={resolving ? <CircularProgress size={20} /> : null}
                >
                  {resolving ? 'Processing...' : 'Improve & Download'}
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Hidden file input for new analysis */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        accept=".pdf,.doc,.docx"
        style={{ display: 'none' }}
      />
    </Box>
  );
};

export default ResumeBuilderAtsChecker;