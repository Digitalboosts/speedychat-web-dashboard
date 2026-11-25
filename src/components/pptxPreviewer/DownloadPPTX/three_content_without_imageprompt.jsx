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
export const three_content_without_imageprompt = (pptx, content, selectedTemplate) => {
  const themeStyle = themeStyles[selectedTemplate] || {};
  const background = backgroundImages[selectedTemplate] || null;

  const slide = pptx.addSlide();

  // Set background
  if (background) {
    slide.background = { path: background };
  }

  // === Title: Welcome to Katora.com ===
  slide.addText(content.title, {
    x: 1.5,
    y: 1.0,
    w: 7,
    h: 0.6,
    fontSize: 26,
    bold: true,
    color: themeStyle.textColor,
    align: 'center',
    fontFace: 'Barlow',
  });

  // === Reusable layout loop ===
  content.sections.forEach((section, index) => {
    const baseX = 1.0 + index * 3.0; // left, middle, right position

    // Circle number
    slide.addShape('ellipse', {
      x: baseX + 0.5,
      y: 2.0,
      w: 1,
      h: 1,
      fill: { color: themeStyle.backGroundColor },
      line: { color: '11324D' },
    });

    // Circle text
    slide.addText(index + 1, {
      x: baseX + 0.5,
      y: 2.0,
      w: 1,
      h: 1,
      fontSize: 24,
      bold: true,
      color: themeStyle.textColor,
      align: 'center',
      valign: 'middle',
      fontFace: 'Barlow',
    });

    // Subtitle text
    slide.addText(section.subtitle, {
      x: baseX - 0.5,
      y: 3.1,
      w: 3,
      h: 0.5,
      fontSize: 16,
      bold: true,
      color: themeStyle.textColor,
      align: 'center',
      fontFace: 'Barlow',
    });

    // Content text
    slide.addText(section.content, {
      x: baseX - 0.5,
      y: 3.4,
      w: 3,
      h: 1.0,
      fontSize: 12,
      color: themeStyle.textColor,
      align: 'center',
      fontFace: 'Barlow',
      lineSpacingMultiple: 1.1,
    });
  });
};
