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

// Function to create an intro slide
export const introSlide = (pptx, response, selectedTemplate) => {
  // Get theme style and background image
  const themeStyle = themeStyles[selectedTemplate] || {};
  const backgroundImage = images[selectedTemplate] || '';

  // logger.log('themeStyle: ', themeStyle);

  // Create a new slide
  const slide = pptx.addSlide();

  // Set background if available
  if (backgroundImage) {
    slide.background = { path: backgroundImage };
  }

  // Add title text
  slide.addText(response?.title_text || 'Untitled', {
    x: 0.5,
    y: 1.3,
    w: 9,
    h: 1,
    fontSize: 30,
    bold: true,
    color: themeStyle.textColor || '000000',
    fontFace: 'Barlow', // Use the preferred font
  });

  // Add Sub title text
  {
    response?.subtitle_text != '' &&
      slide.addText(response?.subtitle_text || 'Untitled', {
        x: 0.5,
        y: 2.1,
        w: 5.5,
        h: 1,
        fontSize: 12,
        color: themeStyle.textColor || '000000',
        lineSpacingMultiple: 1.2,
        fontFace: 'Barlow', // Use the preferred font
      });
  }

  // Add presenter name
  slide.addText(`Presenter: ${response?.presenter_name || 'Unknown'}`, {
    x: 0.5,
    y: 4.8,
    fontSize: 18,
    bold: true,
    color: themeStyle.textColor || '000000',
    fontFace: 'Barlow', // Use the preferred font
  });
};
