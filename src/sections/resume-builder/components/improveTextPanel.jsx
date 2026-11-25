import React, { useState } from 'react';
import {
  Box,
  Typography,
  Switch,
  IconButton,
  Button,
  Modal,
  CircularProgress,
  Snackbar,
  Tooltip,
  useTheme,
} from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import LockOpenOutlinedIcon from '@mui/icons-material/LockOpenOutlined';
import { useSelector } from 'react-redux';
import AuthModal from 'src/components/authModal/authModal';
import { SubscriptionModal } from 'src/components/subscriptionModal/subscriptionModal';
import { logger } from 'src/utils/logger';
const API_KEY = import.meta.env.VITE_API_BASE_URL;

export default function ImproveTextPanel({ resumeData, setResumeData }) {
  const { token, isAuth, activeSubscription } = useSelector((store) => store.AuthReducer || {});
  const hasActiveSub = !!activeSubscription?.is_active;
  const [loading, setLoading] = useState(false);
  const [corrected, setCorrected] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [snack, setSnack] = useState({ open: false, message: '' });
  // Feature toggles
  const [spellcheckEnabled, setSpellcheckEnabled] = useState(true);
  const [wordingEnabled, setWordingEnabled] = useState(false);
  const [recommendationsEnabled, setRecommendationsEnabled] = useState(false);
  const [authModalVisible, setAuthModalVisible] = useState(false);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);

  const theme = useTheme();
  const isDarkMode = theme.palette.mode === 'dark';

  // API endpoints - adjust if your backend uses different paths
  const ENDPOINTS = {
    grammar: `${API_KEY}improve/grammar_spelling/mistakes/`,
    wording: `${API_KEY}improve/wording_readability/`,
    recommendations: `${API_KEY}improve/recommendations/`,
  };

  // Simple deep merge for corrected resume objects
  const deepMerge = (target, source) => {
    if (!source) return target;
    if (Array.isArray(source)) return source; // prefer source arrays
    const out = { ...(target || {}) };
    Object.keys(source).forEach((k) => {
      const sv = source[k];
      const tv = out[k];
      if (sv && typeof sv === 'object' && !Array.isArray(sv)) {
        out[k] = deepMerge(tv || {}, sv);
      } else {
        out[k] = sv;
      }
    });
    return out;
  };
  return (
    <>
      <Box sx={{ p: 0 }}>
        {/* Tailored Suggestions */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 3,
            pt: 3,
            pb: 2,
          }}
        >
          <Typography sx={{ fontWeight: 500, fontSize: 16 }}>Tailored Suggestions</Typography>
          {/* <Switch
          checked={tailoredSuggestions}
          onChange={onToggleTailored}
          color="success"
        /> */}
        </Box>
        {/* Option Cards */}
        <Box sx={{ px: 3, pb: 2 }}>
          {/* Spellcheck & Grammar */}
          <Box
            sx={{
              bgcolor: isDarkMode ? '#1c252e' : '#fafbfc',
              borderRadius: 2,
              mb: 2,
              p: 2,
              display: 'flex',
              alignItems: 'flex-start',
              gap: 2,
              border: '1px solid #f0f0f0',
            }}
          >
            <Box sx={{ flex: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                <Typography sx={{ fontWeight: 600, fontSize: 15 }}>Spellcheck & Grammar</Typography>
                <Tooltip
                  title={
                    <div style={{ maxWidth: 360 }}>
                      Scans every editable text field in your resume (summary, experience, projects,
                      education, awards, etc.) for spelling mistakes, punctuation errors and
                      grammatical issues. It proposes precise corrections while preserving your
                      original meaning and tone.
                    </div>
                  }
                  arrow
                >
                  <IconButton size="small" sx={{ p: 0, ml: 0.5, color: '#bdbdbd' }}>
                    <InfoOutlinedIcon sx={{ fontSize: 16 }} />
                  </IconButton>
                </Tooltip>
                {hasActiveSub ? (
                  <Tooltip title="Active subscription: unlocked" arrow>
                    <IconButton size="small" sx={{ ml: 1, p: 0 }}>
                      <LockOpenOutlinedIcon sx={{ fontSize: 18, color: '#16d89c' }} />
                    </IconButton>
                  </Tooltip>
                ) : (
                  <Tooltip title={isAuth ? 'Subscribe to unlock' : 'Login to subscribe'} arrow>
                    <IconButton
                      size="small"
                      sx={{ ml: 1, p: 0 }}
                      onClick={() => {
                        if (!isAuth) setAuthModalVisible(true);
                        else setIsSubscriptionModalOpen(true);
                      }}
                    >
                      <LockOutlinedIcon sx={{ fontSize: 18, color: '#7c3aed' }} />
                    </IconButton>
                  </Tooltip>
                )}
              </Box>
              <Typography sx={{ fontSize: 13, color: '#666' }}>
                Ensure your writing stays professional and error-free with instant spelling and
                grammar checks.
              </Typography>
            </Box>
            {/* <Box
            onClick={() => {
              if (!hasActiveSub) setSnack({ open: true, message: 'please take any subscription to unlock' });
            }}
            sx={{ ml: 1 }}
          >
            <Switch
              checked={hasActiveSub ? spellcheckEnabled : false}
              onChange={(e) => {
                if (!hasActiveSub) {
                  setSnack({ open: true, message: 'please take any subscription to unlock' });
                  return;
                }
                if (e.target.checked) {
                  setSpellcheckEnabled(true);
                  setWordingEnabled(false);
                  setRecommendationsEnabled(false);
                } else {
                  setSpellcheckEnabled(false);
                }
              }}
              sx={{ ml: 1 }}
              disabled={!hasActiveSub}
            />
          </Box> */}
          </Box>
          {/* Check Mistakes Button */}
          <Button
            variant="contained"
            fullWidth
            sx={{
              bgcolor: '#16d89c',
              color: '#fff',
              fontWeight: 600,
              fontSize: 16,
              borderRadius: 2,
              mt: 2,
              py: 1.2,
              boxShadow: 'none',
              '&:hover': { bgcolor: '#13b87a' },
            }}
            onClick={async () => {
              if (!isAuth || !token) {
                setSnack({ open: true, message: 'Please log in to use this feature.' });
                return;
              }
              if (!spellcheckEnabled && !wordingEnabled && !recommendationsEnabled) {
                setSnack({ open: true, message: 'Enable at least one check to proceed.' });
                return;
              }
              setLoading(true);
              try {
                let cumulative = { ...resumeData };
                logger.log('cumulative:', cumulative);
                const callApi = async (url) => {
                  const res = await fetch(url, {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/json',
                      Authorization: `Bearer ${token?.access}`,
                    },
                    body: JSON.stringify({ resume_json: cumulative }),
                  });
                  const data = await res.json();
                  logger.log('check response data:', data);
                  // API sometimes wraps the resume in `msg` — prefer that shape
                  const payload =
                    data?.msg ||
                    data?.corrected_resume ||
                    data?.resume_json ||
                    data?.data ||
                    data?.corrected ||
                    data ||
                    null;
                  logger.log('check response payload:', payload);
                  return payload;
                };

                if (spellcheckEnabled) {
                  const g = await callApi(ENDPOINTS.grammar);
                  if (g) cumulative = deepMerge(cumulative, g);
                }
                if (wordingEnabled) {
                  const w = await callApi(ENDPOINTS.wording);
                  if (w) cumulative = deepMerge(cumulative, w);
                }
                if (recommendationsEnabled) {
                  const r = await callApi(ENDPOINTS.recommendations);
                  if (r) cumulative = deepMerge(cumulative, r);
                }

                setCorrected(cumulative);
                setModalOpen(true);
              } catch (err) {
                logger.error('Check Mistakes error:', err);
                setSnack({ open: true, message: 'Failed to check mistakes. Try again.' });
              } finally {
                setLoading(false);
              }
            }}
          >
            {loading ? <CircularProgress size={18} sx={{ color: '#fff' }} /> : 'Check Grammar'}
          </Button>
          <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
            <Box
              sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                bgcolor: '#fff',
                p: 3,
                width: { xs: '90%', md: 700 },
                maxHeight: '80vh',
                overflow: 'auto',
                borderRadius: 2,
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 2,
                }}
              >
                <Typography sx={{ fontWeight: 700 }}>Corrected Resume JSON</Typography>
                <Box>
                  <Button
                    variant="outlined"
                    size="small"
                    sx={{ mr: 1 }}
                    onClick={() => setModalOpen(false)}
                  >
                    Close
                  </Button>
                  <Button
                    variant="contained"
                    size="small"
                    onClick={() => {
                      if (corrected) {
                        // Merge corrected JSON into resume data
                        setResumeData((prev) => ({ ...prev, ...corrected }));
                        setSnack({ open: true, message: 'Corrections applied to resume.' });
                        setModalOpen(false);
                      }
                    }}
                  >
                    Apply Corrections
                  </Button>
                </Box>
              </Box>
              {/* Show a readable summary of changed fields instead of raw JSON */}
              <Box sx={{ mb: 2 }}>
                <Typography sx={{ fontWeight: 600, mb: 1 }}>Detailed Changes:</Typography>
                {(() => {
                  if (!corrected || !resumeData)
                    return <Typography>No changes detected.</Typography>;
                  const changed = [];
                  for (const key of Object.keys(corrected)) {
                    if (typeof corrected[key] === 'object' && corrected[key] !== null) {
                      // Array diff
                      if (Array.isArray(corrected[key])) {
                        const beforeArr = resumeData[key] || [];
                        const afterArr = corrected[key];
                        afterArr.forEach((item, idx) => {
                          const beforeItem = beforeArr[idx];
                          if (typeof item === 'object' && item !== null) {
                            Object.keys(item).forEach((field) => {
                              if (
                                JSON.stringify(item[field]) !== JSON.stringify(beforeItem?.[field])
                              ) {
                                changed.push(
                                  <Box key={key + idx + field} sx={{ mb: 1, pl: 2 }}>
                                    <Typography sx={{ fontWeight: 500 }}>
                                      {key} [Item {idx + 1}] - {field}:
                                    </Typography>
                                    <Typography sx={{ fontSize: 13, color: '#b71c1c' }}>
                                      Before: {JSON.stringify(beforeItem?.[field], null, 2)}
                                    </Typography>
                                    <Typography sx={{ fontSize: 13, color: '#388e3c' }}>
                                      After: {JSON.stringify(item[field], null, 2)}
                                    </Typography>
                                  </Box>
                                );
                              }
                            });
                          } else {
                            if (JSON.stringify(item) !== JSON.stringify(beforeItem)) {
                              changed.push(
                                <Box key={key + idx} sx={{ mb: 1, pl: 2 }}>
                                  <Typography sx={{ fontWeight: 500 }}>
                                    {key} [Item {idx + 1}]:
                                  </Typography>
                                  <Typography sx={{ fontSize: 13, color: '#b71c1c' }}>
                                    Before: {JSON.stringify(beforeItem, null, 2)}
                                  </Typography>
                                  <Typography sx={{ fontSize: 13, color: '#388e3c' }}>
                                    After: {JSON.stringify(item, null, 2)}
                                  </Typography>
                                </Box>
                              );
                            }
                          }
                        });
                      } else {
                        // Object diff
                        const beforeObj = resumeData[key] || {};
                        const afterObj = corrected[key];
                        Object.keys(afterObj).forEach((field) => {
                          if (
                            JSON.stringify(beforeObj[field]) !== JSON.stringify(afterObj[field])
                          ) {
                            changed.push(
                              <Box key={key + field} sx={{ mb: 1, pl: 2 }}>
                                <Typography sx={{ fontWeight: 500 }}>
                                  {key} - {field}:
                                </Typography>
                                <Typography sx={{ fontSize: 13, color: '#b71c1c' }}>
                                  Before: {JSON.stringify(beforeObj[field], null, 2)}
                                </Typography>
                                <Typography sx={{ fontSize: 13, color: '#388e3c' }}>
                                  After: {JSON.stringify(afterObj[field], null, 2)}
                                </Typography>
                              </Box>
                            );
                          }
                        });
                      }
                    } else {
                      // Primitive diff
                      if (JSON.stringify(resumeData[key]) !== JSON.stringify(corrected[key])) {
                        changed.push(
                          <Box key={key} sx={{ mb: 1, pl: 2 }}>
                            <Typography sx={{ fontWeight: 500 }}>{key}:</Typography>
                            <Typography sx={{ fontSize: 13, color: '#b71c1c' }}>
                              Before: {JSON.stringify(resumeData[key], null, 2)}
                            </Typography>
                            <Typography sx={{ fontSize: 13, color: '#388e3c' }}>
                              After: {JSON.stringify(corrected[key], null, 2)}
                            </Typography>
                          </Box>
                        );
                      }
                    }
                  }
                  if (changed.length === 0) return <Typography>No changes detected.</Typography>;
                  return changed;
                })()}
              </Box>
            </Box>
          </Modal>
          <Snackbar
            open={snack.open}
            autoHideDuration={3500}
            onClose={() => setSnack({ open: false, message: '' })}
            message={snack.message}
          />
        </Box>
      </Box>
      <AuthModal
        heading="Login to continue"
        description="Log in or sign up to use Spellcheck, Wording and Recommendations features"
        isAuth={isAuth}
        visible={authModalVisible}
        onClose={() => setAuthModalVisible(false)}
        setAuthModalVisible={setAuthModalVisible}
      />
      <SubscriptionModal
        isSubscriptionModalOpen={isSubscriptionModalOpen}
        setIsSubscriptionModalOpen={setIsSubscriptionModalOpen}
      />
    </>
  );
}
