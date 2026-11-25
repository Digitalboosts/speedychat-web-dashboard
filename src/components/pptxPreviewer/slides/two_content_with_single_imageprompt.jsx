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
export default function two_content_with_single_imageprompt({
  finalPptData,
  setFinalPptData,
  index, // subsection index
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
      updatedJson.section[i].subsection[0].imageurl = inputValue;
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
        display: 'flex',
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        boxShadow: 3,
        borderRadius: '15px',
        overflow: 'hidden',
        margin: 'auto',
        marginTop: '30px',
      }}
      onClick={() => setSelectedSlide(slideCounter)}
    >
      {/* Left Side - Image */}
      <Box
        sx={{
          width: '45%',
          boxShadow: 3,
        }}
      >
        <AiImagePreviewer
          imageUrl={content.imageurl}
          setFinalPptData={setFinalPptData}
          index={index}
          i={i}
          handleSave={handleSave}
          sectionIndex={0}
          height="100%"
          width="100%"
        />
      </Box>

      {/* Right Side - Text Content */}
      <Box sx={{ width: '50%', padding: '40px' }}>
        <Typography
          contentEditable
          suppressContentEditableWarning
          variant="h3"
          sx={{ fontWeight: 'bold', marginBottom: '20px', color:themeStyle.textColor }}
        >
          {content?.title}
        </Typography>

        <Grid container spacing={2}>
          {/* First Two Boxes with Equal Width & Height */}
          {content?.sections.slice(0, 2).map((strategy, index) => (
            <Grid item xs={12} sm={12} key={index} sx={{ display: 'flex' }}>
              <Paper
                sx={{
                  padding: '25px 15px',
                  backgroundColor: themeStyle.backGroundColor,
                  boxShadow: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  flexGrow: 1, // Ensures equal height
                }}
              >
                <Typography
                  contentEditable
                  suppressContentEditableWarning
                  sx={{ fontWeight: 'bold',fontSize: '16px', color:themeStyle.textColor }}
                >
                  {strategy.subtitle}
                </Typography>
                <Typography
                  contentEditable
                  suppressContentEditableWarning
                  sx={{ fontSize: '12px', color:themeStyle.textColor }}
                >
                  {strategy.content}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}
