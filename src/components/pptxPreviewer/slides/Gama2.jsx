import React, { useMemo } from 'react';
import { Box, Grid, Paper, Typography } from '@mui/material';
import images from '../DownloadPPTX/them_images/imageMap'; // Import all images as a map
import { AccessTime, Person, ChatBubble } from '@mui/icons-material';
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

const Gama2 = ({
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
        display: 'flex',
        width: '850px',
        height: '462px',
        backgroundColor: '#1a1a1a',
        color: '#fff',
        borderRadius: '15px',
        overflow: 'hidden',
        boxShadow: 3,
        margin: 'auto',
        marginTop: '30px',
      }}
    >
      {/* Text Section */}
      <Box
        sx={{
          width: '55%',
          padding: '40px 10px 40px 20px',
        }}
      >
        <Typography contentEditable suppressContentEditableWarning variant="h4" sx={{ fontWeight: 'bold', color: '#ffd700' }}>
          Key Takeaways & Next Steps
        </Typography>

        <Grid container spacing={2} sx={{ marginTop: '20px' }}>
          {[
            { title: 'Gaming Integration', text: 'Enhances user engagement.' },
            { title: 'Revenue Growth', text: 'Unlocks new streams.' },
            { title: 'Competitive Edge', text: 'Differentiates our service.' },
          ].map((item, index) => (
            <Grid key={index} item xs={6}>
              <Paper
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px',
                  backgroundColor: 'transparent',
                  boxShadow: 'none',
                  color: '#fff',
                }}
              >
                <Box
                  sx={{
                    width: '20px',
                    height: '20px',
                    backgroundColor: '#444',
                    borderRadius: '50%',
                  }}
                />

                <Box>
                  <Typography contentEditable suppressContentEditableWarning sx={{ fontWeight: 'bold' }}>
                    {item.title}
                  </Typography>
                  <Typography contentEditable suppressContentEditableWarning sx={{ fontSize: '14px', color: '#ccc' }}>
                    {item.text}
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>

        <Typography contentEditable suppressContentEditableWarning sx={{ fontSize: '14px', color: '#ccc', marginTop: '20px' }}>
          Let's move forward to capture the full potential of this exciting opportunity.
        </Typography>
      </Box>

      {/* Image Section */}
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

export default Gama2;
