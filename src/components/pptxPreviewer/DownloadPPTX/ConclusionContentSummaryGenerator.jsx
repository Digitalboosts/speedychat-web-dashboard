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

export const ConclusionContentSummaryGenerator = (pptx, content, selectedTemplate) => {
  const themeStyle = themeStyles[selectedTemplate] || {};
  const background = images[selectedTemplate] || null;

  const slide = pptx.addSlide();
  if (background) {
    slide.background = { path: background };
  }
  // Background Fill for Two Sections
  slide.addShape(pptx.ShapeType.rect, {
    x: 6.5,
    y: 0,
    w: 3.5,
    h: 5.63,
    fill: { color: themeStyle.backGroundColor || '4F4F34' }, // Right Dark Section
  });

  slide.addText('Conclusion', {
    x: 6.5,
    y: 2,
    w: 3,
    h: 1,
    fontSize: 26,
    bold: true,
    color: themeStyle.textColor || '000000',
    align: 'center',
    fontFace: 'Barlow', // Use the preferred font

  });

  content.sections.forEach((section, index) => {
    let yPos = 0.5 + index * 1.8; // Adjust spacing between each section

    // Number Circle
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 5.5,
      y: yPos,
      w: 0.8,
      h: 0.8,
      fill: { color: themeStyle.backGroundColor || '4F4F34' }, // Greyish Blue Circle
    });

    slide.addText((index + 1).toString().padStart(2, '0'), {
      x: 5.6,
      y: yPos + 0.15,
      w: 0.6,
      h: 0.5,
      fontSize: 16,
      bold: true,
      color: themeStyle.textColor || '000000',
      align: 'center',
      fontFace: 'Barlow', // Use the preferred font

    });

    // Subtitle
    slide.addText(section.subtitle, {
      x: 0.5,
      y: yPos - 0.4,
      w: 5,
      h: 0.6,
      fontSize: 16,
      bold: true,
      color: themeStyle.textColor || '000000',
      align: 'right',
      fontFace: 'Barlow', // Use the preferred font

    });

    // Content
    slide.addText(section.content, {
      x: 0.5,
      y: yPos + 0.1,
      w: 5,
      h: 1,
      fontSize: 12,
      color: themeStyle.textColor || '000000',
      align: 'right',
      fontFace: 'Barlow', // Use the preferred font

    });
  });
};
