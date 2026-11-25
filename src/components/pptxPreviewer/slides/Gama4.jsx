import React, { useMemo } from 'react';
import { Box, Divider, Grid, Paper, Typography } from '@mui/material';
import images from '../DownloadPPTX/them_images/imageMap'; // Import all images as a map
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'; // Original Games icon
import SportsEsportsIcon from '@mui/icons-material/SportsEsports'; // Gaming Content icon
import PeopleIcon from '@mui/icons-material/People'; // User Generated Content icon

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
import { toast } from 'sonner';
import AiImagePreviewer from 'src/components/aiImagePreviewer/AiImagePreviewer';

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

const Gama4 = ({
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
    // setFinalPptData((prev) => {
    //   const updatedJson = JSON.parse(JSON.stringify(prev));
    //   updatedJson.section[i].subsection[index].sections[sectionIndex].imageurl = inputValue;
    //   return updatedJson;
    // });
    setIsEditing(false);
    toast.success('Image URL updated successfully!');
  };
  return (
    <Box
      sx={{
        width: '850px',
        height: '500px',
        backgroundColor: '#0d0d0d',
        color: '#fff',
        borderRadius: '15px',
        overflow: 'hidden',
        margin: 'auto',
        marginTop: '30px',
        boxShadow: 3,
        display: 'flex',
      }}
    >
      {/* Left Section */}
      <Box sx={{ width: '55%', padding: '40px' }}>
        {/* Title */}
        <Typography contentEditable suppressContentEditableWarning variant="h4" sx={{ fontWeight: 'bold', color: '#ffd700' }}>
          Content Creation and Curation
        </Typography>

        {/* Timeline Content */}
        <Box sx={{ marginTop: '40px' }}>
          {/* Original Games */}
          <Grid container alignItems="center" spacing={2}>
            <Grid item>
              <Box
                sx={{
                  width: '30px',
                  height: '30px',
                  backgroundColor: '#ccc',
                  borderRadius: '50%',
                }}
              />
            </Grid>
            <Grid item>
              <Typography contentEditable suppressContentEditableWarning sx={{ fontWeight: 'bold' }}>
                Original Games
              </Typography>
              <Typography contentEditable suppressContentEditableWarning sx={{ fontSize: '14px', color: '#aaa' }}>
                Exclusive titles.
              </Typography>
            </Grid>
          </Grid>
          <Divider
            sx={{ backgroundColor: '#666', height: '30px', width: '2px', marginLeft: '16px' }}
          />

          {/* Gaming Content */}
          <Grid container alignItems="center" spacing={2} sx={{ marginTop: '10px' }}>
            <Grid item>
              <Box
                sx={{
                  width: '30px',
                  height: '30px',
                  backgroundColor: '#ccc',
                  borderRadius: '50%',
                }}
              />
            </Grid>
            <Grid item>
              <Typography contentEditable suppressContentEditableWarning sx={{ fontWeight: 'bold' }}>
                Gaming Content
              </Typography>
              <Typography contentEditable suppressContentEditableWarning sx={{ fontSize: '14px', color: '#aaa' }}>
                Live streams and esports.
              </Typography>
            </Grid>
          </Grid>
          <Divider
            sx={{ backgroundColor: '#666', height: '30px', width: '2px', marginLeft: '16px' }}
          />

          {/* User Generated Content */}
          <Grid container alignItems="center" spacing={2} sx={{ marginTop: '10px' }}>
            <Grid item>
              <Box
                sx={{
                  width: '30px',
                  height: '30px',
                  backgroundColor: '#ccc',
                  borderRadius: '50%',
                }}
              />
            </Grid>
            <Grid item>
              <Typography contentEditable suppressContentEditableWarning sx={{ fontWeight: 'bold' }}>
                User Generated Content
              </Typography>
              <Typography contentEditable suppressContentEditableWarning sx={{ fontSize: '14px', color: '#aaa' }}>
                Community creations.
              </Typography>
            </Grid>
          </Grid>
        </Box>

        {/* Footer Text */}
        <Typography contentEditable suppressContentEditableWarning sx={{ fontSize: '14px', color: '#ccc', marginTop: '40px' }}>
          Creating and curating content will drive excitement and attention.
        </Typography>
      </Box>

      {/* Right Section - Placeholder for Image */}
      <Box
        sx={{
          width: '45%',
          boxShadow: 3,
          
        }}
      >
        <AiImagePreviewer
          imageUrl="https://thumbs.dreamstime.com/b/glowing-human-brain-dark-purple-neon-vertical-background-artificial-intelligence-futuristic-style-ai-generative-glowing-human-294095516.jpg"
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

export default Gama4;
