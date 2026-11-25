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

export const KeyAspectsPresentationGeneratorWithImage = (pptx, content, selectedTemplate) => {
  // logger.log("nice check:",selectedTemplate)
  const themeStyle = themeStyles[selectedTemplate] || {};
  const background = images[selectedTemplate] || null;

  // logger.log('nice content:', themeStyle);

  const slide = pptx.addSlide();
  if (background) {
    slide.background = { path: background };
  }
  // Add Main Title
  slide.addText(content.title, {
    x: 0.5,
    y: 0.2,
    w: 9,
    h: 0.8,
    fontSize: 26,
    bold: true,
    color: themeStyle.textColor || '000000',
    align: 'center',
    fontFace: 'Barlow', // Use the preferred font
  });

  // Define layout properties
  const slideWidth = 10; // Standard 16:9 width
  const slideHeight = 5.63; // Standard 16:9 height

  const numColumns = content.sections.length;
  const colWidth = (slideWidth - 1) / numColumns; // Divide width among sections
  const rectHeight = 2.4;
  const imageHeight = 1.6;
  const rectY = 1.2; // Start slightly below title
  const borderRadius = 0.2; // Simulated border-radius effect

  // Loop through sections and add each as a side-by-side rectangle
  content.sections.forEach((section, index) => {
    const rectX = 0.5 + index * colWidth; // Distribute columns

    // Add Rounded Rectangle (Container for Image + Text)
    slide.addShape(pptx.ShapeType.rect, {
      x: rectX,
      y: rectY,
      w: colWidth - 0.2,
      h: rectHeight + imageHeight + 0.3,
      fill: { color: themeStyle.backGroundColor || 'FFFFFF' }, // Ensure fill is in correct format
      line: { color: 'FFFFFF' }, // Optional: remove border by setting it same as background
    });
    // Add Image slightly inside the rectangle to create rounded effect
    slide.addImage({
      path: section.imageurl,
      x: rectX + borderRadius / 2,
      y: rectY + borderRadius / 2,
      w: colWidth - 0.2 - borderRadius,
      h: imageHeight,
    });

    // Add Subtitle Below the Image
    slide.addText(section.subtitle, {
      x: rectX + 0.2,
      y: rectY + imageHeight + 0.1,
      w: colWidth - 0.6,
      h: 0.6,
      fontSize: 16,
      bold: true,
      color: themeStyle.textColor || '000000',
      align: 'center',
      fontFace: 'Barlow', // Use the preferred font
    });

    // Add Content Text Below the Subtitle
    slide.addText(section.content, {
      x: rectX + 0.2,
      y: rectY + imageHeight + 0.8,
      w: colWidth - 0.6,
      h: rectHeight - 1,
      fontSize: 12,
      color: themeStyle.textColor || '000000',
      align: 'center',
      wrap: true,
      fontFace: 'Barlow', // Use the preferred font
    });
  });
};
