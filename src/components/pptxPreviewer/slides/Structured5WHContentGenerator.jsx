import React, { useEffect, useMemo, useState } from 'react';
import { Box, Typography } from '@mui/material';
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

const Structured5WHContentGenerator = ({
  content,
  parentScale,
  finalPptData,
  index,
  i,
  setFinalPptData,
  selectedTemplate,
  slideCounter,
  setSelectedSlide,
}) => {
  // Memoize theme styles and background images for performance
  const themeStyle = useMemo(() => themeStyles[selectedTemplate] || {}, [selectedTemplate]);
  const backgroundImage = useMemo(() => images[selectedTemplate] || '', [selectedTemplate]);

  // Function to handle text edits dynamically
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
        backgroundImage: `url(${backgroundImage})`,
        backgroundColor: '#fff',
        boxShadow: 3,
        padding: '40px 30px',
        margin: 'auto',
        textAlign: 'center',
        borderRadius: '15px',
        marginTop: '30px',
        backgroundSize: 'cover',
      }}
      onClick={() => setSelectedSlide(slideCounter)}
    >
      {/* Central Circle */}
      <Box
        sx={{
          width: '180px',
          height: '180px',
          backgroundColor: themeStyle?.backGroundColor,
          borderRadius: '50%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
          padding:'20px'
        }}
      >
        <Typography
          contentEditable
          suppressContentEditableWarning
          sx={{ color: themeStyle?.textColor, fontWeight: 'bold' }}
          onBlur={handleEdit('title')}
        >
          {content.title}
        </Typography>
      </Box>

      {/* Text Sections */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '0px 180px',
          position: 'relative',
          top: '-200px',
        }}
      >
        {content.sections?.map((section, sectionIndex) => (
          <Box
            key={index}
            sx={{
              borderRadius: '50px 0 0 50px',
              padding: '5px 20px 7px 20px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              color: themeStyle?.backGroundColor,
              alignItems: sectionIndex % 2 !== 0 ? 'flex-start' : 'flex-end',
            }}
          >
            <Typography
              // contentEditable
              sx={{
                backgroundColor: themeStyle?.backGroundColor,
                color: themeStyle?.textColor,
                fontWeight: 'bold',
                fontSize: '14px',
                width: '50px',
                height: '50px',
                borderRadius: '50px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              {section.subtitle}
            </Typography>
            <Typography
              contentEditable
              suppressContentEditableWarning
              onBlur={(e) => {
                const updatedText = e.target.innerText.trim();
                setFinalPptData((prev) => {
                  const updatedJson = JSON.parse(JSON.stringify(prev));
                  updatedJson.section[i].subsection[index].sections[sectionIndex].content =
                    updatedText;
                  return updatedJson;
                });
              }}
              sx={{
                fontSize: '12px',
                color: themeStyle?.textColor,
                marginTop: '5px',
                textAlign: sectionIndex % 2 !== 0 ? 'left' : 'right',
                width: '260px',
                lineHeight: 1.3,
              }}
            >
              {section.content}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default Structured5WHContentGenerator;
