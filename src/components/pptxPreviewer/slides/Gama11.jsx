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

const Gama11 = ({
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
    title: 'Your Role in Ending Poverty',
    sections: [
      {
        subtitle: 'Advocate for Policy Changes',
        content: 'Advocate for policy changes to benefit the poor by 2026.',
        imageurl:
          'https://expedblobstorage.blob.core.windows.net/images/1acd9171-2e33-4639-9b1d-081caf13f2cf?se=2139-04-29T21%3A48%3A38Z&sp=r&sv=2023-11-03&sr=b&sig=p1oIqKLQK0rxCg0Mj69sPzehiBPutLrAOC65PA5C6BY%3D',
      },
      {
        subtitle: 'Support Local Initiatives',
        content: "Participate in local events to support Katora.com's initiatives.",
        imageurl:
          'https://expedblobstorage.blob.core.windows.net/images/c0d85508-6552-4068-afd6-a72d6f0e2bd6?se=2139-04-29T21%3A48%3A41Z&sp=r&sv=2023-11-03&sr=b&sig=Fp%2Byh/YQL5jGF1VKD06vQEJ1s9LIpwJYYnofKW1CLn4%3D',
      },
      {
        subtitle: 'Engage on Social Media',
        content: 'Engage with Katora.com on social media for updates and stories.',
        imageurl:
          'https://expedblobstorage.blob.core.windows.net/images/beb0927e-dd54-40aa-a164-568466952763?se=2139-04-29T21%3A48%3A44Z&sp=r&sv=2023-11-03&sr=b&sig=qej9BOt2FPxfg61ueCyXLZAYPZIxZfWiDaI8wWi%2BbVM%3D',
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
        height: '500px',
        background: 'linear-gradient(120deg, #121212, #1E1E1E)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '40px',
        backgroundColor: '#fff',
        boxShadow: 3,
        borderRadius: '15px',
        margin: 'auto',
        marginTop: '30px',
      }}
    >
      {/* Title Section */}
      <Typography
        contentEditable
        suppressContentEditableWarning
        variant="h3"
        sx={{
          fontWeight: 'bold',
          mb: 4,
          color: '#fff',
          textAlign: 'center',
        }}
      >
        {contentData.title}
      </Typography>

      {/* Sections Grid */}
      <Grid container spacing={4} justifyContent="center">
        {contentData.sections.map((section, index) => (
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
                  sectionIndex={0}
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
                  fontSize: '18px',
                  color: '#fff',
                }}
              >
                {section.subtitle}
              </Typography>
              <Typography
                contentEditable
                suppressContentEditableWarning
                sx={{
                  fontSize: '14px',
                  color: '#ccc',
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
};

export default Gama11;
