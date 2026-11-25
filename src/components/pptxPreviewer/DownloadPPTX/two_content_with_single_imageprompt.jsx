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
export const two_content_with_single_imageprompt = (pptx, content, selectedTemplate) => {
  const themeStyle = themeStyles[selectedTemplate] || {};
  const background = backgroundImages[selectedTemplate] || null;

  const slide = pptx.addSlide();

  // Set background
  if (background) {
    slide.background = { path: background };
  }

  // Left-side image (Ensure this is accessible or use base64)
  slide.addImage({
    path: content.imageurl, // Replace with actual hosted image or base64
    x: 0,
    y: 0,
    w: 4,
    h: 5.63,
  });

  // Heading Text
  slide.addText(content.title, {
    x: 4.5,
    y: 0.5,
    w: 4.5,
    h: 0.5,
    fontSize: 26,
    bold: true,
    color: themeStyle.textColor,
    fontFace: 'Barlow',
  });

  // Loop through cards
  content.sections.forEach((section, index) => {
    const boxY = 1.4 + index * 1.8;

    // Card background box
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 4.5,
      y: boxY,
      w: 5,
      h: 1.5,
      fill: { color: themeStyle.backGroundColor },
      round: true,
      line: { color: themeStyle.backGroundColor },
    });

    // Title text
    slide.addText(section.subtitle, {
      x: 4.7,
      y: boxY + 0.2,
      w: 4.7,
      h: 0.4,
      fontSize: 16,
      bold: true,
      color: themeStyle.textColor,
      fontFace: 'Barlow',
    });

    // Description text
    slide.addText(section.content, {
      x: 4.7,
      y: boxY + 0.6,
      w: 4.7,
      h: 0.8,
      fontSize: 12,
      color: themeStyle.textColor,
      fontFace: 'Barlow',
    });
  });
};
