import React, { useMemo } from 'react';
import { Box, Grid, Paper, Typography } from '@mui/material';
import images from '../DownloadPPTX/them_images/imageMap'; // Import all images as a map
import { AccessTime, Person, ChatBubble } from '@mui/icons-material';
import BalanceIcon from '@mui/icons-material/Balance'; // Bundling icon
import HeadsetMicIcon from '@mui/icons-material/HeadsetMic'; // Exclusivity icon
import GroupIcon from '@mui/icons-material/Group'; // Community icon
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
import { toast } from 'sonner';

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

const Gama3 = ({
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
        height: '462px',
        backgroundColor: '#0d0d0d',
        color: '#fff',
        borderRadius: '15px',
        padding: '40px',
        margin: 'auto',
        marginTop: '30px',
        boxShadow: 3,
      }}
    >
      {/* Title */}
      <Typography contentEditable suppressContentEditableWarning variant="h4" sx={{ fontWeight: 'bold', color: '#ffd700' }}>
        Competitive Advantage
      </Typography>

      <Grid container spacing={2} sx={{ marginTop: '20px' }}>
        {/* Row 1: Bundling */}
        <Grid item xs={12} sx={{ display: 'flex', gap: '20px' }}>
          <Paper
            sx={{
              backgroundColor: '#262626',
              padding: '20px',
              borderRadius: '20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              color: '#fff',
              width: '15%',
            }}
          >
             <Typography sx={{ fontSize: '30px', marginRight: '15px' }}>1</Typography>
          </Paper>
          <Box
            sx={{
              width: '85%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              borderBottom: '1px solid grey',
              height: '100%',
            }}
          >
            <Typography contentEditable suppressContentEditableWarning sx={{ fontWeight: 'bold' }}>Bundling</Typography>
            <Typography contentEditable suppressContentEditableWarning sx={{ fontSize: '14px', color: '#ccc' }}>Value proposition.</Typography>
          </Box>
        </Grid>

        {/* Row 2: Exclusivity */}
        <Grid item xs={12} sx={{ display: 'flex', gap: '20px' }}>
          <Paper
            sx={{
              backgroundColor: '#262626',
              padding: '20px',
              borderRadius: '20px',
              display: 'flex',
              alignItems: 'center',
              color: '#fff',
              width: '25%',
              justifyContent: 'center',
            }}
          >
            <Typography sx={{ fontSize: '30px', marginRight: '15px' }}>2</Typography>
          </Paper>
          <Box
            sx={{
              width: '75%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              borderBottom: '1px solid grey',
              height: '100%',
            }}
          >
            <Typography contentEditable suppressContentEditableWarning sx={{ fontWeight: 'bold' }}>Exclusivity</Typography>
            <Typography contentEditable suppressContentEditableWarning sx={{ fontSize: '14px', color: '#ccc' }}>
              Unique gaming experiences.
            </Typography>
          </Box>
        </Grid>

        {/* Row 3: Community */}
        <Grid item xs={12} sx={{ display: 'flex', gap: '20px' }}>
          <Paper
            sx={{
              backgroundColor: '#262626',
              padding: '20px',
              borderRadius: '20px',
              display: 'flex',
              alignItems: 'center',
              color: '#fff',
              width: '35%',
              justifyContent: 'center',
            }}
          >
             <Typography sx={{ fontSize: '30px', marginRight: '15px' }}>3</Typography>
          </Paper>
          <Box
            sx={{
              width: '65%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              borderBottom: '1px solid grey',
              height: '100%',
            }}
          >
            <Typography contentEditable suppressContentEditableWarning sx={{ fontWeight: 'bold' }}>Community</Typography>
            <Typography contentEditable suppressContentEditableWarning sx={{ fontSize: '14px', color: '#ccc' }}>Dedicated player base.</Typography>
          </Box>
        </Grid>
      </Grid>

      {/* Footer Text */}
      <Typography contentEditable suppressContentEditableWarning sx={{ fontSize: '14px', color: '#ccc', marginTop: '20px', textAlign: 'center' }}>
        Bundling, exclusive gaming, and community drive competitive advantage.
      </Typography>
    </Box>
  );
};

export default Gama3;
