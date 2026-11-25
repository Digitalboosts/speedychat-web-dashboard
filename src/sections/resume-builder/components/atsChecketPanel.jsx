import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { toast } from 'sonner';
import {
  Box,
  Typography,
  LinearProgress,
  Chip,
  Tooltip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Button,
  Divider,
  Alert,
  CircularProgress,
  Card,
  CardContent,
  Grid,
  Paper,
  Badge,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import RefreshIcon from '@mui/icons-material/Refresh';
import AssessmentIcon from '@mui/icons-material/Assessment';
import { logger } from 'src/utils/logger';

const mockAnalysis = {
  score: 72,
  keywords: [
    { word: 'Leadership', found: true },
    { word: 'Teamwork', found: false },
    { word: 'Communication', found: true },
    { word: 'Problem Solving', found: false },
    { word: 'Project Management', found: true },
    { word: 'Time Management', found: false },
    { word: 'Adaptability', found: true },
    { word: 'Technical Skills', found: false },
  ],
  feedback: [
    'Add more job-specific keywords to improve your ATS score.',
    'Include measurable achievements in your work experience.',
    'Ensure your contact information is up to date.',
    'Use standard section headings (e.g., "Work Experience", "Education").',
  ],
};

const responseData ={
    "msg": {
        "scores": {
            "personalInformation": 8.0,
            "summary": 4,
            "education": 4.38,
            "experience": 3.43,
            "skills": 2.5,
            "projects": 2.1,
            "languages": 3,
            "awards": 2,
            "interests": 0,
            "total_score": 29.41,
            "total_possible": 39,
            "percentage": 75.41
        },
        "feedback": {
            "personalInformation": [],
            "summary": [
                "Summary should be at least 100 words."
            ],
            "education": [
                "Add location of institution (City, State, Country).",
                "Missing institution in education entry.",
                "Add location of institution (City, State, Country).",
                "Use standardized degree names (e.g., B.Sc., MBA). Found: Web Development Course"
            ],
            "skills": [
                "Avoid listing too many skills; focus on the most relevant.",
                "Use full, industry-standard names for technologies. Problematic: ReactNative"
            ],
            "projects": [
                "Project 'Winnow' is relevant to job keywords.",
                "Project 'ExpediChat WebApp' is relevant to job keywords."
            ],
            "interests": [
                "Interests section is missing."
            ]
        }
    }
}

export default function AtsCheckerPanel({ resumeData, setResumeData }) {
  const [analysis, setAnalysis] = useState(mockAnalysis);
  const [loading, setLoading] = useState(false);
  const [atsResponse, setAtsResponse] = useState(null);
  const [hasRunAnalysis, setHasRunAnalysis] = useState(false);

  const { token } = useSelector((store) => store.AuthReducer);

  logger.log("checking resumeData:", resumeData);
  logger.log("current atsResponse:", atsResponse);
  logger.log("atsResponse.msg:", atsResponse?.msg);

  // ATS Check API call
  const handleAtsCheck = async () => {
    if (!resumeData) {
      toast.error('No resume data available for analysis');
      return;
    }

    setLoading(true);
    const payload = { resume_json: resumeData };
    logger.log('ATS API Payload:', payload);
    try {
      const response = await axios.post(
        // 'http://20.163.239.30:9033/expedichat/v0/get/ats/score/',
        'https://cc443f312332.ngrok-free.app/expedichat/v0/get/ats/score/',
        payload,
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token?.access}`,
          },
        }
      );

      logger.log('ATS API Response:', response);
      logger.log('Response structure:', response.data);
      logger.log('Nested data:', response.data);
      setAtsResponse(response.data); // This should contain the msg object
      setHasRunAnalysis(true);

      // Update analysis with real data if available
      if (response?.data?.data?.msg && response?.data?.data?.msg?.scores) {
        logger.log('Processing real API data:', response.data.data.msg);
        // Parse the response and update analysis state with real API data
        setAnalysis({
          score: Math.round(response.data.data.msg.scores.percentage),
          keywords: [], // We'll generate this from feedback or use mock data
          feedback: Object.values(response.data.data.msg.feedback).flat().filter(item => item && item.trim()),
        });
      }

      toast.success('ATS analysis completed successfully');
    } catch (error) {
      logger.error('ATS API Error:', error);
      
      // Use mock responseData when API fails
      logger.log('Using mock responseData due to API error');
      setAtsResponse(responseData);
      setHasRunAnalysis(true);

      // Update analysis with mock data
      if (responseData.msg && responseData.msg.scores) {
        setAnalysis({
          score: Math.round(responseData.msg.scores.percentage),
          keywords: [], // We'll generate this from feedback or use mock data
          feedback: Object.values(responseData.msg.feedback).flat().filter(item => item && item.trim()),
        });
      }

      toast.error('API failed, showing mock data for demonstration');
    } finally {
      setLoading(false);
    }
  };
  // Simulate re-analysis
  const handleReanalyze = () => {
    setLoading(true);
    setTimeout(() => {
      setAnalysis(mockAnalysis); // Replace with real analysis logic
      setLoading(false);
    }, 1200);
  };

  return (
    <Box sx={{ width: '100%', maxWidth: 420, mx: 'auto' }}>
      <Typography variant="body2" color="text.secondary" mb={2}>
        <InfoOutlinedIcon fontSize="small" sx={{ mr: 0.5, verticalAlign: 'middle' }} />
        This tool analyzes your resume for ATS compatibility and highlights areas for improvement.
      </Typography>

      {!atsResponse ? (
        // Show only the Check ATS button when no analysis has been done
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <AssessmentIcon sx={{ fontSize: 64, color: 'primary.main', mb: 2 }} />
          <Typography variant="h6" gutterBottom>
            Ready to Check Your Resume?
          </Typography>
          <Typography variant="body2" color="text.secondary" mb={3}>
            Click the button below to analyze your resume for ATS compatibility
          </Typography>
          <Button
            variant="contained"
            color="success"
            size="large"
            startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <AssessmentIcon />}
            onClick={handleAtsCheck}
            disabled={loading}
            sx={{
              borderRadius: 3,
              fontWeight: 600,
              px: 4,
              py: 1.5,
              boxShadow: 'none',
              fontSize: '1.1rem'
            }}
          >
            {loading ? 'Checking ATS...' : 'Check ATS Score'}
          </Button>
        </Box>
      ) : (
        // Show comprehensive analysis UI when we have atsResponse
        <>
          {/* Overall Score Card */}
          <Card sx={{ mb: 3, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
            <CardContent sx={{ textAlign: 'center', py: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ color: 'rgba(255,255,255,0.9)' }}>
                Overall ATS Score
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 3 }}>
                <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                  <CircularProgress
                    variant="determinate"
                    value={analysis.score}
                    size={80}
                    thickness={4}
                    sx={{
                      color: analysis.score >= 80 ? '#4caf50' : analysis.score >= 60 ? '#ff9800' : '#f44336',
                      '& .MuiCircularProgress-circle': {
                        strokeLinecap: 'round',
                      },
                    }}
                  />
                  <Box sx={{
                    top: 0,
                    left: 0,
                    bottom: 0,
                    right: 0,
                    position: 'absolute',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Typography variant="h4" component="div" sx={{ fontWeight: 'bold' }}>
                      {analysis.score}%
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ textAlign: 'left' }}>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    {atsResponse.msg?.scores?.total_score || 0} / {atsResponse.msg?.scores?.total_possible || 39} points
                  </Typography>
                  <Typography variant="caption" sx={{ opacity: 0.8 }}>
                    {analysis.score >= 80
                      ? '🎉 Excellent! Your resume is highly ATS compatible.'
                      : analysis.score >= 60
                        ? '👍 Good, but there is room for improvement.'
                        : '⚠️ Low ATS compatibility. Please review suggestions.'}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>

          {/* Section Scores Grid */}
          {atsResponse.msg?.scores && (
            <>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
                📊 Section Breakdown
              </Typography>
              <Grid container spacing={2} sx={{ mb: 3 }}>
                {Object.entries(atsResponse.msg.scores)
                  .filter(([key]) => !['total_score', 'total_possible', 'percentage'].includes(key))
                  .map(([section, score]) => {
                    const maxScore = 10;
                    const percentage = (score / maxScore) * 100;
                    const sectionName = section.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
                    
                    return (
                      <Grid item xs={12} sm={6} key={section}>
                        <Paper sx={{ p: 2, height: '100%', borderLeft: `4px solid ${percentage >= 70 ? '#4caf50' : percentage >= 50 ? '#ff9800' : '#f44336'}` }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                              {sectionName}
                            </Typography>
                            <Badge 
                              badgeContent={`${score}/10`} 
                              color={percentage >= 70 ? 'success' : percentage >= 50 ? 'warning' : 'error'}
                              sx={{ '& .MuiBadge-badge': { fontSize: '0.7rem', minWidth: '36px' } }}
                            />
                          </Box>
                          <LinearProgress
                            variant="determinate"
                            value={percentage}
                            sx={{
                              height: 8,
                              borderRadius: 4,
                              bgcolor: '#f0f0f0',
                              '& .MuiLinearProgress-bar': {
                                background: percentage >= 70 ? '#4caf50' : percentage >= 50 ? '#ff9800' : '#f44336',
                                borderRadius: 4,
                              },
                            }}
                          />
                          <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
                            {percentage >= 70 ? 'Excellent' : percentage >= 50 ? 'Needs Work' : 'Critical'}
                          </Typography>
                        </Paper>
                      </Grid>
                    );
                  })}
              </Grid>
            </>
          )}

          {/* Detailed Feedback by Section */}
          {atsResponse.msg?.feedback && (
            <>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
                💡 Detailed Feedback & Suggestions
              </Typography>
              {Object.entries(atsResponse.msg.feedback)
                .filter(([section, feedback]) => feedback && feedback.length > 0)
                .map(([section, feedback]) => {
                  const sectionName = section.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
                  const sectionScore = atsResponse.msg.scores[section];
                  const scoreColor = sectionScore >= 7 ? '#4caf50' : sectionScore >= 5 ? '#ff9800' : '#f44336';
                  
                  return (
                    <Card key={section} sx={{ mb: 2, border: `1px solid ${scoreColor}20` }}>
                      <CardContent sx={{ pb: '16px !important' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          <Box sx={{ 
                            width: 12, 
                            height: 12, 
                            borderRadius: '50%', 
                            bgcolor: scoreColor, 
                            mr: 1.5 
                          }} />
                          <Typography variant="subtitle1" sx={{ fontWeight: 600, flex: 1 }}>
                            {sectionName}
                          </Typography>
                          <Chip 
                            label={`${sectionScore}/10`}
                            size="small"
                            sx={{ 
                              bgcolor: scoreColor,
                              color: 'white',
                              fontWeight: 600
                            }}
                          />
                        </Box>
                        <List dense sx={{ pl: 0 }}>
                          {feedback.map((item, idx) => (
                            <ListItem key={idx} sx={{ pl: 0, alignItems: 'flex-start' }}>
                              <ListItemIcon sx={{ minWidth: 24, mt: 0.5 }}>
                                <ErrorOutlineIcon 
                                  fontSize="small" 
                                  sx={{ color: scoreColor }}
                                />
                              </ListItemIcon>
                              <ListItemText
                                primary={
                                  <Typography variant="body2" color="text.primary">
                                    {item}
                                  </Typography>
                                }
                              />
                            </ListItem>
                          ))}
                        </List>
                      </CardContent>
                    </Card>
                  );
                })}
            </>
          )}

          {/* Summary Statistics */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 600 }}>
                📈 Quick Stats
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={4}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
                      {Object.values(atsResponse.msg?.feedback || {}).flat().length}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Total Issues
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={4}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: 'success.main' }}>
                      {Object.values(atsResponse.msg?.scores || {}).filter(score => 
                        typeof score === 'number' && score >= 7 && score <= 10
                      ).length}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Strong Sections
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={4}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: 'error.main' }}>
                      {Object.values(atsResponse.msg?.scores || {}).filter(score => 
                        typeof score === 'number' && score < 5
                      ).length}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Critical Areas
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          <Alert
            severity="info"
            icon={<InfoOutlinedIcon />}
            sx={{ mb: 3, bgcolor: '#e3f2fd', border: '1px solid #bbdefb' }}
          >
            <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>
              💡 Pro Tips for ATS Optimization:
            </Typography>
            <Typography variant="body2" component="div">
              • Use standard section headings (Experience, Education, Skills)<br/>
              • Include relevant keywords from job descriptions<br/>
              • Keep formatting simple and avoid images/tables<br/>
              • Use bullet points for easy scanning
            </Typography>
          </Alert>

          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 3 }}>
            <Button
              variant="outlined"
              color="primary"
              startIcon={<RefreshIcon />}
              onClick={() => {
                setAtsResponse(null);
                setHasRunAnalysis(false);
                setAnalysis(mockAnalysis);
              }}
              sx={{ borderRadius: 2, fontWeight: 600, px: 4 }}
            >
              Analyze Another Resume
            </Button>
          </Box>
        </>
      )}
    </Box>
  );
}