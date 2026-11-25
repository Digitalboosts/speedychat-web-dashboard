import React, { useState } from 'react';
import { Box, IconButton, Modal, Typography, useMediaQuery, useTheme } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useDispatch, useSelector } from 'react-redux';
import { Image } from 'src/components/image';
import { LoadingButton } from '@mui/lab';
import { getAllTemp } from 'src/redux/aiToolsReducer/action';

const PptTemplateModal = ({
  isTemplateModalOpen,
  setIsTemplateModalOpen,
  selectedTemplate,
  setSelectedTemplate,
}) => {
  const handleClose = () => setIsTemplateModalOpen(false);
  const dispatch = useDispatch();
  const [filter, setFilter] = useState('');
  const { pptTemp } = useSelector((store) => store.AiToolsReducer);
  const [loading, setLoading] = useState(false);

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

  const handleSelecTemplate = (id, template_name) => {
    setSelectedTemplate(template_name);
  };

  const handleFilterChange = (type) => {
    setFilter(type);
    setLoading(true); // Start loading when API call begins

    const pptPayload = {
      token: freeToken,
      key: 'ppt',
      tempType: '',
    };

    dispatch(getAllTemp(pptPayload)).finally(() => setLoading(false)); // Stop loading when API call completes
  };

  const formatTemplateName = (name) => {
    // Convert camelCase to separate words
    let formattedName = name.replace(/([a-z])([A-Z])/g, '$1 $2');

    // Replace underscores with spaces
    formattedName = formattedName.replace(/_/g, ' ');

    // Capitalize each word
    formattedName = formattedName
      .split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');

    return formattedName;
  };

  return (
    <>
      <Modal
        open={isTemplateModalOpen}
        onClose={handleClose}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          // border: '5px solid red',
        }}
      >
        <Box
          sx={{
            ...(!isSmallScreen && { position: 'absolute' }),
            top: '170px',
            right: '100px',
            height: '500px',
            width: '400px',
            backgroundColor: '#fff',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'auto',
            borderRadius: '15px',
            padding: '10px',
            margin: 'auto',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              width: '100%',
              padding: '0px 10px 10px 10px',
            }}
          >
            {/* Heading */}
            <Typography
              variant="body2"
              sx={{ fontSize: '16px', fontWeight: 'bold', alignSelf: 'center' }}
            >
              Choose a Template
            </Typography>

            {/* <Box display="flex" gap={1} mb={2}>
              {['all', 'dark', 'light'].map((type) => (
                <LoadingButton
                  key={type}
                  variant={filter === type ? 'contained' : 'outlined'}
                  onClick={() => handleFilterChange(type)}
                  loading={loading && filter === type}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </LoadingButton>
              ))}
            </Box> */}

            {/* Exit Button */}
            <IconButton
              onClick={handleClose}
              sx={{
                color: 'black',
              }}
            >
              <CloseIcon sx={{ height: '20px', width: '20px' }} />
            </IconButton>
          </Box>

          {/* Presentation Templates */}
          <Box
            display="grid"
            gridTemplateColumns="repeat(2, 1fr)"
            gap={1.5}
            height="500px"
            style={{
              overflowY: 'auto',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {pptTemp?.map(({ template_blob_url, template_name, _id }) => (
              <Image
                key={_id}
                title={formatTemplateName(template_name)}
                src={template_blob_url}
                sx={{
                  borderRadius: 1,
                  width: '170px',
                  height: '90px',
                  border: selectedTemplate === template_name ? '2px solid #69c7aa' : 'none',
                }}
                onClick={() => handleSelecTemplate(_id, template_name)}
              />
            ))}
          </Box>
        </Box>
      </Modal>
    </>
  );
};

export default PptTemplateModal;
