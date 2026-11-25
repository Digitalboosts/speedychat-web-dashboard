import React, { useMemo, useState } from 'react';
import { Card, CardContent, Typography, CardMedia, Grid, Box } from '@mui/material';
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
import { logger } from 'src/utils/logger';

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

const KeyAspectsPresentationGeneratorWithImage = ({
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
  
  // logger.log('check content:', content);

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

  // logger.log('contentKeyAspectsImage:', content);

  return (
    <Box
      sx={{
        width: '850px',
        height: '462px',
        boxShadow: 3,
        padding: 3,
        margin: 'auto',
        textAlign: 'center',
        borderRadius: '15px',
        marginTop: '30px',
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
      }}
      onClick={() => setSelectedSlide(slideCounter)}
    >
      <Typography
        contentEditable
        suppressContentEditableWarning
        onBlur={handleEdit('title')}
        variant="h4"
        gutterBottom
        style={{ fontWeight: 'bold', color: themeStyle.textColor }}
      >
        {content.title}
      </Typography>
      <Grid container spacing={2} justifyContent="center" style={{ marginTop: '5px' }}>
        {content.sections.map((section, sectionIndex) => (
          <Grid item key={index} style={{ width: '33%', borderRadius:'0px' }}>
            <Card
              style={{
                borderRadius: '0px',
                height: '360px',
                boxShadow: '2px 2px 10px rgba(0,0,0,0.1)',
              }}
            >
              <AiImagePreviewer
                imageUrl={section?.imageurl}
                setFinalPptData={setFinalPptData}
                index={index}
                i={i}
                handleSave={handleSave}
                sectionIndex={sectionIndex}
                height="140px"
              />
              <CardContent
                style={{ backgroundColor: themeStyle.backGroundColor, height: '220px', padding: '12px' }}
              >
                <Typography
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => {
                    const updatedText = e.target.innerText.trim();
                    setFinalPptData((prev) => {
                      const updatedJson = JSON.parse(JSON.stringify(prev));
                      updatedJson.section[i].subsection[index].sections[sectionIndex].subtitle =
                        updatedText;
                      return updatedJson;
                    });
                  }}
                  variant="h6"
                  style={{ fontWeight: 'bold', color: themeStyle.textColor }}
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
                      updatedJson.section[i].subsection[index].sections[sectionIndex].content =
                        updatedText;
                      return updatedJson;
                    });
                  }}
                  variant="body2"
                  fontSize="14px"
                  lineHeight={1.3}
                  sx={{ color: themeStyle.textColor }}
                >
                  {section.content}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default KeyAspectsPresentationGeneratorWithImage;
