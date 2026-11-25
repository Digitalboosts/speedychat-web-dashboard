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
export const two_content_with_imageprompt = (pptx, content, selectedTemplate) => {
  const themeStyle = themeStyles[selectedTemplate] || {};
  const background = backgroundImages[selectedTemplate] || null;

  const slide = pptx.addSlide();

  // Set background
  if (background) {
    slide.background = { path: background };
  }

  // Title
  slide.addText(content.title, {
    x: 0,
    y: 0.6,
    w: '100%',
    align: 'center',
    fontSize: 26,
    bold: true,
    color: themeStyle.textColor,
    fontFace: 'Barlow',
  });

  // Positioning constants
  const imgW = 3;
  const imgH = 2.4;
  const spacing = 0.8;
  const startX = 1.6;
  const startY = 1.5;

  // Render blocks
  content.sections.forEach((section, index) => {
    const x = startX + index * (imgW + spacing);

    // Image
    slide.addImage({
      path: section.imageurl,
      x: x,
      y: startY,
      w: imgW,
      h: imgH,
    });

    // Title (bold)
    slide.addText(section.subtitle, {
      x: x,
      y: startY + imgH + 0.3,
      w: imgW,
      align: 'center',
      fontSize: 16,
      bold: true,
      color: themeStyle.textColor,
      fontFace: 'Barlow',
    });

    // Description
    slide.addText(section.content, {
      x: x,
      y: startY + imgH + 0.8,
      w: imgW,
      align: 'center',
      fontSize: 12,
      color: themeStyle.textColor,
      fontFace: 'Barlow',
    });
  });
};
