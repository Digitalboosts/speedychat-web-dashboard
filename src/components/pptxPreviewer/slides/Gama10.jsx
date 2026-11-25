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

const Gama10 = ({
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

  const contentData = {
    title: 'Key Takeaways and Next Steps',
    sections: [
      {
        subtitle: 'Refine Brand Positioning',
        content: 'Ensure alignment across all touchpoints.',
      },
      {
        subtitle: 'Launch Targeted Campaigns',
        content: 'Reach ideal customers.',
      },
      {
        subtitle: 'Cultivate Brand Advocacy',
        content: 'Build long-term relationships.',
      },
    ],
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
        height: '462px',
        display: 'flex',
        backgroundColor: '#fff',
        boxShadow: 3,
        overflow: 'hidden',

        borderRadius: '15px',
        margin: 'auto',
        marginTop: '30px',
      }}
    >
      {/* Left Side - Image Placeholder */}
      <Box
        sx={{
          width: '40%',
          boxShadow: 3,
        }}
      >
        <AiImagePreviewer
          imageUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXu5nSODZX35tTQ5Uh4Ln4aZ9EEYjC9DPv7Q&s"
          setFinalPptData={setFinalPptData}
          index={index}
          i={i}
          handleSave={handleSave}
          sectionIndex={0}
          height="100%"
          width="100%"
        />
      </Box>

      {/* Right Side - Content */}
      <Box
        sx={{
          width: '60%',
          display: 'flex',
          flexDirection: 'column',
          padding: '30px',
        }}
      >
        <Typography contentEditable variant="h4" sx={{ fontWeight: 'bold', mb: 2 }}>
          {contentData.title}
        </Typography>

        <Box
          contentEditable
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '25px 15px',
            marginTop: '20px',
          }}
        >
          {contentData.sections.slice(0, 2).map((section, index) => (
            <Box key={index} sx={{ display: 'flex', width: '200px' }}>
              <Box
                elevation={2}
                sx={{
                  padding: '17px',
                  borderRadius: '5px',
                  backgroundColor: '#8A8A8A',
                  height: '10px',
                  marginRight: '10px',
                }}
              ></Box>

              <Paper
                sx={{
                  padding: '0px 12px 12px 12px',
                  mb: 1,
                }}
              >
                <Typography contentEditable suppressContentEditableWarning sx={{ fontWeight: 'bold', fontSize: '20px' }}>
                  {section.subtitle}
                </Typography>
                <Typography contentEditable suppressContentEditableWarning sx={{ fontSize: '14px', color: '#555' }}>
                  {section.content}
                </Typography>
              </Paper>
            </Box>
          ))}

          <Box key={index} sx={{ display: 'flex', width: '300px' }}>
            <Box
              elevation={2}
              sx={{
                padding: '17px',
                borderRadius: '5px',
                backgroundColor: '#8A8A8A',
                height: '10px',
                marginRight: '10px',
              }}
            ></Box>

            <Paper
              sx={{
                padding: '0px 12px 12px 12px',
                mb: 1,
              }}
            >
              <Typography contentEditable suppressContentEditableWarning sx={{ fontWeight: 'bold', fontSize: '20px' }}>
                {contentData.sections[2].subtitle}
              </Typography>
              <Typography contentEditable suppressContentEditableWarning sx={{ fontSize: '14px', color: '#555' }}>
                {contentData.sections[2].content}
              </Typography>
            </Paper>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Gama10;
