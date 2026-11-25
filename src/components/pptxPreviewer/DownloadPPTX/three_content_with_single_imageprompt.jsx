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
export const three_content_with_single_imageprompt = (pptx, content, selectedTemplate) => {
  const themeStyle = themeStyles[selectedTemplate] || {};
  const background = backgroundImages[selectedTemplate] || null;

  const slide = pptx.addSlide();

  // Set background
  if (background) {
    slide.background = { path: background };
  }

  // Title
  slide.addText(content.title, {
    x: 0.6,
    y: 0.3,
    w: 6,
    h: 0.5,
    fontSize: 26,
    bold: true,
    color: themeStyle.textColor,
    fontFace: 'Barlow',
  });

  const baseY = 1.2;
  const spacingY = 1.3;

  content.sections.forEach((section, index) => {
    const yPos = baseY + index * spacingY;

    // Circle with number
    slide.addShape(pptx.shapes.OVAL, {
      x: 0.6,
      y: yPos - 0.1,
      w: 0.5,
      h: 0.5,
      fill: { color: themeStyle.backGroundColor },
      line: { color: themeStyle.backGroundColor },
    });

    slide.addText(index + 1, {
      x: 0.6,
      y: yPos - 0.1,
      w: 0.5,
      h: 0.5,
      fontSize: 16,
      bold: true,
      align: 'center',
      valign: 'middle',
      color: themeStyle.textColor,
      fontFace: 'Barlow',
    });

    // Title
    slide.addText(section.subtitle, {
      x: 0.6,
      y: yPos + 0.4,
      w: 5.5,
      h: 0.4,
      fontSize: 16,
      bold: true,
      color: themeStyle.textColor,
      fontFace: 'Barlow',
    });

    // Description
    slide.addText(section.content, {
      x: 0.6,
      y: yPos + 0.4,
      w: 5.8,
      h: 1.0,
      fontSize: 12,
      color: themeStyle.textColor,
      fontFace: 'Barlow',
    });
  });

  // Image (make sure to use a valid public URL or base64 string)
  slide.addImage({
    path: content.imageurl, // Replace with your image URL
    x: 6.5,
    y: 0,
    w: 4,
    h: 5.63,
  });
};
