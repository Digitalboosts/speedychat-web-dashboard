import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  CircularProgress,
  Collapse,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { EmptyContent } from 'src/components/empty-content';
import { DashboardContent } from 'src/layouts/dashboard';
import { getAllPaidToolFiles, postPPTDetails } from 'src/redux/aiToolsReducer/action';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { toast } from 'sonner';
import { useNavigate } from 'react-router';
import { RouterLink } from 'src/routes/components';
import { Iconify } from 'src/components/iconify';
import { logger } from 'src/utils/logger';
const API_KEY = import.meta.env.VITE_API_BASE_URL;

export function DraftManagerView() {
  const [drafts, setDrafts] = useState([]);
  const { allMessage, token } = useSelector((store) => store.AuthReducer);
  const [serverAvailable, setServerAvailable] = useState(true);
  const [loading, setLoading] = useState(false); // New state for loading
  const [loadingId, setLoadingId] = useState(null); // Track which button is loading
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [expandedDraftId, setExpandedDraftId] = useState(null); // State to track expanded dropdown

  // logger.log(drafts);

  // get all the draft files
  useEffect(() => {
    const savedDrafts = JSON.parse(localStorage.getItem('drafts')) || [];
    setDrafts(savedDrafts);
  }, []);

  // initially check wheather server is available or not
  useEffect(() => {
    const fetchServerStatus = async () => {
      try {
        const response = await axios.get(`${API_KEY}get/status/count/?doc_type=ppt_data`, {
          headers: {
            Authorization: `Bearer ${token.access}`,
            'Content-Type': 'application/json',
          },
        });
        setServerAvailable(response?.data?.permission);
      } catch (error) {
        // logger.error('Error fetching server status:', error);
        setServerAvailable(false);
      }
    };
    fetchServerStatus();
  }, [token.access]);

  // check wheather server is available or not
  const handleCheck = async (draftId) => {
    try {
      setLoadingId(draftId);
      const response = await axios.get(`${API_KEY}get/status/count/?doc_type=ppt_data`, {
        headers: {
          Authorization: `Bearer ${token.access}`,
          'Content-Type': 'application/json',
        },
      });
      const isAvailable = response?.data?.permission;
      setServerAvailable(isAvailable);

      if (!isAvailable) {
        toast.warning('Server is still busy. Please try again later.');
      }
    } catch (error) {
      setServerAvailable(false);
    } finally {
      setLoadingId(null);
    }
  };

  // check wheather server is busy or not
  const checkIsServerBusy = async () => {
    try {
      // Request processing for GET request
      const response = await axios.get(`${API_KEY}get/status/count/?doc_type=ppt_data`, {
        headers: {
          Authorization: `Bearer ${token.access}`, // Replace "Bearer" with your scheme if different
          'Content-Type': 'application/json',
        },
      });
      // logger.log('Status Result:', response); // Assuming response is JSON
      // logger.log('Status Result:', response.data.processing_count); // Assuming response is JSON
      return response?.data?.permission;
    } catch (error) {
      // logger.error('Error checking server status:', error);
      toast.error('Unable to check server status. Please try again later.');
      throw error; // Re-throw error to stop further execution
    }
  };

  // Delete draft file
  const handleDeleteDraft = (id) => {
    const updatedDrafts = drafts.filter((draft) => draft.id !== id);
    setDrafts(updatedDrafts);
    localStorage.setItem('drafts', JSON.stringify(updatedDrafts));
  };

  // Restart the processing
  const handleProcessDraft = async (draft) => {
    try {
      setLoadingId(draft.id);
      const serverPermission = await checkIsServerBusy();
      if (serverPermission === false) {
        toast.warning('Server is still busy. Please try again later.');
        setServerAvailable(false);
        return;
      }

      const formData = new FormData();
      formData.append('user_text', draft.user_text);
      formData.append('presentation_title', draft.presentation_title);
      formData.append('number_of_slide', draft.number_of_slide);
      formData.append('presenter_name', draft.presenter_name);
      formData.append('template_choice', draft.template_choice);
      formData.append('insert_image', draft.insert_image);

      if (draft.user_text === '' && draft.files) {
        formData.append('files', draft.files);
      }

      const payload = { formData };
      const res = await dispatch(postPPTDetails(payload, token));
      // logger.log('PPT Details Response:', res);

      if (!res?.data?.save_id) {
        toast.error('Failed to save PPT details. Please try again.');
        return;
      }

      const response = await dispatch(
        getAllPaidToolFiles({
          toolName: 'ppt_data',
          docs_id: res.data.save_id,
          token: token,
        })
      );
      if (response?.status === 200) {
        // Remove processed draft from state and localStorage
        const updatedDrafts = drafts.filter((d) => d.id !== draft.id);
        setDrafts(updatedDrafts); // Update state
        localStorage.setItem('drafts', JSON.stringify(updatedDrafts)); // Update localStorage
        toast.success('Draft processed and removed successfully!');
        navigate('/all-files/ppt-generator');
      }
    } catch (error) {
      // logger.error('Error processing draft:', error);
    } finally {
      setLoadingId(null); // Set loading for the specific button
      setLoading(false); // Stop loader
    }
  };
  const toggleDropdown = (id) => {
    setExpandedDraftId((prevId) => (prevId === id ? null : id));
  };

  return (
    <DashboardContent>
      <Stack direction="row" alignItems="center" gap={2} mb={2}>
        <Button
          component={RouterLink}
          href={'/ai-tools/ppt-generator'}
          // onClick={clearState}
          startIcon={<Iconify icon="eva:arrow-ios-back-fill" width={16} />}
        >
          Back
        </Button>
        <Typography variant="h4">Draft Manager - All Drafts</Typography>
      </Stack>

      {drafts?.length === 0 ? (
        <EmptyContent filled sx={{ py: 10 }} />
      ) : (
        <Box sx={{ my: 3 }}>
          {drafts.map((draft) => (
            <Box
              key={draft.id}
              sx={{
                border: '1px solid #ddd',
                borderRadius: 2,
                p: 2,
                mb: 2,
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                sx={{ mb: 2 }}
              >
                <Box
                  sx={{
                    width: '300px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <Typography variant="h6">{draft.title}</Typography>
                  <Typography variant="body2" color="textSecondary">
                    {draft.number_of_slide} slides
                  </Typography>
                </Box>
                <Stack direction="row" spacing={2}>
                  <Button
                    variant="contained"
                    color="primary"
                    // onClick={() => handleProcessDraft(draft)}
                    onClick={() => navigate(`/ai-tools/ppt-generator?draftId=${draft.id}`)}
                  >
                    {loadingId === draft.id ? (
                      <CircularProgress size={20} color="inherit" />
                    ) : (
                      'Review & Process'
                    )}
                  </Button>
                  <Button
                    variant="contained"
                    color="error"
                    onClick={() => handleDeleteDraft(draft.id)}
                  >
                    Delete
                  </Button>
                  <Button variant="outlined" onClick={() => toggleDropdown(draft.id)}>
                    {expandedDraftId === draft.id ? 'Hide' : 'Edit'}
                  </Button>
                </Stack>
              </Stack>

              {/* Expandable Form */}
              <Collapse in={expandedDraftId === draft.id}>
                <Box
                  sx={{
                    mt: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                  }}
                >
                  <TextField
                    label="Title"
                    value={draft.title}
                    onChange={(e) => handleEditDraft(draft.id, 'title', e.target.value)}
                    fullWidth
                  />
                  <TextField
                    label="Number of Slides"
                    type="number"
                    value={draft.number_of_slide}
                    onChange={(e) => handleEditDraft(draft.id, 'number_of_slide', e.target.value)}
                    fullWidth
                  />
                  <TextField
                    label="Description"
                    value={draft.user_text}
                    onChange={(e) => handleEditDraft(draft.id, 'user_text', e.target.value)}
                    fullWidth
                    multiline
                    rows={3}
                  />
                </Box>
              </Collapse>
            </Box>
          ))}
        </Box>
      )}
    </DashboardContent>
  );
}
