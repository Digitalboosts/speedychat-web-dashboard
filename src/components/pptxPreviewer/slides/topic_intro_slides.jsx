//ALL COMPLETE
import React, { useEffect, useState, useMemo } from 'react';
import { Typography, Box } from '@mui/material';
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
  'beige bloom': beige_bloom,//done
  'Coastal Contrast': coastal_contrast,//done
  'Aqua layer': aqua_layer,//done
  'opal blue': opal_blue,//done
  'lavender splash': lavender_splash,//done
  'Blue Symphony': blue_symphony,//done
  'green cascade': green_cascade,//done
  'Midnight Mystique': midnight_mystique,//done
  'Blue Ripple': blue_ripple,//done
  'Silver Wave': silver_wave,//done
  'Vital spectrum': vital_spectrum,//done
  'Calm Canvas': calm_canvas,//done
  'Neutral Pop': neutral_pop,//done
  'lime hue': lime_hue,//done
  'Beige Bliss': beige_bliss,//done
  'Soft Dawn': soft_dawn,//done
  'Arctic Glow': arctic_glow,//done
  'Thunderhead hue': thunderhead_hue,//done
  'Aqua Wave': aqua_wave,//done
};

const TopicIntroSlides = ({
  finalPptData,
  setFinalPptData,
  selectedTemplate,
  setSelectedSlide,
}) => {
  // Memoize theme styles and background images for performance
  const themeStyle = useMemo(() => themeStyles[selectedTemplate] || {}, [selectedTemplate]);
  const backgroundImage = useMemo(() => images[selectedTemplate] || '', [selectedTemplate]);

  const handleTextChange = (field) => (event) => {
    setFinalPptData((prevData) => ({ ...prevData, [field]: event.target.innerText }));
  };

  // logger.log('topicIntro:', finalPptData);

  return (
    <Box
      sx={{
        width: '850px',
        height: '500px',
        backgroundColor: '#fff',
        boxShadow: 3,
        padding: '150px 50px',
        margin: 'auto',
        textAlign: 'left',
        borderRadius: '15px',
        marginTop: '30px',
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
      }}
      onClick={() => setSelectedSlide(0)}
    >
      <Typography
        contentEditable
        suppressContentEditableWarning
        variant="h3"
        sx={{ fontSize: '35px', fontWeight: 'bold', color: themeStyle?.textColor }}
        onBlur={handleTextChange('title_text')}
      >
        {finalPptData?.title_text}
      </Typography>
      {finalPptData?.subtitle_text != '' && (
        <Typography
          contentEditable
          suppressContentEditableWarning
          variant="body2"
          sx={{ fontSize: '16px', color: themeStyle?.textColor, width: '500px', marginTop: '10px' }}
          onBlur={handleTextChange('subtitle_text')}
        >
          {finalPptData?.subtitle_text}
        </Typography>
      )}

      <Typography
        variant="h6"
        sx={{
          fontWeight: 'bold',
          color: themeStyle?.textColor,
          position: 'relative',
          bottom: finalPptData?.subtitle_text != '' ? '-90px' : '-170px',
        }}
      >
        Presenter:{' '}
        <span
          contentEditable
          suppressContentEditableWarning
          onBlur={handleTextChange('presenter_name')}
        >
          {finalPptData?.presenter_name}
        </span>
      </Typography>
    </Box>
  );
};

export default TopicIntroSlides;
