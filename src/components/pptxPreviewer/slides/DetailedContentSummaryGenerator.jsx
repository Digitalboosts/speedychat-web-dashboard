import React, { useMemo } from 'react';
import { Box, Typography, Card, CardContent } from '@mui/material';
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

const DetailedContentSummaryGenerator = ({
  content,
  parentScale,
  finalPptData,
  index,
  i,
  setFinalPptData,
  setSelectedSlide,
  selectedTemplate,
  slideCounter,
}) => {
  // Memoize theme styles and background images for performance
  const themeStyle = useMemo(() => themeStyles[selectedTemplate] || {}, [selectedTemplate]);
  const backgroundImage = useMemo(() => images[selectedTemplate] || '', [selectedTemplate]);

  // Function to handle text edits dynamically
  const handleEdit = (field) => (e) => {
    const updatedText = e.target.innerText.trim();

    setFinalPptData((prev) => {
      const updatedJson = JSON.parse(JSON.stringify(prev));
      updatedJson.section[i].subsection[index][field] = updatedText;
      return updatedJson;
    });
  };
  return (
    <Box
      sx={{
        width: '850px',
        height: '462px',
        backgroundImage: `url(${backgroundImage})`,
        boxShadow: 3,
        padding: '50px',
        margin: 'auto',
        textAlign: 'center',
        borderRadius: '15px',
        marginTop: '30px',
        backgroundSize: 'cover',
      }}
      onClick={() => setSelectedSlide(slideCounter)}
    >
      <Typography
        contentEditable
        suppressContentEditableWarning
        variant="h4"
        sx={{ fontWeight: 'bold', mb: 4, textAlign: 'center', color: themeStyle.textColor }}
        onBlur={handleEdit('title')}
      >
        {content.title}
      </Typography>
      <Box
        sx={{
          display: 'flex',
          gap: 4,
          justifyContent: 'space-evenly',
        }}
      >
        {content.sections.map((section, secIndex) => (
          <Card
            key={secIndex}
            sx={{
              width: '45%',
              height: '310px',
              borderRadius: '20px',
              boxShadow: 3,
              background: themeStyle.backGroundColor,
            }}
          >
            <CardContent sx={{ textAlign: 'center', padding:'30px 35px' }}>
              <Typography
                contentEditable
                suppressContentEditableWarning
                variant="h5"
                sx={{ fontWeight: 'bold', mb: 2, color: themeStyle.textColor }}
                onBlur={(e) => {
                  const updatedText = e.target.innerText.trim();
                  setFinalPptData((prev) => {
                    const updatedJson = JSON.parse(JSON.stringify(prev));
                    updatedJson.section[i].subsection[index].sections[secIndex].subtitle =
                      updatedText;
                    return updatedJson;
                  });
                }}
              >
                {section.subtitle}
              </Typography>
              <Typography
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => {
                  const updatedText = e.target.innerText.trim();
                  setFinalPptData((prev) => {
                    const updatedJson = JSON.parse(JSON.stringify(prev));
                    updatedJson.section[i].subsection[index].sections[secIndex].content =
                      updatedText;
                    return updatedJson;
                  });
                }}
                sx={{ lineHeight: 1.3, fontSize: '14px', color: themeStyle.textColor }}
              >
                {section.content}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default DetailedContentSummaryGenerator;
