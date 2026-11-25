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

// Function to generate structured content slide
export const StructuredContentGenerator = (pptx, content, selectedTemplate) => {
  const themeStyle = themeStyles[selectedTemplate] || {};
  const background = images[selectedTemplate] || null;

  const slide = pptx.addSlide();

  // Set background
  if (background) {
    slide.background = { path: background };
  }

  // Define reusable text addition function
  const addText = (text, options) => {
    if (text) {
      slide.addText(text, options);
    }
  };

  // Add heading
  addText(content.heading, {
    x: 0.5,
    y: 0.7,
    w: 9,
    h: 1,
    fontSize: 26,
    bold: true,
    align: 'center',
    color: themeStyle.textColor || '000000',
    fontFace: 'Barlow', // Use the preferred font

  });

  // Add subheading
  addText(content.subheading, {
    x: 0.5,
    y: 1.5,
    w: 9,
    h: 1,
    fontSize: 16,
    bold: true,
    align: 'center',
    color: themeStyle.textColor || '000000',
    fontFace: 'Barlow', // Use the preferred font
  });

  // Add paragraph
  addText(content.paragraph, {
    x: 0.5,
    y: 2,
    w: 9,
    h: 2,
    fontSize: 12,
    fontFace: 'Barlow', // Use the preferred font
    align: 'center',
    lineSpacing: 20,
    color: themeStyle.textColor || '000000',
  });
};
