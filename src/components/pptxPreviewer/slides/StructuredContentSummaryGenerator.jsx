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
import AiImagePreviewer from 'src/components/aiImagePreviewer/AiImagePreviewer';
import { toast } from 'sonner';
import { logger } from 'src/utils/logger';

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

const StructuredContentSummaryGenerator = ({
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

  // logger.log('contentNew:', content);


  const handleSave = (sectionIndex, inputValue, setIsEditing) => {
    setFinalPptData((prev) => {
      const updatedJson = JSON.parse(JSON.stringify(prev));
      updatedJson.section[i].subsection[index].sections[0].imageurl = inputValue;
      return updatedJson;
    });
    setIsEditing(false);
    toast.success('Image URL updated successfully!');
  };

  return (
    <Box
      sx={{
        width: '850px',
        height: '462px',
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        boxShadow: 3,
        margin: 'auto',
        borderRadius: '15px',
        marginTop: '30px',
        display: 'flex',
        padding: '40px',
        gap: '30px',
        boxSizing: 'border-box',
        justifyContent: 'space-between',
      }}
      onClick={() => setSelectedSlide(slideCounter)}
    >
      {/* LEFT SIDE - TEXT */}
      <Box sx={{ width: '52%', color: 'white', textAlign: 'left' }}>
        <Typography
          contentEditable
          suppressContentEditableWarning
          variant="h3"
          sx={{ fontWeight: 'bold', color: themeStyle.textColor }}
          onBlur={(e) => {
            const updatedText = e.target.innerText.trim();
            setFinalPptData((prev) => {
              const updatedJson = JSON.parse(JSON.stringify(prev));
              updatedJson.section[i].subsection[index].title= updatedText;
              return updatedJson;
            });
          }}
        >
          {content?.title}
        </Typography>
        <Typography
          contentEditable
          suppressContentEditableWarning
          variant="h6"
          sx={{ fontWeight: 'bold', mt: 2, color: themeStyle.textColor }}
          onBlur={(e) => {
            const updatedText = e.target.innerText.trim();
            setFinalPptData((prev) => {
              const updatedJson = JSON.parse(JSON.stringify(prev));
              updatedJson.section[i].subsection[index].sections[0].subtitle = updatedText;
              return updatedJson;
            });
          }}
        >
          {' '}
          {content?.sections[0]?.subtitle}
        </Typography>

        <Typography
          contentEditable
          suppressContentEditableWarning
          variant="body2"
          sx={{ marginTop: '15px', lineHeight: 1.5, color: themeStyle.textColor }}
          onBlur={(e) => {
            const updatedText = e.target.innerText.trim();
            setFinalPptData((prev) => {
              const updatedJson = JSON.parse(JSON.stringify(prev));
              updatedJson.section[i].subsection[index].sections[0].content = updatedText;
              return updatedJson;
            });
          }}
        >
          {content?.sections[0]?.content}
        </Typography>
      </Box>

      {/* RIGHT SIDE - IMAGE */}

      <Box
        sx={{
          width: '43%',
          height: '100%',
        }}
      >
        <AiImagePreviewer
          imageUrl={content.sections[0]?.imageurl}
          setFinalPptData={setFinalPptData}
          index={index}
          i={i}
          handleSave={handleSave}
          sectionIndex={0}
          height="100%"
          width="100%"
        />
      </Box>
    </Box>
  );
};

export default StructuredContentSummaryGenerator;
