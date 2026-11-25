//ALL COMPLETE
import React, { useEffect, useState, useMemo } from 'react';
import { Typography, Box } from '@mui/material';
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
// import logo from './../../../../public/favicon.png';
import { Image } from 'src/components/image';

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

const single_section_slides = ({
  content,
  i,
  setFinalPptJson,
  selectedTemplate,
  setSelectedSlide,
  slideCounter
}) => {
  // Memoize theme styles and background images for performance
  const themeStyle = useMemo(() => themeStyles[selectedTemplate] || {}, [selectedTemplate]);
  const backgroundImage = useMemo(() => images[selectedTemplate] || '', [selectedTemplate]);

  const handleContentChange = (event, i) => {
    const updatedText = event.target.innerText.trim();

    setFinalPptJson((prev) => ({
      ...prev,
      all_content: prev.all_content.map((item, index) => (index === i ? updatedText : item)),
    }));
  };

  return (
    <Box
      sx={{
        width: '850px',
        height: '462px',
        backgroundColor: '#fff',
        boxShadow: 3,
        padding: '100px 50px',
        margin: 'auto',
        textAlign: 'center',
        borderRadius: '15px',
        marginTop: '30px',
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
      }}
      onClick={() => setSelectedSlide(slideCounter)}
    >
      <Typography variant="h5" sx={{ color: themeStyle?.textColor }}>
        section {i + 1}
      </Typography>
      <Typography
        contentEditable
        suppressContentEditableWarning
        onBlur={(event) => handleContentChange(event, i)}
        variant="h4"
        sx={{ color: themeStyle?.textColor, fontWeight: 'bold', textAlign: 'center' }}
      >
        {content}
      </Typography>
      <Typography
        contentEditable
        suppressContentEditableWarning
        variant="caption"
        sx={{
          position: 'relative',
          bottom: '-240px',
          right: '-570px',
          color: themeStyle?.textColor,
          display: 'flex',
          alignItems: 'center',
          width: '200px',
        }}
      >
        <Box
          component="span"
          sx={{
            width: '35px',
            height: '35px',
            // backgroundColor: themeStyle?.textColor,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: '10px',
            color: themeStyle?.textColor,
          }}
        >
          <Image src={''} alt="chat" width={30} height={30} />
        </Box>
        Made with SpeedyChat
      </Typography>
    </Box>
  );
};

export default single_section_slides;
