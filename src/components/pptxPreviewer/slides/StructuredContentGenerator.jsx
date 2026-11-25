//ALL COMPLETE
import React, { useEffect, useState, useMemo } from 'react';
import { Typography, Box } from '@mui/material';
import images from '../DownloadPPTX/them_images/imageMap'; // Import all images as a map
import {
  coastal_contrast, pastel_edge, aqua_layer, opal_blue, lavender_splash,
  beige_bloom, blue_symphony, green_cascade, midnight_mystique, blue_ripple,
  silver_wave, vital_spectrum, calm_canvas, neutral_pop, lime_hue, beige_bliss,
  soft_dawn, arctic_glow, thunderhead_hue, aqua_wave
} from "../themeDesign";


const themeStyles = {
  'beige bloom': beige_bloom, 'Coastal Contrast': coastal_contrast, 'Aqua layer': aqua_layer,
  'opal blue': opal_blue, 'lavender splash': lavender_splash, 'Blue Symphony': blue_symphony,
  'green cascade': green_cascade, 'Midnight Mystique': midnight_mystique, 'Blue Ripple': blue_ripple,
  'Silver Wave': silver_wave, 'Vital spectrum': vital_spectrum, 'Calm Canvas': calm_canvas,
  'Neutral Pop': neutral_pop, 'lime hue': lime_hue, 'Beige Bliss': beige_bliss,
  'Soft Dawn': soft_dawn, 'Arctic Glow': arctic_glow, 'Thunderhead hue': thunderhead_hue,
  'Aqua Wave': aqua_wave
};


const StructuredContentGenerator = ({
  finalPptData,
  setFinalPptData,
  index, // subsection index
  i, // section index
  content,
  selectedTemplate,
  setSelectedSlide,
  slideCounter
}) => {
  // Memoize theme styles and background images for performance
  const themeStyle = useMemo(() => themeStyles[selectedTemplate] || {}, [selectedTemplate]);
  const backgroundImage = useMemo(() => images[selectedTemplate] || '', [selectedTemplate]);

  const handleEdit = (i, index, field) => (e) => {
    const updatedText = e.target.innerText.trim();

    setFinalPptData((prev) => {
      // Clone the previous state to avoid direct mutation
      const updatedJson = JSON.parse(JSON.stringify(prev));
      // Update the specific field inside the nested structure
      updatedJson.section[i].subsection[index][field] = updatedText;

      return updatedJson; // Return the modified state
    });
  };
  return (
    <Box
      sx={{
        width: '850px',
        height: '462px',
        backgroundImage: `url(${backgroundImage})`,
        boxShadow: 3,
        margin: 'auto',
        textAlign: 'center',
        borderRadius: '15px',
        marginTop: '30px',
        padding: '100px 40px',
        backgroundSize: 'cover',

      }}
      onClick={() => setSelectedSlide(slideCounter)}
    >
      <Typography
        contentEditable
        suppressContentEditableWarning
        variant="h3"
        sx={{
          color: themeStyle?.textColor,
          fontWeight: "bold",
        }}
        onBlur={handleEdit(i, index, "heading")}
      >
        {content.heading}
      </Typography>
      <Typography
        contentEditable
        suppressContentEditableWarning
        variant="h5"
        sx={{
          color: themeStyle?.textColor,
          fontWeight: "bold",
          marginTop: "20px",
        }}
        onBlur={handleEdit(i, index, "subheading")}
      >
        {content.subheading}
      </Typography>
      <Typography
        contentEditable
        suppressContentEditableWarning
        variant="body1"
        sx={{
          color: themeStyle?.textColor,
          marginTop: "30px",
          maxWidth: "900px",
        }}
        onBlur={handleEdit(i, index, "paragraph")}

      >
        {content.paragraph}
      </Typography>
    </Box>
  );
};

export default StructuredContentGenerator;