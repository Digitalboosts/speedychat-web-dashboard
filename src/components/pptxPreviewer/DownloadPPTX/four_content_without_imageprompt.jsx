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
  'beige bloom': beige_bloom,//done
  'Coastal Contrast': coastal_contrast,//done
  'Aqua layer': aqua_layer,//done
  'opal blue': opal_blue,//done
  'lavender splash': lavender_splash,//done
  'Blue Symphony': blue_symphony,//done
  'green cascade': green_cascade,//done
  'Midnight Mystique': midnight_mystique,//done
  'Blue Ripple': blue_ripple,//done
  'Silver Wave': silver_wave,//done
  'Vital spectrum': vital_spectrum,//done
  'Calm Canvas': calm_canvas,//done
  'Neutral Pop': neutral_pop,//done
  'lime hue': lime_hue,//done
  'Beige Bliss': beige_bliss,//done
  'Soft Dawn': soft_dawn,//done
  'Arctic Glow': arctic_glow,//done
  'Thunderhead hue': thunderhead_hue,//done
  'Aqua Wave': aqua_wave,//done
};

// Function to generate structured content slide
export const four_content_without_imageprompt = (pptx, content, selectedTemplate) => {
  const themeStyle = themeStyles[selectedTemplate] || {};
  const background = images[selectedTemplate] || null;

  const slide = pptx.addSlide();

  // Set background
  if (background) {
    slide.background = { path: background };
  }

  // === Left Section Title ===
  slide.addText(content.title, {
    x: 0.7,
    y: 2.0,
    w: 3,
    h: 1.2,
    fontSize: 26,
    bold: true,
    color: themeStyle.textColor,
    align: 'left',
    fontFace: 'Barlow',
    lineSpacingMultiple: 1.1,
  });

  // === Layout Config ===
  const colX = [3.8, 7.0]; // X positions for 2 columns
  const rowY = [1.0, 2.8]; // Y positions for rows

  // === Render Loop ===
  content.sections.forEach((section, i) => {
    const col = i % 2; // 0 or 1
    const row = Math.floor(i / 2); // 0 or 1
    const x = colX[col];
    const y = rowY[row];

    // Bullet bar
    slide.addShape(pptx.shapes.RECTANGLE, {
      x: x,
      y: y,
      w: 0.6,
      h: 0.15,
      fill: { color: themeStyle.backGroundColor },
      line: { color: themeStyle.backGroundColor },
    });

    // Title
    slide.addText(section.subtitle, {
      x: x - 0.1,
      y: y + 0.4,
      w: 3.1,
      h: 0.5,
      fontSize: 16,
      bold: true,
      color: themeStyle.textColor,
      align: 'left',
      fontFace: 'Barlow',
    });

    // Description
    slide.addText(section.content, {
      x: x - 0.1,
      y: y + 0.6,
      w: 3.1,
      h: 1,
      fontSize: 12,
      color: themeStyle.textColor,
      align: 'left',
      fontFace: 'Barlow',
      lineSpacingMultiple: 1.1,
    });
  });
};
