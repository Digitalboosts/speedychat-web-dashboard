//ALL COMPLETE
import React, { useEffect, useState, useMemo } from 'react';
import { Box, Typography } from '@mui/material';
import images from '../DownloadPPTX/them_images/imageMap';
import {
  coastal_contrast, pastel_edge, aqua_layer, opal_blue, lavender_splash,
  beige_bloom, blue_symphony, green_cascade, midnight_mystique, blue_ripple,
  silver_wave, vital_spectrum, calm_canvas, neutral_pop, lime_hue, beige_bliss,
  soft_dawn, arctic_glow, thunderhead_hue, aqua_wave
} from "../themeDesign";
import { logger } from 'src/utils/logger';


const themeStyles = {
  'beige bloom': beige_bloom, 'Coastal Contrast': coastal_contrast, 'Aqua layer': aqua_layer,
  'opal blue': opal_blue, 'lavender splash': lavender_splash, 'Blue Symphony': blue_symphony,
  'green cascade': green_cascade, 'Midnight Mystique': midnight_mystique, 'Blue Ripple': blue_ripple,
  'Silver Wave': silver_wave, 'Vital spectrum': vital_spectrum, 'Calm Canvas': calm_canvas,
  'Neutral Pop': neutral_pop, 'lime hue': lime_hue, 'Beige Bliss': beige_bliss,
  'Soft Dawn': soft_dawn, 'Arctic Glow': arctic_glow, 'Thunderhead hue': thunderhead_hue,
  'Aqua Wave': aqua_wave
};

const AllSectionContent = ({ finalPptData, setFinalPptData, selectedTemplate, setSelectedSlide }) => {
  logger.log('Rendering AllSectionContent with data:', finalPptData);
  const themeStyle = useMemo(() => themeStyles[selectedTemplate] || {}, [selectedTemplate]);
  const backgroundImage = useMemo(() => images[selectedTemplate] || '', [selectedTemplate]);

  const handleContentChange = (index, event) => {
    const updatedText = event.target.innerText.trim();
    setFinalPptData((prev) => ({
      ...prev,
      all_content: prev.all_content.map((item, i) => (i === index ? updatedText : item)),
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
        borderRadius: '15px',
        marginTop: '30px',
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
      }}
      onClick={(e) => {
        // ignore clicks coming from contentEditable or interactive elements
        const target = e.target;
        if (!target) return;
        // if clicked inside an element that's editable or an input/button/a/select/textarea, do nothing
        if (
          target.isContentEditable ||
          target.closest('[contenteditable]') ||
          target.closest('input,button,a,select,textarea,label')
        ) {
          return;
        }
        setSelectedSlide(2);
      }}
    // onClick={() => setSelectedSlide(1)}
    >
      <Typography
        variant="h4"
        sx={{ fontSize: '30px', color: themeStyle?.textColor, fontWeight: 'bold', marginBottom: '20px' }}
      >
        Content
      </Typography>
      <ul>
        {finalPptData?.all_content?.map((sub, i) => (
          <li
            key={i}
            style={{
              padding: '5px',
              marginBottom: '2px',
              cursor: 'text',
              color: themeStyle?.textColor,
              fontSize: '14px'
            }}
          >
            {i + 1}. <span contentEditable suppressContentEditableWarning onBlur={(e) => handleContentChange(i, e)}
            >{sub}</span>
          </li>
        ))}
      </ul>
    </Box>
  );
};

export default AllSectionContent;
