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

const Gama6 = ({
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

  return (
    <Box
      sx={{
        width: '850px',
        height: '500px',
        borderRadius: '15px',
        margin: 'auto',
        boxShadow: 3,
        marginTop: '30px',
        backgroundColor: '#111',
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '50px',
      }}
    >
      <Grid container spacing={5}>
        {/* Left Section */}
        <Grid item xs={5} sx={{display:'flex', justifyContent:'center', alignItems:'center'}} >
          <Typography contentEditable suppressContentEditableWarning variant="h3" sx={{ fontWeight: 'bold' }}>
            Write your <br /> topic or idea
          </Typography>
        </Grid>

        {/* Right Section */}
        <Grid item xs={7}>
          <Grid container spacing={5}>
            {[1, 2, 3, 4].map((_, index) => (
              <Grid item xs={6} key={index}>
                <Box>
                  <Box
                    sx={{
                      width: '50px',
                      height: '10px',
                      backgroundColor: '#444',
                      marginBottom: '25px',
                    }}
                  ></Box>
                  <Typography contentEditable suppressContentEditableWarning sx={{ fontWeight: 'bold', fontSize: '14px', marginBottom:'10px' }}>
                    ADD A MAIN POINT
                  </Typography>
                  <Typography contentEditable suppressContentEditableWarning sx={{ fontSize: '14px', color: '#aaa' }}>
                    Briefly elaborate on what you want to discuss.
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Gama6;
