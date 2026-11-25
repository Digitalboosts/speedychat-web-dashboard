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

export default function three_content_without_imageprompt({
  finalPptData,
  setFinalPptData,
  index, // subsection index
  i, // section index
  content,
  selectedTemplate,
  setSelectedSlide,
  slideCounter,
}) {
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


  return (
    <Box
      sx={{
        width: '850px',
        height: '500px',
        borderRadius: '15px',
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        boxShadow: 3,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '40px',
        margin: 'auto',
        marginTop: '30px',
      }}
      onClick={() => setSelectedSlide(slideCounter)}
    >
      {/* Title */}
      <Typography
        contentEditable
        suppressContentEditableWarning
        variant="h3"
        sx={{ fontWeight: 'bold', marginBottom: '70px', color:themeStyle.textColor }}
      >
        {content.title}
      </Typography>

      {/* Main Points */}
      <Grid container spacing={5} sx={{ maxWidth: '1000px' }} justifyContent="center">
        {content.sections.map((point, index) => (
          <Grid item xs={12} sm={4} key={index}>
            <Box display="flex" flexDirection="column" alignItems="center">
              {/* Number Circle */}
              <Box
                sx={{
                  width: '70px',
                  height: '70px',
                  borderRadius: '50%',
                  backgroundColor: themeStyle.backGroundColor,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  fontWeight: 'bold',
                  marginBottom: '10px',
                  color:themeStyle.textColor
                }}
              >
                {index + 1}
              </Box>
              {/* Main Point Title */}
              <Typography
                contentEditable
                suppressContentEditableWarning
                sx={{ fontWeight: 'bold', fontSize: '16px', color:themeStyle.textColor }}
              >
                {point.subtitle}
              </Typography>
              {/* Description */}
              <Typography
                contentEditable
                suppressContentEditableWarning
                sx={{ fontSize: '12px', maxWidth: '250px', color:themeStyle.textColor }}
              >
                {point.content}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
