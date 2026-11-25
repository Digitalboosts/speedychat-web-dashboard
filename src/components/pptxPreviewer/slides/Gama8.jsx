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

const Gama8 = ({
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

  const items = [
    { title: 'Original Games', description: 'Exclusive titles.' },
    { title: 'Gaming Content', description: 'Live streams and esports.' },
    { title: 'User Generated Content', description: 'Community creations.' },
  ];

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
        backgroundColor: '#1a1a1a',
        color: '#fff',
        boxShadow: 3,
        display: 'flex',
        borderRadius: '15px',
        margin: 'auto',
        marginTop: '30px',
      }}
    >
      {/* Left Content */}
      <Box sx={{ width: '50%', padding: '40px' }}>
        <Typography
          contentEditable
          variant="h3"
          sx={{ fontWeight: 'bold', color: '#fbd82a', marginBottom: '30px' }}
        >
          Content Creation and Curation
        </Typography>

        {items.map((item, index) => (
          <Grid container key={index} spacing={2} alignItems="center" sx={{ marginBottom: '20px' }}>
            {/* Icon */}
            <Grid item>
              <Box
                sx={{
                  width: '40px',
                  height: '40px',
                  backgroundColor: '#333',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {index + 1}
              </Box>
            </Grid>

            {/* Text */}
            <Grid item>
              <Typography contentEditable suppressContentEditableWarning sx={{ fontWeight: 'bold', fontSize: '16px' }}>
                {item.title}
              </Typography>
              <Typography contentEditable suppressContentEditableWarning sx={{ fontSize: '14px', color: '#aaa' }}>
                {item.description}
              </Typography>
            </Grid>
          </Grid>
        ))}

        <Typography contentEditable suppressContentEditableWarning sx={{ fontSize: '14px', color: '#aaa', marginTop: '20px' }}>
          Creating and curating content will drive excitement and attention.
        </Typography>
      </Box>

      {/* Right Image Section */}
      <Box
        sx={{
          width: '45%',
          boxShadow: 3,
        }}
      >
        <AiImagePreviewer
          imageUrl="https://lumenor.ai/cdn-cgi/imagedelivery/F5KOmplEz0rStV2qDKhYag/7b6f346a-687b-4309-ee35-34cee0869f00/tn"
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

export default Gama8;
