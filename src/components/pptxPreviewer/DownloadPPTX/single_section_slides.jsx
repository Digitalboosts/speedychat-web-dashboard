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

import logo from './../../../../public/favicon.png';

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

export const Single_section_slides = (pptx, response, i, selectedTemplate) => {
  // Get theme style and background image
  const themeStyle = themeStyles[selectedTemplate] || {};
  const backgroundImage = images[selectedTemplate] || '';

  // Create a new slide
  const slide = pptx.addSlide();

  // Set background if available
  if (backgroundImage) {
    slide.background = { path: backgroundImage };
  }

  // Add section title
  slide.addText(`Section ${i + 1}`, {
    x: 1,
    y: 1,
    w: 8,
    h: 1,
    align: 'center',
    fontSize: 20,
    bold: true,
    color: themeStyle.textColor || '000000',
  });

  // Add section content
  slide.addText(response?.all_content?.[i] || 'No content available', {
    x: 1,
    y: 1.5,
    w: 8,
    h: 1, // Increased height to fit content
    align: 'center',
    fontSize: 26, // Adjusted for better readability
    bold: true, // Made non-bold for body text
    color: themeStyle.textColor || '000000',
    fontFace: 'Barlow', // Use the preferred font
  });

  // Add "Made with SpeedyChat" text at bottom right
  slide.addText('Made with SpeedyChat', {
    x: 1.6, // Adjusted to be near the bottom right
    y: 5.1, // Adjusted to be just above the bottom
    fontSize: 12,
    color: themeStyle.textColor || '000000',
    align: 'right',
    bold:true,
    fontFace: 'Barlow', // Use the preferred font
  });

  // Add SpeedyChat logo image at the same x, y
  slide.addImage({
    path: logo, // Ensure 'speedychat_logo' is mapped in imageMap
    x: 6.6, // Just left of the text
    y: 4.85,
    w: 0.55,
    h: 0.55,
  });
};
