import React, { useMemo } from 'react';
import { Box, Button, Divider, Grid, Paper, Typography } from '@mui/material';
import images from '../DownloadPPTX/them_images/imageMap'; // Import all images as a map

import {
  coastal_contrast,
  pastel_edge,
  aqua_layer,
  opal_blue,
  lavender_splash,
  beige_bloom,
  blue_symphony,
  green_cascade,
  midnight_mystique,
  blue_ripple,
  silver_wave,
  vital_spectrum,
  calm_canvas,
  neutral_pop,
  lime_hue,
  beige_bliss,
  soft_dawn,
  arctic_glow,
  thunderhead_hue,
  aqua_wave,
} from '../themeDesign';

const themeStyles = {
  'beige bloom': beige_bloom,
  'Coastal Contrast': coastal_contrast,
  'Aqua layer': aqua_layer,
  'opal blue': opal_blue,
  'lavender splash': lavender_splash,
  'Blue Symphony': blue_symphony,
  'green cascade': green_cascade,
  'Midnight Mystique': midnight_mystique,
  'Blue Ripple': blue_ripple,
  'Silver Wave': silver_wave,
  'Vital spectrum': vital_spectrum,
  'Calm Canvas': calm_canvas,
  'Neutral Pop': neutral_pop,
  'lime hue': lime_hue,
  'Beige Bliss': beige_bliss,
  'Soft Dawn': soft_dawn,
  'Arctic Glow': arctic_glow,
  'Thunderhead hue': thunderhead_hue,
  'Aqua Wave': aqua_wave,
};

const Gama7 = ({
  finalPptData,
  setFinalPptData,
  index, // subsection index
  i, // section index
  content,
  selectedTemplate,
  setSelectedSlide,
  slideCounter,
}) => {
  // Memoize theme styles and background images for performance
  const themeStyle = useMemo(() => themeStyles[selectedTemplate] || {}, [selectedTemplate]);
  const backgroundImage = useMemo(() => images[selectedTemplate] || '', [selectedTemplate]);
  // Function to handle editing dynamically
  const handleEdit = (field) => (e) => {
    const updatedText = e.target.innerText.trim();

    setFinalPptData((prev) => {
      const updatedJson = JSON.parse(JSON.stringify(prev));
      updatedJson.section[i].subsection[index][field] = updatedText;
      return updatedJson;
    });
  };

  const points = [
    {
      number: '1',
      title: 'ADD A MAIN POINT',
      description: 'Briefly elaborate on what you want to discuss.',
    },
    {
      number: '2',
      title: 'ADD A MAIN POINT',
      description: 'Briefly elaborate on what you want to discuss.',
    },
    {
      number: '3',
      title: 'ADD A MAIN POINT',
      description: 'Briefly elaborate on what you want to discuss.',
    },
  ];

  return (
    <Box
      sx={{
        width: '850px',
        height: '500px',
        borderRadius: '15px',
        backgroundColor: '#111',
        boxShadow: 3,
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '40px',
        margin: 'auto',
        marginTop: '30px',
      }}
    >
      {/* Title */}
      <Typography contentEditable suppressContentEditableWarning variant="h3" sx={{ fontWeight: 'bold', marginBottom: '70px' }}>
        Write your topic or idea
      </Typography>

      {/* Main Points */}
      <Grid container spacing={5} sx={{ maxWidth: '1000px' }} justifyContent="center">
        {points.map((point, index) => (
          <Grid item xs={12} sm={4} key={index}>
            <Box display="flex" flexDirection="column" alignItems="center">
              {/* Number Circle */}
              <Box
                sx={{
                  width: '70px',
                  height: '70px',
                  borderRadius: '50%',
                  backgroundColor: '#333',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  fontWeight: 'bold',
                  marginBottom: '10px',
                }}
              >
                {point.number}
              </Box>
              {/* Main Point Title */}
              <Typography contentEditable suppressContentEditableWarning sx={{ fontWeight: 'bold', fontSize: '16px' }}>{point.title}</Typography>
              {/* Description */}
              <Typography contentEditable suppressContentEditableWarning sx={{ fontSize: '14px', color: '#aaa', maxWidth: '250px' }}>
                {point.description}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Gama7;
