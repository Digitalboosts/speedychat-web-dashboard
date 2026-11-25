import { Box, Grid, Typography, Paper } from '@mui/material';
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
import { useMemo } from 'react';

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

export default function ComprehensivePresentationOutlineGenerator({
  content,
  parentScale,
  finalPptData,
  index,
  i,
  setFinalPptData,
  selectedTemplate,
  slideCounter,
  setSelectedSlide,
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

  return (
    <Box
      sx={{
        width: '850px',
        height: '462px',
        backgroundImage: `url(${backgroundImage})`,
        boxShadow: 3,
        padding: 3,
        margin: 'auto',
        textAlign: 'center',
        borderRadius: '15px',
        marginTop: '30px',
        backgroundSize: 'cover',
        // border:'1px solid red'
      }}
      onClick={() => setSelectedSlide(slideCounter)}
    >
      <Typography
        contentEditable
        suppressContentEditableWarning
        onBlur={handleEdit('title')}
        variant="h4"
        fontWeight={600}
        gutterBottom
        sx={{ color: themeStyle?.textColor }}
      >
        {content.title}
      </Typography>

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          marginTop: '25px',
        }}
      >
        <Box sx={{ width: '35%', textAlign: 'right', color: themeStyle?.textColor }}>
          {/* Left Top Section */}
          <Box mb={4}>
            <Typography
              contentEditable
              suppressContentEditableWarning
              variant="h6"
              fontWeight={600}
              onBlur={(e) => {
                const updatedText = e.target.innerText.trim();
                setFinalPptData((prev) => {
                  const updatedJson = JSON.parse(JSON.stringify(prev));
                  updatedJson.section[i].subsection[index].sections[0].subtitle = updatedText;
                  return updatedJson;
                });
              }}
            >
              {content.sections[0].subtitle}
            </Typography>
            <Typography
              contentEditable
              suppressContentEditableWarning
              variant="body1"
              sx={{ fontSize: '14px', lineHeight: '1.3' }}
              onBlur={(e) => {
                const updatedText = e.target.innerText.trim();
                setFinalPptData((prev) => {
                  const updatedJson = JSON.parse(JSON.stringify(prev));
                  updatedJson.section[i].subsection[index].sections[0].content = updatedText;
                  return updatedJson;
                });
              }}
            >
              {content.sections[0].content}
            </Typography>
          </Box>

          {/* Left Bottom Section */}
          <Box>
            <Typography
              contentEditable
              suppressContentEditableWarning
              variant="h6"
              fontWeight={600}
              onBlur={(e) => {
                const updatedText = e.target.innerText.trim();
                setFinalPptData((prev) => {
                  const updatedJson = JSON.parse(JSON.stringify(prev));
                  updatedJson.section[i].subsection[index].sections[2].subtitle = updatedText;
                  return updatedJson;
                });
              }}
            >
              {content.sections[2].subtitle}
            </Typography>
            <Typography
              contentEditable
              suppressContentEditableWarning
              variant="body1"
              sx={{ fontSize: '14px', lineHeight: '1.3' }}
              onBlur={(e) => {
                const updatedText = e.target.innerText.trim();
                setFinalPptData((prev) => {
                  const updatedJson = JSON.parse(JSON.stringify(prev));
                  updatedJson.section[i].subsection[index].sections[2].content = updatedText;
                  return updatedJson;
                });
              }}
            >
              {content.sections[2].content}
            </Typography>
          </Box>
        </Box>

        {/* Central Design */}

        <Box
          sx={{
            // border: '1px solid red',
            width: '25%',
            height: '200px',
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)', // 2 columns
            gridTemplateRows: 'repeat(2, auto)', // 2 rows
            gap: '5px', // Correct gap property
            placeItems: 'center', // Centers items
            alignSelf: 'center',
          }}
        >
          {[
            { borderRadius: '50% 50% 0% 50%', num: 1 },
            { borderRadius: '50% 50% 50% 0%', num: 2 },
            { borderRadius: '50% 0% 50% 50%', num: 3 },
            { borderRadius: '0% 50% 50% 50%', num: 4 },
          ].map((ele) => (
            <Box
              key={ele}
              sx={{
                border: `1px solid ${themeStyle.textColor}`,
                borderRadius: '50%',
                padding: '10px',
                backgroundColor: themeStyle.backGroundColor,
              }}
            >
              <Paper
                sx={{
                  width: '70px',
                  height: '70px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '50%',
                  fontSize: '1.5rem',
                  fontWeight: 'bold',
                  backgroundColor: themeStyle.backGroundColor,
                  color: themeStyle.textColor,
                }}
                contentEditable
                suppressContentEditableWarning
              >
                {ele.num}
              </Paper>
            </Box>
          ))}
        </Box>

        <Box sx={{ width: '35%', textAlign: 'left', color: themeStyle?.textColor }}>
          {/* Right Top Section */}
          <Box mb={4}>
            <Typography
              contentEditable
              suppressContentEditableWarning
              variant="h6"
              fontWeight={600}
              onBlur={(e) => {
                const updatedText = e.target.innerText.trim();
                setFinalPptData((prev) => {
                  const updatedJson = JSON.parse(JSON.stringify(prev));
                  updatedJson.section[i].subsection[index].sections[1].subtitle = updatedText;
                  return updatedJson;
                });
              }}
            >
              {content.sections[1].subtitle}
            </Typography>
            <Typography
              contentEditable
              suppressContentEditableWarning
              variant="body1"
              sx={{ fontSize: '14px', lineHeight: '1.3' }}
              onBlur={(e) => {
                const updatedText = e.target.innerText.trim();
                setFinalPptData((prev) => {
                  const updatedJson = JSON.parse(JSON.stringify(prev));
                  updatedJson.section[i].subsection[index].sections[1].content = updatedText;
                  return updatedJson;
                });
              }}
            >
              {content.sections[1].content}
            </Typography>
          </Box>

          {/* Right Bottom Section */}
          <Box>
            <Typography
              contentEditable
              suppressContentEditableWarning
              variant="h6"
              fontWeight={600}
              onBlur={(e) => {
                const updatedText = e.target.innerText.trim();
                setFinalPptData((prev) => {
                  const updatedJson = JSON.parse(JSON.stringify(prev));
                  updatedJson.section[i].subsection[index].sections[3].subtitle = updatedText;
                  return updatedJson;
                });
              }}
            >
              {content.sections[3].subtitle}
            </Typography>
            <Typography
              contentEditable
              suppressContentEditableWarning
              variant="body1"
              sx={{ fontSize: '14px', lineHeight: '1.3' }}
              onBlur={(e) => {
                const updatedText = e.target.innerText.trim();
                setFinalPptData((prev) => {
                  const updatedJson = JSON.parse(JSON.stringify(prev));
                  updatedJson.section[i].subsection[index].sections[3].content = updatedText;
                  return updatedJson;
                });
              }}
            >
              {content.sections[3].content}
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
