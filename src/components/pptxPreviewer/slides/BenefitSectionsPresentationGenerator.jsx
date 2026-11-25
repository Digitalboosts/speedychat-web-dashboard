//ALL COMPLETE
import React, { useEffect, useState, useMemo } from 'react';
import { Typography, Box, Card, CardContent, Paper } from '@mui/material';
import images from '../DownloadPPTX/them_images/imageMap'; // Import all images as a map
import {
  coastal_contrast, pastel_edge, aqua_layer, opal_blue, lavender_splash,
  beige_bloom, blue_symphony, green_cascade, midnight_mystique, blue_ripple,
  silver_wave, vital_spectrum, calm_canvas, neutral_pop, lime_hue, beige_bliss,
  soft_dawn, arctic_glow, thunderhead_hue, aqua_wave
} from "../themeDesign";
import AiImagePreviewer from 'src/components/aiImagePreviewer/AiImagePreviewer';
import { logger } from 'src/utils/logger';

const themeStyles = {
  'beige bloom': beige_bloom, 'Coastal Contrast': coastal_contrast, 'Aqua layer': aqua_layer,
  'opal blue': opal_blue, 'lavender splash': lavender_splash, 'Blue Symphony': blue_symphony,
  'green cascade': green_cascade, 'Midnight Mystique': midnight_mystique, 'Blue Ripple': blue_ripple,
  'Silver Wave': silver_wave, 'Vital spectrum': vital_spectrum, 'Calm Canvas': calm_canvas,
  'Neutral Pop': neutral_pop, 'lime hue': lime_hue, 'Beige Bliss': beige_bliss,
  'Soft Dawn': soft_dawn, 'Arctic Glow': arctic_glow, 'Thunderhead hue': thunderhead_hue,
  'Aqua Wave': aqua_wave
};

const BenefitSectionsPresentationGenerator = ({
  finalPptData,
  setFinalPptData,
  index, // subsection index
  i, // section index
  content,
  selectedTemplate,
  setSelectedSlide,
  slideCounter
}) => {
  const [imageUrl, setImageUrl] = useState(content?.imageurl);
  const themeStyle = useMemo(() => themeStyles[selectedTemplate] || {}, [selectedTemplate]);
  const backgroundImage = useMemo(() => images[selectedTemplate] || '', [selectedTemplate]);


  logger.log('contentBenifits:', content);
  // Function to handle text edits dynamically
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
      updatedJson.section[i].subsection[index].imageurl = inputValue;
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
        margin: 'auto',
        borderRadius: '15px',
        marginTop: '30px',
        backgroundSize: 'cover',

      }}
      onClick={() => setSelectedSlide(slideCounter)}
    >
      <Box sx={{ display: 'flex' }}>
        <AiImagePreviewer
          imageUrl={content?.imageurl}
          setFinalPptData={setFinalPptData}
          index={index}
          i={i}
          handleSave={handleSave}
          height="462px"
          width="30%"
        />

        <Box
          sx={{
            width: '70%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            padding: '15px 20px',
          }}
        >
          <Typography
            contentEditable
            suppressContentEditableWarning
            variant="h4"
            onBlur={handleEdit('title')}
            sx={{ fontWeight: 'bold', mb: 1, color: themeStyle.textColor }}
          >
            {content.title}
          </Typography>

          {content.sections.map((section, sectionIndex) => {
            return (
              <Paper
                key={i}
                elevation={3}
                sx={{
                  width: '100%',
                  padding: 1,
                  mb: 1,
                  borderRadius: '15px',
                  background:themeStyle.backGroundColor
                }}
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
                  sx={{ fontWeight: 'bold', color:themeStyle.textColor, fontSize:'16px' }}
                >
                  {section.subtitle}
                </Typography>
                <Typography
                  sx={{ fontSize: '14px', lineHeight: '1.3', color: themeStyle.textColor }}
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
                >
                  {section.content}
                </Typography>
              </Paper>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
};

export default BenefitSectionsPresentationGenerator;
