import React, { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';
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

const ProsAndConsPresentationGenerator = ({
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
  // Memoize theme styles and background images for performance
  const themeStyle = useMemo(() => themeStyles[selectedTemplate] || {}, [selectedTemplate]);
  const backgroundImage = useMemo(() => images[selectedTemplate] || '', [selectedTemplate]);

  const maxLength = Math.max(content?.Pros?.length || 0, content?.Cons?.length || 0);
  const prosList = [
    ...(content?.Pros || []),
    ...Array(maxLength - (content?.Pros?.length || 0)).fill(''),
  ];
  const consList = [
    ...(content?.Cons || []),
    ...Array(maxLength - (content?.Cons?.length || 0)).fill(''),
  ];

  // Function to handle text edits dynamically
  const handleEdit = (type) => (e) => {
    const updatedText = e.target.innerText.trim();

    setFinalPptData((prev) => {
      const updatedJson = JSON.parse(JSON.stringify(prev)); // Deep copy to avoid mutation
      updatedJson.section[i].subsection[index][type] = updatedText;
      return updatedJson;
    });
  };

  const handleProsConsEdit = (type, itemIndex) => (e) => {
    const updatedText = e.target.innerText.trim();

    setFinalPptData((prev) => {
      const updatedJson = JSON.parse(JSON.stringify(prev)); // Deep clone
      updatedJson.section[i].subsection[index][type][itemIndex] = updatedText;
      return updatedJson;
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
        contentEditable
        suppressContentEditableWarning
        variant="h5"
        sx={{ color: themeStyle?.textColor }}
        fontWeight="bold"
        gutterBottom
        onBlur={handleEdit('title')}
      >
        {content.title}
      </Typography>
      <TableContainer component={Paper} sx={{ boxShadow: 'none', marginTop:'30px' }}>
        <Table sx={{ border: '1px solid #ccc' }}>
          <TableHead>
            <TableRow>
              <TableCell
                sx={{
                  backgroundColor: themeStyle.pros_color,
                  color: themeStyle.textColor,
                  fontWeight: 'bold',
                  textAlign: 'center',
                  width: '50%',
                  
                }}
                // contentEditable
              >
                Pros
              </TableCell>
              <TableCell
                sx={{
                  backgroundColor: themeStyle.pros_color,
                  color: themeStyle.textColor,
                  fontWeight: 'bold',
                  textAlign: 'center',
                  width: '50%',
                }}
                // contentEditable
              >
                Cons
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {prosList.map((pro, secIndex) => (
              <TableRow key={`row-${secIndex}`}>
                <TableCell
                  contentEditable
                  suppressContentEditableWarning
                  sx={{
                    backgroundColor: secIndex % 2 === 0 ? '#fff' : themeStyle.pros_color,
                    textAlign: 'left',
                    padding: '10px',
                    color: secIndex % 2 === 0 ? '#1e1e1e' : themeStyle.textColor,
                  }}
                  onBlur={handleProsConsEdit('Pros', secIndex)}
                >
                  {pro}
                </TableCell>
                <TableCell
                  contentEditable
                  suppressContentEditableWarning
                  sx={{
                    backgroundColor: secIndex % 2 === 0 ? '#fff' : themeStyle.pros_color,
                    textAlign: 'left',
                    padding: '10px',
                    color: secIndex % 2 === 0 ? '#1e1e1e' : themeStyle.textColor,
                  }}
                  onBlur={handleProsConsEdit('Cons', secIndex)}
                >
                  {consList[secIndex]}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default ProsAndConsPresentationGenerator;
