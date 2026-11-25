// Import theme styles and images
import themeDesign from '../themeDesign.json';
import backgroundImages from './them_images/imageMap';

// Map template names to theme styles
const themeStyles = {
  'Beige Bloom': themeDesign.beige_bloom,
  'Coastal Contrast': themeDesign.coastal_contrast,
  'Aqua Layer': themeDesign.aqua_layer,
  'Opal Blue': themeDesign.opal_blue,
  'Lavender Splash': themeDesign.lavender_splash,
  'Blue Symphony': themeDesign.blue_symphony,
  'Green Cascade': themeDesign.green_cascade,
  'Midnight Mystique': themeDesign.midnight_mystique,
  'Blue Ripple': themeDesign.blue_ripple,
  'Silver Wave': themeDesign.silver_wave,
  'Vital Spectrum': themeDesign.vital_spectrum,
  'Calm Canvas': themeDesign.calm_canvas,
  'Neutral Pop': themeDesign.neutral_pop,
  'Lime Hue': themeDesign.lime_hue,
  'Beige Bliss': themeDesign.beige_bliss,
  'Soft Dawn': themeDesign.soft_dawn,
  'Arctic Glow': themeDesign.arctic_glow,
  'Thunderhead Hue': themeDesign.thunderhead_hue,
  'Aqua Wave': themeDesign.aqua_wave,
};

// Function to generate structured content slide
export const two_content_without_imageprompt = (pptx, content, selectedTemplate) => {
  const themeStyle = themeStyles[selectedTemplate] || {};
  const background = backgroundImages[selectedTemplate] || null;

  const slide = pptx.addSlide();

  // Set background
  if (background) {
    slide.background = { path: background };
  }

  // Title: "Faces of Poverty"
  slide.addText(content.title, {
    x: 1.5,
    y: 1.0,
    w: 7,
    h: 0.8,
    fontSize: 26,
    bold: true,
    color: themeStyle.textColor,
    align: 'center',
    fontFace: 'Barlow',
  });

  // Left Box: Real-Time Impact
  slide.addText(content.sections[0].subtitle, {
    x: 1.0,
    y: 2.4,
    w: 3.5,
    h: 0.5,
    fontSize: 16,
    bold: true,
    color: themeStyle.textColor,
    align: 'center',
    fontFace: 'Barlow',
  });

  slide.addText(content.sections[0].content, {
    x: 1.0,
    y: 2.6,
    w: 3.5,
    h: 1.2,
    fontSize: 12,
    color: themeStyle.textColor,
    align: 'center',
    fontFace: 'Barlow',
    lineSpacingMultiple: 1.1,
  });

  // Right Box: Strategic Focus
  slide.addText(content.sections[1].subtitle, {
    x: 5.0,
    y: 2.4,
    w: 3.5,
    h: 0.5,
    fontSize: 16,
    bold: true,
    color: themeStyle.textColor,
    align: 'center',
    fontFace: 'Barlow',
  });

  slide.addText(content.sections[1].content, {
    x: 5.0,
    y: 2.6,
    w: 3.5,
    h: 1.2,
    fontSize: 12,
    color: themeStyle.textColor,
    align: 'center',
    fontFace: 'Barlow',
    lineSpacingMultiple: 1.1,
  });
};
