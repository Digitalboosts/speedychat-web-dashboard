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
export const BenefitSectionsPresentationGenerator = (pptx, content, selectedTemplate) => {
  const themeStyle = themeStyles[selectedTemplate] || {};
  const background = images[selectedTemplate] || null;

  const slide = pptx.addSlide();

  if (background) {
    slide.background = { path: background };
  }
  // Manually set slide dimensions
  const slideWidth = 10; // Standard 16:9 width in inches
  const slideHeight = 5.63; // Standard 16:9 height in inches
  logger.log('nice content:', content); // ✅ This will now print correctly

  // Add Main Title at the Top
  slide.addText(content.title, {
    x: 3.1,
    y: 0.1,
    w: 9,
    h: 1,
    fontSize: 26,
    bold: true,
    color: themeStyle.textColor || '000000',
    align: 'left',
    fontFace: 'Barlow', // Use the preferred font

  });

  // Define common styles
  const imgX = 0,
    imgY = 0,
    imgWidth = 3,
    imgHeight = slideHeight; // ✅ Full slide height
  const rectX = imgX + imgWidth + 0.2; // Rectangles on the right of the image
  const rectWidth = 6; // Wider rectangles
  const rectHeight = (slideHeight - 1.5) / 3; // Distribute evenly in height
  const rectGap = 0.1; // Gap between rectangles
  const rectYStart = 1; // Y position for first rectangle

  // Add Image (Left Side)
  slide.addImage({
    path: content.imageurl,
    x: imgX,
    y: imgY,
    w: imgWidth,
    h: imgHeight,
  });

  // Map sections into three rectangles (Right Side)
  content.sections.forEach((section, index) => {
    const rectY = rectYStart + index * (rectHeight + rectGap); // Adjust Y position for each

    // Add Rounded Rectangle
    slide.addShape(pptx.ShapeType.roundRect, {
      x: rectX,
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
      x: rectX + 0.2,
      y: rectY,
      w: rectWidth - 0.4,
      h: 0.6,
      fontSize: 16,
      bold: true,
      color: themeStyle.textColor || '000000',
      align: 'left',
      fontFace: 'Barlow', // Use the preferred font

    });

    // Add Content Text (Inside the Rectangle)
    slide.addText(section.content, {
      x: rectX + 0.2,
      y: rectY + 0.65,
      w: rectWidth - 0.4,
      h: rectHeight - 1,
      fontSize: 12,
      color: themeStyle.textColor || '000000',
      align: 'left',
      wrap: true,
      fontFace: 'Barlow', // Use the preferred font

    });
  });
};
