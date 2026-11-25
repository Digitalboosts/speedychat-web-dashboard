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

export default function FiveKeyAspectsContentGenerator({
  content,
  finalPptData,
  setFinalPptData,
  index,
  i,
  selectedTemplate,
  setSelectedSlide,
  slideCounter,
}) {
  // Memoize theme styles and background images for performance
  const themeStyle = useMemo(() => themeStyles[selectedTemplate] || {}, [selectedTemplate]);
  const backgroundImage = useMemo(() => images[selectedTemplate] || '', [selectedTemplate]);

  // Handle content edits
  const handleEdit = (i, index, field) => (e) => {
    const updatedText = e.target.innerText.trim();

    setFinalPptData((prev) => {
      const updatedJson = JSON.parse(JSON.stringify(prev));
      // logger.log('updatedJson', updatedJson);
      updatedJson.section[i].subsection[index][field] = updatedText;
      return updatedJson; // Return the modified state
    });
  };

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
        variant="h4"
        sx={{ fontWeight: 'bold', color: themeStyle?.textColor }}
        contentEditable
        suppressContentEditableWarning
        onBlur={handleEdit(i, index, 'title')}
      >
        {content.title}
      </Typography>

      <Box
        sx={{
          width: '100%',
          margin: 'auto',
          height: '5px',
          background: themeStyle?.backGroundColor,
          position: 'relative',
          bottom: '-198px',
        }}
      ></Box>

      <Box
        sx={{
          width: '100%',
          height: '370px',
          display: 'flex',
          alignItems: 'center',
          marginTop: '15px',
        }}
      >
        <Box sx={{ alignSelf: 'flex-start' }}>
          <Typography
            sx={{
              border: '1px solid grey',
              borderRadius: '10px',
              fontSize: '11px',
              lineHeight: '1.3',
              padding: '10px 5px',
              height: '150px',
              backgroundColor: themeStyle.backGroundColor,
              color:themeStyle.textColor
            }}
            contentEditable
            suppressContentEditableWarning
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

          <Typography
            variant="h6"
            sx={{
              fontWeight: 'bold',
              color: themeStyle?.textColor,
              padding: '5px 15px',
              borderRadius: '20px',
              display: 'inline-block',
              position: 'relative',
              zIndex: '1',
              margin: '10px 0',
              background: themeStyle?.backGroundColor,
            }}
          >
            1
          </Typography>
          <Typography
            sx={{
              border: '1px solid grey',
              borderRadius: '10px',
              fontSize: '11px',
              lineHeight: '1.3',
              height: '60px',
              width: '100px',
              margin: 'auto',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              fontWeight: '800',
              padding: '10px',
              backgroundColor: themeStyle.backGroundColor,
              color:themeStyle.textColor
            }}
            contentEditable
            suppressContentEditableWarning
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
        </Box>

        <Box sx={{ marginTop: '80px' }}>
          <Typography
            sx={{
              border: '1px solid grey',
              borderRadius: '10px',
              fontSize: '11px',
              lineHeight: '1.3',
              height: '60px',
              width: '100px',
              margin: 'auto',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              fontWeight: '800',
              padding: '10px',
              backgroundColor: themeStyle.backGroundColor,
              color: themeStyle.textColor
            }}
            contentEditable
            suppressContentEditableWarning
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
            variant="h6"
            sx={{
              fontWeight: 'bold',
              color: themeStyle?.textColor,
              padding: '5px 15px',
              borderRadius: '20px',
              display: 'inline-block',
              position: 'relative',
              zIndex: '1',
              margin: '10px 0',
              background: themeStyle?.backGroundColor,
            }}
          >
            2
          </Typography>

          <Typography
            sx={{
              border: '1px solid grey',
              borderRadius: '10px',
              fontSize: '11px',
              lineHeight: '1.3',
              padding: '10px 5px',
              height: '150px',
              backgroundColor: themeStyle.backGroundColor,
              color:themeStyle.textColor
            }}
            contentEditable
            suppressContentEditableWarning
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

        <Box sx={{ alignSelf: 'flex-start' }}>
          <Typography
            sx={{
              border: '1px solid grey',
              borderRadius: '10px',
              fontSize: '11px',
              lineHeight: '1.3',
              padding: '10px 5px',
              height: '150px',
              backgroundColor: themeStyle.backGroundColor,
              color:themeStyle.textColor
            }}
            contentEditable
            suppressContentEditableWarning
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

          <Typography
            variant="h6"
            sx={{
              fontWeight: 'bold',
              color: themeStyle?.textColor,
              padding: '5px 15px',
              borderRadius: '20px',
              display: 'inline-block',
              position: 'relative',
              zIndex: '1',
              margin: '10px 0',
              background: themeStyle?.backGroundColor,
            }}
          >
            3
          </Typography>
          <Typography
            sx={{
              border: '1px solid grey',
              borderRadius: '10px',
              fontSize: '11px',
              lineHeight: '1.3',
              height: '60px',
              width: '100px',
              margin: 'auto',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              fontWeight: '800',
              padding: '10px',
              backgroundColor: themeStyle.backGroundColor,
              color:themeStyle.textColor
            }}
            contentEditable
            suppressContentEditableWarning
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
        </Box>

        <Box sx={{ marginTop: '80px' }}>
          <Typography
            sx={{
              border: '1px solid grey',
              borderRadius: '10px',
              fontSize: '11px',
              lineHeight: '1.3',
              height: '60px',
              width: '100px',
              margin: 'auto',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              fontWeight: '800',
              padding: '10px',
              backgroundColor: themeStyle.backGroundColor,
              color:themeStyle.textColor
            }}
            contentEditable
            suppressContentEditableWarning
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
            variant="h6"
            sx={{
              fontWeight: 'bold',
              color: themeStyle?.textColor,
              padding: '5px 15px',
              borderRadius: '20px',
              display: 'inline-block',
              position: 'relative',
              zIndex: '1',
              margin: '10px 0',
              background: themeStyle?.backGroundColor,
            }}
          >
            4
          </Typography>

          <Typography
            sx={{
              border: '1px solid grey',
              borderRadius: '10px',
              fontSize: '11px',
              lineHeight: '1.3',
              padding: '10px 5px',
              height: '150px',
              backgroundColor: themeStyle.backGroundColor,
              color:themeStyle.textColor
            }}
            contentEditable
            suppressContentEditableWarning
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

        <Box sx={{ alignSelf: 'flex-start' }}>
          <Typography
            sx={{
              border: '1px solid grey',
              borderRadius: '10px',
              fontSize: '11px',
              lineHeight: '1.3',
              padding: '10px',
              height: '150px',
              backgroundColor: themeStyle.backGroundColor,
              color:themeStyle.textColor
            }}
            contentEditable
            suppressContentEditableWarning
            onBlur={(e) => {
              const updatedText = e.target.innerText.trim();
              setFinalPptData((prev) => {
                const updatedJson = JSON.parse(JSON.stringify(prev));
                updatedJson.section[i].subsection[index].sections[4].content = updatedText;
                return updatedJson;
              });
            }}
          >
            {content.sections[4].content}
          </Typography>

          <Typography
            variant="h6"
            sx={{
              fontWeight: 'bold',
              color: themeStyle?.textColor,
              padding: '5px 15px',
              borderRadius: '20px',
              display: 'inline-block',
              position: 'relative',
              zIndex: '1',
              margin: '10px 0',
              background: themeStyle?.backGroundColor,
            }}
          >
            5
          </Typography>
          <Typography
            sx={{
              border: '1px solid grey',
              borderRadius: '10px',
              fontSize: '11px',
              lineHeight: '1.3',
              height: '60px',
              width: '100px',
              margin: 'auto',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              fontWeight: '800',
              padding: '10px',
              backgroundColor: themeStyle.backGroundColor,
              color:themeStyle.textColor
            }}
            contentEditable
            suppressContentEditableWarning
            onBlur={(e) => {
              const updatedText = e.target.innerText.trim();
              setFinalPptData((prev) => {
                const updatedJson = JSON.parse(JSON.stringify(prev));
                updatedJson.section[i].subsection[index].sections[4].subtitle = updatedText;
                return updatedJson;
              });
            }}
          >
            {content.sections[4].subtitle}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
