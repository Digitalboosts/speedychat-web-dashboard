import React, { useMemo } from 'react';
import { Box, Typography } from '@mui/material';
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

const ConclusionContentSummaryGenerator = ({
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
  return (
    <Box
      sx={{
        width: '850px',
        height: '462px',
        backgroundImage: `url(${backgroundImage})`,
        boxShadow: 3,
        margin: 'auto',
        textAlign: 'center',
        borderRadius: '15px',
        marginTop: '30px',
        display: 'flex',
        backgroundSize: 'cover',
        // border:'1px solid red'

      }}
      onClick={() => setSelectedSlide(slideCounter)}
    >
      {/* Left Section */}
      <Box
        sx={{
          width: '65%',
          padding: 2,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 2,
          borderTopLeftRadius: '15px',
          borderBottomLeftRadius: '15px',
        }}
      >
        {content.sections.map((section, secIndex) => (
          <Box
            key={secIndex}
            sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}
          >
            <Box sx={{ width: '430px' }}>
              <Typography
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => {
                  const updatedText = e.target.innerText.trim();
                  setFinalPptData((prev) => {
                    const updatedJson = JSON.parse(JSON.stringify(prev));
                    updatedJson.section[i].subsection[index].sections[secIndex].subtitle =
                      updatedText;
                    return updatedJson;
                  });
                }}
                variant="h6"
                sx={{ fontWeight: 'bold', color:themeStyle.textColor, textAlign: 'right' }}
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
                variant="body2"
                sx={{
                  width: '430px',
                  color:themeStyle.textColor,
                  textAlign: 'right',
                  fontSize: '14px',
                  lineHeight: '1.3',
                }}
              >
                {section.content}
              </Typography>
            </Box>

            <Box
              sx={{
                width: '70px',
                height: '70px',
                borderRadius: '50%',
                backgroundColor: themeStyle.backGroundColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: themeStyle.textColor,
                fontWeight: 'bold',
                fontSize: 20,
              }}
            >
              {`0${secIndex + 1}`}
            </Box>
          </Box>
        ))}
      </Box>
      {/* Right Section */}
      <Box
        sx={{
          width: '35%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: themeStyle.backGroundColor,
          color: '#fff',
          borderTopRightRadius: '15px',
          borderBottomRightRadius: '15px',
        }}
      >
        <Typography
          onBlur={handleEdit('title')}
          variant="h4"
          sx={{ fontWeight: 'bold', color: themeStyle.textColor }}
        >
          Conclusion
        </Typography>
      </Box>
    </Box>
  );
};

export default ConclusionContentSummaryGenerator;
