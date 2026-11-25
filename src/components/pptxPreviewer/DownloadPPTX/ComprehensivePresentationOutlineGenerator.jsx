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

export const ComprehensivePresentationOutlineGenerator = (pptx, content, selectedTemplate) => {
  const themeStyle = themeStyles[selectedTemplate] || {};
  const background = images[selectedTemplate] || null;

  const slide = pptx.addSlide();
  if (background) {
    slide.background = { path: background };
  }

  // Title (Centered at Top)
  slide.addText(content.title, {
    x: 1,
    y: 0.3,
    w: 8,
    h: 1,
    fontSize: 26,
    bold: true,
    color: themeStyle.textColor || '000000',
    align: 'center',
    fontFace: 'Barlow', // Use the preferred font
  });

  // Define positions for 4 sections in a 2x2 grid
  const positions = [
    { x: 0.2, y: 1, align: 'right' }, // Top Left
    { x: 6.2, y: 1, align: 'left' }, // Top Right
    { x: 0.2, y: 3.1, align: 'right' }, // Bottom Left
    { x: 6.2, y: 3.1, align: 'left' }, // Bottom Right
  ];

  // Position for numbered circles (centered)
  const circlePositions = [
    { x: 3.75, y: 2.1 }, // Top Left
    { x: 5.05, y: 2.1 }, // Top Right
    { x: 3.75, y: 3.6 }, // Bottom Left
    { x: 5.05, y: 3.6 }, // Bottom Right
  ];

  content.sections.forEach((section, i) => {
    if (i < 4) {
      // Subtitle
      slide.addText(section.subtitle, {
        x: positions[i].x,
        y: positions[i].y + 0.35,
        w: 3.5,
        h: 0.5,
        fontSize: 16,
        bold: true,
        color: themeStyle.textColor || '000000',
        align: positions[i].align,
        fontFace: 'Barlow', // Use the preferred font
      });

      // Content
      slide.addText(section.content, {
        x: positions[i].x,
        y: positions[i].y + 0.5,
        w: 3.5,
        h: 2,
        fontSize: 12,
        color: themeStyle.textColor || '000000',
        align: positions[i].align,
        lineSpacing: 14,
        fontFace: 'Barlow', // Use the preferred font
      });

      // Circular Shape
      slide.addShape(pptx.ShapeType.ellipse, {
        x: circlePositions[i].x,
        y: circlePositions[i].y,
        w: 1,
        h: 1,
        fill: { color: themeStyle.backGroundColor }, // Dark green
        line: { color: themeStyle.textColor || '000000' },
      });

      // Number inside the circle
      slide.addText((i + 1).toString(), {
        x: circlePositions[i].x + 0.25,
        y: circlePositions[i].y + 0.25,
        w: 0.5,
        h: 0.5,
        fontSize: 16,
        bold: true,
        color: themeStyle.textColor || '000000',
        align: 'center',
        fontFace: 'Barlow', // Use the preferred font
      });
    }
  });
};
