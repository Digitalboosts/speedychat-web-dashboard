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

export default function three_content_with_single_imageprompt({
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
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        color: '#fff',
        boxShadow: 3,
        display: 'flex',
        borderRadius: '15px',
        margin: 'auto',
        marginTop: '30px',
        overflow: 'hidden',
      }}
      onClick={() => setSelectedSlide(slideCounter)}
    >
      {/* Left Content */}
      <Box sx={{ width: '55%', padding: '20px 40px' }}>
        <Typography
          contentEditable
          suppressContentEditableWarning
          variant="h3"
          sx={{
            fontWeight: 'bold',
            // color: '#fbd82a',
            marginBottom: '20px',
            color: themeStyle.textColor,
          }}
        >
          {content.title}
        </Typography>

        {content.sections.map((item, index) => (
          <Grid
          container
          key={index}
          direction="column"
          spacing={1}
          sx={{ marginBottom: '15px' }}
        >
          {/* Icon (Number) */}
          <Grid item>
            <Box
              sx={{
                width: '40px',
                height: '40px',
                backgroundColor: themeStyle.backGroundColor,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: themeStyle.textColor,
              }}
            >
              {index + 1}
            </Box>
          </Grid>
        
          {/* Subtitle */}
          <Grid item>
            <Typography
              contentEditable
              suppressContentEditableWarning
              sx={{ fontWeight: 'bold', fontSize: '16px', color: themeStyle.textColor }}
            >
              {item.subtitle}
            </Typography>
          </Grid>
        
          {/* Content */}
          <Grid item>
            <Typography
              contentEditable
              suppressContentEditableWarning
              sx={{ fontSize: '12px', color: themeStyle.textColor }}
            >
              {item.content}
            </Typography>
          </Grid>
        </Grid>
        
        ))}
      </Box>

      {/* Right Image Section */}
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
    </Box>
  );
}
