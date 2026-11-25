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

export const DetailedContentSummaryGenerator = (pptx, content, selectedTemplate) => {
  const themeStyle = themeStyles[selectedTemplate] || {};
  const background = images[selectedTemplate] || null;

  const slide = pptx.addSlide();
  if (background) {
    slide.background = { path: background };
  }

  // Add Title (Centered at Top)
  slide.addText(content.title, {
    x: 0.5,
    y: 0.3,
    w: 9,
    h: 1,
    fontSize: 26,
    bold: true,
    color: themeStyle.textColor || '000000',
    align: 'center',
    fontFace: 'Barlow', // Use the preferred font
  });

  // Define common styles for rectangles
  const rectWidth = 3.9; // Width of each rectangle
  const rectHeight = 3.7; // Height of each rectangle
  const gap = 0.3; // Space between rectangles
  const rectY = 1.3; // Y position of the rectangles

  // Map sections into two rectangles dynamically
  content.sections.forEach((section, index) => {
    const xPos = 1 + index * (rectWidth + gap); // Adjust position based on index

    // Add Rounded Rectangle
    slide.addShape(pptx.ShapeType.roundRect, {
      x: xPos,
      y: rectY,
      w: rectWidth,
      h: rectHeight,
      fill: { color: themeStyle.backGroundColor }, // Light gray background
      shadow: {
        type: 'outer',
        angle: 45,
        blur: 5,
        offset: 3,
        color: '808080', // Gray shadow
        opacity: 0.5,
      },
    });

    // Add Subtitle (Inside the Rectangle)
    slide.addText(section.subtitle, {
      x: xPos + 0.2,
      y: rectY + 0.2,
      w: rectWidth - 0.4,
      h: 0.8,
      fontSize: 16,
      bold: true,
      color: themeStyle.textColor || '000000',
      align: 'center',
      fontFace: 'Barlow', // Use the preferred font
    });

    // Add Content Text (Inside the Rectangle)
    slide.addText(section.content, {
      x: xPos + 0.1,
      y: rectY + 0.35,
      w: rectWidth - 0.4,
      h: rectHeight - 1.2,
      fontSize: 12,
      color: themeStyle.textColor || '000000',
      align: 'center',
      wrap: true,
      fontFace: 'Barlow', // Use the preferred font
    });
  });
};
