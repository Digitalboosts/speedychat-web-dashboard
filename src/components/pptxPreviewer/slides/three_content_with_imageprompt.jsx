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
export default function three_content_with_imageprompt({
  finalPptData,
  setFinalPptData,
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

    // logger.log('2:', content);

  const handleSave = (sectionIndex, inputValue, setIsEditing) => {
    setFinalPptData((prev) => {
      const updatedJson = JSON.parse(JSON.stringify(prev));
      updatedJson.section[i].subsection[0].sections[sectionIndex].imageurl = inputValue;
      return updatedJson;
    });
    setIsEditing(false);
    toast.success('Image URL updated successfully!');
  };

  return (
    <Box
      sx={{
        width: '850px',
        height: '500px',
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        paddingTop: '40px',
        boxShadow: 3,
        borderRadius: '15px',
        margin: 'auto',
        marginTop: '30px',
      }}
      onClick={() => setSelectedSlide(slideCounter)}
    >
      <Typography
        contentEditable
        suppressContentEditableWarning
        variant="h3"
        sx={{
          fontWeight: 'bold',
          marginBottom: '20px',
          paddingLeft: '20px',
          color: themeStyle.textColor,
        }}
      >
        {content.title}
      </Typography>

      <Grid container spacing={0} sx={{overflow:'hidden'}}>
        {content.sections.map((packageItem, index) => (
          <Grid
            item
            xs={index === 2 ? 4.8 : 3.6} // First & Second: 30% each, Third: 40%
            key={index}
          >
            <Box
              sx={{
                boxShadow: 'none',
                height: '405px',
                background: themeStyle.backGroundColor,
              }}
            >
              <Box
                sx={{
                  height: '250px',
                }}
              >
                <AiImagePreviewer
                  imageUrl={packageItem?.imageurl}
                  setFinalPptData={setFinalPptData}
                  index={index}
                  i={i}
                  handleSave={handleSave}
                  sectionIndex={index}
                  height="100%"
                  width="100%"
                />
              </Box>
              <Box sx={{ padding: '15px', textAlign: 'left' }}>
                <Typography
                  contentEditable
                  suppressContentEditableWarning
                  sx={{
                    fontWeight: 'bold',
                    fontSize: '16px',
                    marginBottom: '5px',
                    color: themeStyle.textColor,
                  }}
                >
                  {packageItem.subtitle}
                </Typography>
                <Typography
                  contentEditable
                  suppressContentEditableWarning
                  sx={{ fontSize: '12px', color: themeStyle.textColor }}
                >
                  {packageItem.content}
                </Typography>
              </Box>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
