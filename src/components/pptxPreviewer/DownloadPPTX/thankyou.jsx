import { logger } from 'src/utils/logger';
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

export const thankyou = (pptx, content, selectedTemplate) => {
  const themeStyle = themeStyles[selectedTemplate] || {};
  const background = images[selectedTemplate] || null;

  // logger.log('thankyou content: ', content);

  const slide = pptx.addSlide();
  if (background) {
    slide.background = { path: background };
  }

  slide.addText(content?.msg, {
    x: '20%', // Centers horizontally
    y: '40%', // Centers vertically
    fontSize: 35, // Larger font for emphasis
    bold: true,
    color: themeStyle.textColor || '000000',
    align: 'center', // Align text within its box
    w: 6, // Width for better alignment
    h: 1, // Height to avoid cutoff
    fontFace: 'Barlow', // Use the preferred font
  });
};
