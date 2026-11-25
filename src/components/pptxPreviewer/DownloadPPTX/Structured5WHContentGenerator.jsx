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

export const Structured5WHContentGenerator = (pptx, content, selectedTemplate) => {
  const themeStyle = themeStyles[selectedTemplate] || {};
  const background = images[selectedTemplate] || null;

  const slide = pptx.addSlide();
  if (background) {
    slide.background = { path: background };
  }

  // Define layout properties
  const slideWidth = 10;
  const slideHeight = 5.63;

  // Center Coordinates
  const circleSize = 2; // Ensure it's a perfect circle
  const centerX = (slideWidth - circleSize) / 2; // Center horizontally
  const centerY = (slideHeight - circleSize) / 2; // Center vertically

  // Add Circle Shape (Perfectly Centered)
  slide.addShape(pptx.shapes.OVAL, {
    x: centerX - 0.25,
    y: centerY - 0.25,
    w: 2.5,
    h: 2.5,
    fill: { color: themeStyle.backGroundColor },
  });

  // Add Title Inside the Circle (Perfectly Centered)
  slide.addText(content.title, {
    x: centerX,
    y: centerY,
    w: circleSize,
    h: circleSize,
    fontSize: 22,
    bold: true,
    color: themeStyle.textColor || '000000',
    align: 'center',
    valign: 'middle',
    fontFace: 'Barlow', // Use the preferred font
  });

  // Define positioning for left and right sections
  const leftX = 0.5;
  const rightX = slideWidth - 4;
  const boxWidth = 1;
  const boxHeight = 1.2;
  const yOffset = 0.5;

  // ✅ FIX: Use `pptx.shapes.RECTANGLE` instead of `pptx.ShapeType.RECTANGLE`
  content.sections.slice(0, 3).forEach((section, index) => {
    const yPosition = index * (boxHeight + yOffset);
    const ovalWidth = 1.0; // Make it wider
    const ovalHeight = 0.6; // Keep it shorter
    const ovalX = leftX + 2.1;
    const ovalY = yPosition + 0.25;

    // Add Oval Shape
    slide.addShape(pptx.shapes.OVAL, {
      x: ovalX + 0.2,
      y: ovalY,
      w: 0.6,
      h: 0.6,
      fill: { color: themeStyle.backGroundColor },
    });

    // Add Text Inside the Oval (Centered)
    slide.addText(section.subtitle, {
      x: ovalX,
      y: ovalY,
      w: ovalWidth,
      h: ovalHeight, // Same width & height as oval
      fontSize: 14,
      bold: true,
      color: themeStyle.textColor || '000000',
      align: 'center',
      valign: 'middle', // Center both horizontally and vertically
      fontFace: 'Barlow', // Use the preferred font
    });

    // Add Content Text Below the Oval
    slide.addText(section.content, {
      x: leftX + 0.2,
      y: yPosition + 0.8,
      w: 3,
      h: boxHeight - 0.2,
      fontSize: 10,
      color: themeStyle.textColor || '000000',
      align: 'right',
      wrap: true,
      fontFace: 'Barlow', // Use the preferred font
    });
  });

  // ✅ Iterate over the next three sections and create oval shapes
  content.sections.slice(3, 6).forEach((section, index) => {
    const yPosition = index * (boxHeight + yOffset);
    const ovalWidth = 1.0; // Wider oval
    const ovalHeight = 0.6; // Shorter height
    const ovalX = rightX + 0.4;
    const ovalY = yPosition + 0.2;

    // Add Oval Shape
    slide.addShape(pptx.shapes.OVAL, {
      x: ovalX + 0.2,
      y: ovalY,
      w: 0.6,
      h: 0.6,
      fill: { color: themeStyle.backGroundColor },
    });

    // Add Text Inside the Oval (Centered)
    slide.addText(section.subtitle, {
      x: ovalX,
      y: ovalY,
      w: ovalWidth,
      h: ovalHeight,
      fontSize: 14,
      bold: true,
      color: themeStyle.textColor || '000000',
      align: 'center',
      valign: 'middle',
      fontFace: 'Barlow', // Use the preferred font
    });

    // Add Content Text Below the Oval
    slide.addText(section.content, {
      x: rightX + 0.4,
      y: yPosition + 0.8,
      w: 3,
      h: boxHeight - 0.2,
      fontSize: 10,
      color: themeStyle.textColor || '000000',
      align: 'left',
      wrap: true,
      fontFace: 'Barlow', // Use the preferred font
    });
  });
};
