import { Box, Typography } from "@mui/material";
import images from '../DownloadPPTX/them_images/imageMap'; // Import all images as a map
import {
  coastal_contrast, pastel_edge, aqua_layer, opal_blue, lavender_splash,
  beige_bloom, blue_symphony, green_cascade, midnight_mystique, blue_ripple,
  silver_wave, vital_spectrum, calm_canvas, neutral_pop, lime_hue, beige_bliss,
  soft_dawn, arctic_glow, thunderhead_hue, aqua_wave
} from "../themeDesign";
import { useMemo } from "react";

const themeStyles = {
  'beige bloom': beige_bloom, 'Coastal Contrast': coastal_contrast, 'Aqua layer': aqua_layer,
  'opal blue': opal_blue, 'lavender splash': lavender_splash, 'Blue Symphony': blue_symphony,
  'green cascade': green_cascade, 'Midnight Mystique': midnight_mystique, 'Blue Ripple': blue_ripple,
  'Silver Wave': silver_wave, 'Vital spectrum': vital_spectrum, 'Calm Canvas': calm_canvas,
  'Neutral Pop': neutral_pop, 'lime hue': lime_hue, 'Beige Bliss': beige_bliss,
  'Soft Dawn': soft_dawn, 'Arctic Glow': arctic_glow, 'Thunderhead hue': thunderhead_hue,
  'Aqua Wave': aqua_wave
};

export default function thankyou({
  content,
  parentScale,
  finalPptData,
  index,
  i,
  setFinalPptData,
  selectedTemplate,
  slideCounter,
  setSelectedSlide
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
        backgroundColor: '#fff',
        boxShadow: 3,
        padding: 3,
        margin: 'auto',
        textAlign: 'center',
        borderRadius: '15px',
        marginTop: '30px',
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        display: 'flex',        // Enables Flexbox
        justifyContent: 'center', // Centers horizontally
        alignItems: 'center',      // Centers vertically
      }}
      onClick={() => setSelectedSlide(slideCounter)}
    >
      <h1
        contentEditable
        suppressContentEditableWarning
        onBlur={handleEdit('msg')}
        style={{
          fontWeight: "bold",
          fontSize:'35px',
          color: themeStyle.textColor, // Dark text color similar to slide
          margin: 0,       // Removes default margin for better centering
        }}
        dangerouslySetInnerHTML={{ __html: content.msg }}
      />
    </Box>

  );
}