//ALL COMPLETE
import React, { useEffect, useState, useMemo } from 'react';
import { Typography, Box, Card, CardContent } from '@mui/material';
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

const KeyAspectsPresentationGenerator = ({
  content,
  finalPptData,
  setFinalPptData,
  index,
  i,
  selectedTemplate,
  setSelectedSlide,
  slideCounter }) => {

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
        boxShadow: 3,
        padding: 3,
        margin: 'auto',
        textAlign: 'center',
        borderRadius: '15px',
        marginTop: '30px',
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        // border:'1px solid red'

      }}
      onClick={() => setSelectedSlide(slideCounter)}
    >
      <Typography
        contentEditable
        suppressContentEditableWarning
        onBlur={handleEdit('title')}
        variant="h4"
        sx={{ fontWeight: 'bold', marginBottom: 4, textAlign: 'center', color: themeStyle?.textColor }}
      >
        {content.title}
      </Typography>

      <Box sx={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
        {content.sections.map((section, sectionIndex) => (
          <Card
            key={sectionIndex}
            sx={{
              width: '33%',
              height: '320px',
              // padding: '1px',
              borderRadius: '30px',
              marginTop: '10px',
              border: '2px solid black',
              background: themeStyle.backGroundColor
            }}
          >
            <CardContent>
              <Typography
                contentEditable
                suppressContentEditableWarning
                variant="h6"
                fontWeight="bold"
                onBlur={(e) => {
                  const updatedText = e.target.innerText.trim();
                  setFinalPptData((prev) => {
                    const updatedJson = JSON.parse(JSON.stringify(prev));
                    updatedJson.section[i].subsection[index].sections[sectionIndex].subtitle =
                      updatedText;
                    return updatedJson;
                  });
                }}
                sx={{color: themeStyle?.textColor}}
              >
                {section.subtitle}
              </Typography>
              <Typography
                variant="body2"
                marginTop={2}
                lineHeight={1.3}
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
                sx={{color: themeStyle?.textColor}}

              >
                {section.content}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default KeyAspectsPresentationGenerator;
