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

const Gama5 = ({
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
        backgroundColor: '#ffffff',
        color: '#fff',
        borderRadius: '15px',
        margin: 'auto',
        marginTop: '30px',
        boxShadow: 3,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '25px 15px',
      }}
    >
      <Grid container spacing={5} sx={{ width: '100%' }}>
        {/* Left Section */}
        <Grid item xs={6} sx={{ width: '48%' }}>
          <Typography contentEditable suppressContentEditableWarning variant="h3" sx={{ fontWeight: 'bold', color: '#111' }}>
            Project vision <br /> and mission
          </Typography>
          <Typography contentEditable suppressContentEditableWarning sx={{ marginTop: '20px', color: '#444', fontSize: '16px' }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </Typography>
          <Box
            contentEditable
            suppressContentEditableWarning
            variant="contained"
            sx={{
              backgroundColor: '#A9D7D1',
              color: '#000',
              borderRadius: '25px',
              padding: '10px 20px',
              marginTop: '30px',
              textTransform: 'none',
              fontSize: '16px',
              width: '200px',
            }}
          >
            Exploring creativity
          </Box>
        </Grid>

        {/* Right Section */}
        <Grid item xs={6} x={{ width: '48%' }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Card 1 */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: '#A9D7D1',
                padding: '15px 20px',
                borderRadius: '20px',
                width: '100%',
              }}
            >
              <Typography sx={{ fontSize: '40px', color: '#111' }}>1</Typography>
              <Box
                sx={{ width: '2px', backgroundColor: '#000', height: '40px', margin: '0 15px' }}
              ></Box>
              <Typography contentEditable suppressContentEditableWarning sx={{ color: '#222', fontSize: '14px' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
              </Typography>
            </Box>

            {/* Card 2 */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: '#A9D7D1',
                padding: '15px 20px',
                borderRadius: '20px',
                width: '100%',
              }}
            >
              <Typography sx={{ fontSize: '40px', color: '#111' }}>2</Typography>
              <Box
                sx={{ width: '2px', backgroundColor: '#000', height: '40px', margin: '0 15px' }}
              ></Box>
              <Typography contentEditable suppressContentEditableWarning sx={{ color: '#222', fontSize: '14px' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
              </Typography>
            </Box>

            {/* Card 3 */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: '#A9D7D1',
                padding: '15px 20px',
                borderRadius: '20px',
                width: '100%',
              }}
            >
              <Typography sx={{ fontSize: '40px', color: '#111' }}>3</Typography>
              <Box
                sx={{ width: '2px', backgroundColor: '#000', height: '40px', margin: '0 15px' }}
              ></Box>
              <Typography contentEditable suppressContentEditableWarning sx={{ color: '#222', fontSize: '14px' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
              </Typography>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Gama5;
