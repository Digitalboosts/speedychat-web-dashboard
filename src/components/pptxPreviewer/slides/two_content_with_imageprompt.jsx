import React, { useMemo } from 'react';
import { Box, Button, Divider, Grid, Paper, Typography } from '@mui/material';
import images from '../DownloadPPTX/them_images/imageMap'; // Import all images as a map
import { ShoppingCart, SportsEsports, People } from '@mui/icons-material';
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
export default function two_content_with_imageprompt({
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
        background: 'linear-gradient(120deg, #121212, #1E1E1E)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '40px',
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        boxShadow: 3,
        borderRadius: '15px',
        margin: 'auto',
        marginTop: '30px',
      }}
      onClick={() => setSelectedSlide(slideCounter)}
    >
      {/* Title Section */}
      <Typography
        contentEditable
        suppressContentEditableWarning
        variant="h3"
        sx={{
          fontWeight: 'bold',
          mb: 4,
          color: themeStyle.textColor,
          textAlign: 'center',
        }}
      >
        {content.title}
      </Typography>

      {/* Sections Grid */}
      <Grid container spacing={4} justifyContent="center">
        {content.sections.map((section, index) => (
          <Grid item xs={12} sm={4} key={index}>
            <Box
              sx={{
                padding: '20px',
                textAlign: 'center',
              }}
            >
              {/* Image */}
              <Box
                sx={{
                  width: '100%',
                  height: '180px',
                  objectFit: 'cover',
                  mb: 2,
                }}
              >
                <AiImagePreviewer
                  imageUrl={section.imageurl}
                  setFinalPptData={setFinalPptData}
                  index={index}
                  i={i}
                  handleSave={handleSave}
                  sectionIndex={index}
                  height="100%"
                  width="100%"
                />
              </Box>

              {/* Text */}
              <Typography
                contentEditable
                suppressContentEditableWarning
                sx={{
                  fontWeight: 'bold',
                  fontSize: '16px',
                  color: themeStyle.textColor,
                }}
              >
                {section.subtitle}
              </Typography>
              <Typography
                contentEditable
                suppressContentEditableWarning
                sx={{
                  fontSize: '12px',
                  color: themeStyle.textColor,
                  mt: 1,
                }}
              >
                {section.content}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
