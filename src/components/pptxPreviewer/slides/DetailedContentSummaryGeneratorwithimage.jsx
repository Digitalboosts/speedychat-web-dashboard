import React, { useMemo, useState } from 'react';
import { Box, Typography, Card, CardMedia, CardContent } from '@mui/material';
import AiImagePreviewer from 'src/components/aiImagePreviewer/AiImagePreviewer';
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

const DetailedContentSummaryGeneratorwithimage = ({
  content,
  parentScale,
  finalPptData,
  index,
  i,
  setFinalPptData,
  selectedTemplate,
  slideCounter,
  setSelectedSlide,
}) => {
  const [imageUrl, setImageUrl] = useState('');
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
      updatedJson.section[i].subsection[index].sections[sectionIndex].imageurl = inputValue;
      return updatedJson;
    });
    setIsEditing(false);
    toast.success('Image URL updated successfully!');
  };

  return (
    <Box
      sx={{
        width: '850px',
        height: '462px',
        backgroundImage: `url(${backgroundImage})`,
        boxShadow: 3,
        padding: '30px',
        margin: 'auto',
        borderRadius: '15px',
        marginTop: '30px',
        display: 'flex',
        gap: '20px',
        backgroundSize: 'cover',
      }}
      onClick={() => setSelectedSlide(slideCounter)}
    >
      {/* Title */}
      <Typography
        contentEditable
        suppressContentEditableWarning
        variant="h4"
        sx={{ fontWeight: 'bold', width: '35%', alignSelf: 'center', color: themeStyle.textColor }}
        onBlur={handleEdit('title')}
      >
        {content.title}
      </Typography>

      {/* Content Section */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
          width: '65%',
        }}
      >
        {/* Row 1 */}
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Card sx={{ width: 250, height: 180, boxShadow: 3, borderRadius: '0px' }}>
            <AiImagePreviewer
              imageUrl={content.sections[0].imageurl}
              setFinalPptData={setFinalPptData}
              index={index}
              i={i}
              handleSave={handleSave}
              sectionIndex={0}
              height="100%"
              width="100%"
            />
          </Card>
          <Box sx={{ marginLeft: 3, width: '400px' }}>
            <Typography
              contentEditable
              suppressContentEditableWarning
              variant="h6"
              fontWeight="bold"
              marginBottom="10px"
              onBlur={(e) => {
                const updatedText = e.target.innerText.trim();
                setFinalPptData((prev) => {
                  const updatedJson = JSON.parse(JSON.stringify(prev));
                  updatedJson.section[i].subsection[index].sections[0].subtitle = updatedText;
                  return updatedJson;
                });
              }}
              sx={{ color: themeStyle.textColor }}
            >
              {content.sections[0].subtitle}
            </Typography>
            <Typography
              contentEditable
              suppressContentEditableWarning
              lineHeight={1.3}
              sx={{ fontSize: '14px', color: themeStyle.textColor }}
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
        </Box>

        {/* Row 2 */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Box sx={{ width: '400px', marginRight: '20px' }}>
            <Typography
              contentEditable
              suppressContentEditableWarning
              variant="h6"
              fontWeight="bold"
              marginBottom="10px"
              onBlur={(e) => {
                const updatedText = e.target.innerText.trim();
                setFinalPptData((prev) => {
                  const updatedJson = JSON.parse(JSON.stringify(prev));
                  updatedJson.section[i].subsection[index].sections[1].subtitle = updatedText;
                  return updatedJson;
                });
              }}
              sx={{ color: themeStyle.textColor }}
            >
              {content.sections[1].subtitle}
            </Typography>
            <Typography
              contentEditable
              suppressContentEditableWarning
              lineHeight={1.3}
              sx={{ fontSize: '14px', color: themeStyle.textColor }}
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

          <Card sx={{ width: 250, height: 180, boxShadow: 3, borderRadius: '0px' }}>
            <AiImagePreviewer
              imageUrl={content.sections[1].imageurl}
              setFinalPptData={setFinalPptData}
              index={index}
              i={i}
              handleSave={handleSave}
              sectionIndex={1}
              height="100%"
              width="100%"
            />
          </Card>
        </Box>
      </Box>
    </Box>
  );
};

export default DetailedContentSummaryGeneratorwithimage;
