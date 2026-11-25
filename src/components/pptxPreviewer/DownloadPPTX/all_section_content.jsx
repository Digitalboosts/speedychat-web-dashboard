import images from './them_images/imageMap'; // Import all images as a map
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

// Map template names to theme styles
const themeStyles = {
  'beige bloom': beige_bloom, //done
  'Coastal Contrast': coastal_contrast, //done
  'Aqua layer': aqua_layer, //done
  'opal blue': opal_blue, //done
  'lavender splash': lavender_splash, //done
  'Blue Symphony': blue_symphony, //done
  'green cascade': green_cascade, //done
  'Midnight Mystique': midnight_mystique, //done
  'Blue Ripple': blue_ripple, //done
  'Silver Wave': silver_wave, //done
  'Vital spectrum': vital_spectrum, //done
  'Calm Canvas': calm_canvas, //done
  'Neutral Pop': neutral_pop, //done
  'lime hue': lime_hue, //done
  'Beige Bliss': beige_bliss, //done
  'Soft Dawn': soft_dawn, //done
  'Arctic Glow': arctic_glow, //done
  'Thunderhead hue': thunderhead_hue, //done
  'Aqua Wave': aqua_wave, //done
};

// Function to create a content slide
export const All_section_content = (pptx, response, selectedTemplate) => {
  // logger.log('Selected Template:', selectedTemplate);

  // Get theme style and background image
  const themeStyle = themeStyles[selectedTemplate] || {};
  const backgroundImage = images[selectedTemplate] || null;

  // logger.log('Theme Style:', themeStyle);

  // Create a new slide
  const slide = pptx.addSlide();

  // Set background if available
  if (backgroundImage) {
    slide.background = { path: backgroundImage };
  }

  // Add slide title
  slide.addText('Content', {
    x: 0.3,
    y: 0.5,
    w: 9,
    h: 1,
    fontSize: 26,
    bold: true,
    color: themeStyle?.textColor || '000000',
    fontFace: 'Barlow', // Use the preferred font
  });

  // Set text position for list
  let yPosition = 1.5;
  const lineSpacing = 0.4; // Space between lines

  // Add content as bullet points
  response?.all_content?.forEach((sub, i) => {
    slide.addText(`${i + 1}. ${sub}`, {
      x: 0.4,
      y: yPosition,
      w: 9,
      fontSize: 12,
      bold: false,
      color: themeStyle?.textColor || '000000',
      fontFace: 'Barlow', // Use the preferred font
    });
    yPosition += lineSpacing; // Move position for next line
  });
};
