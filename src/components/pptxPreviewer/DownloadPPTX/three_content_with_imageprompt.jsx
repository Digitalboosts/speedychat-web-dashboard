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
export const three_content_with_imageprompt = (pptx, content, selectedTemplate) => {
  const themeStyle = themeStyles[selectedTemplate] || {};
  const background = backgroundImages[selectedTemplate] || null;

  const slide = pptx.addSlide();

  // Set background
  if (background) {
    slide.background = { path: background };
  }

  // Title
  slide.addText(content.title, {
    x: 0.3,
    y: 0.6,
    w: '100%',
    align: 'left',
    fontSize: 26,
    bold: true,
    color: themeStyle.textColor,
    fontFace: 'Barlow',
  });

  // Constants
  const baseWidth = 3;
  const wideWidth = baseWidth * 1.33; // 3.48
  const spacing = 0;
  const imageHeight = 2.8;
  const textBoxHeight = 1.6;
  const startY = 1.2;

  // 🔹 Card 1 — Strategic Alliances
  let x1 = 0;
  slide.addImage({
    path: content.sections[0].imageurl,
    x: x1,
    y: startY,
    w: baseWidth,
    h: imageHeight,
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: x1,
    y: startY + imageHeight,
    w: baseWidth,
    h: textBoxHeight,
    fill: { color: themeStyle.backGroundColor },
    line: { color: themeStyle.backGroundColor },
    radius: 8,
  });
  slide.addText(content.sections[0].subtitle, {
    x: x1 + 0.1,
    y: startY + imageHeight + 0.2,
    w: baseWidth - 0.2,
    fontSize: 16,
    bold: true,
    color: themeStyle.textColor,
    fontFace: 'Barlow',
  });
  slide.addText(content.sections[0].content, {
    x: x1 + 0.1,
    y: startY + imageHeight + 0.6,
    w: baseWidth - 0.2,
    fontSize: 12,
    color: themeStyle.textColor,
    fontFace: 'Barlow',
    lineSpacingMultiple: 1.2,
  });

  // 🔹 Card 2 — Employee Engagement
  let x2 = x1 + baseWidth + spacing;
  slide.addImage({
    path: content.sections[1].imageurl,
    x: x2,
    y: startY,
    w: baseWidth,
    h: imageHeight,
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: x2,
    y: startY + imageHeight,
    w: baseWidth,
    h: textBoxHeight,
    fill: { color: themeStyle.backGroundColor },
    line: { color: themeStyle.backGroundColor },
    radius: 8,
  });
  slide.addText(content.sections[1].subtitle, {
    x: x2 + 0.1,
    y: startY + imageHeight + 0.2,
    w: baseWidth - 0.2,
    fontSize: 16,
    bold: true,
    color: themeStyle.textColor,
    fontFace: 'Barlow',
  });
  slide.addText(content.sections[1].content, {
    x: x2 + 0.1,
    y: startY + imageHeight + 0.6,
    w: baseWidth - 0.2,
    fontSize: 12,
    color: themeStyle.textColor,
    fontFace: 'Barlow',
    lineSpacingMultiple: 1.2,
  });

  // 🔹 Card 3 — Matching Gifts (Wider)
  let x3 = x2 + baseWidth + spacing;
  slide.addImage({
    path: content.sections[2].imageurl,
    x: x3,
    y: startY,
    w: wideWidth,
    h: imageHeight,
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: x3,
    y: startY + imageHeight,
    w: wideWidth,
    h: textBoxHeight,
    fill: { color: themeStyle.backGroundColor },
    line: { color: themeStyle.backGroundColor },
    radius: 8,
  });
  slide.addText(content.sections[2].subtitle, {
    x: x3 + 0.1,
    y: startY + imageHeight + 0.2,
    w: wideWidth - 0.2,
    fontSize: 16,
    bold: true,
    color: themeStyle.textColor,
    fontFace: 'Barlow',
  });
  slide.addText(content.sections[2].content, {
    x: x3 + 0.1,
    y: startY + imageHeight + 0.6,
    w: wideWidth - 0.2,
    fontSize: 12,
    color: themeStyle.textColor,
    fontFace: 'Barlow',
    lineSpacingMultiple: 1.2,
  });
};
