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

export const FiveKeyAspectsContentGenerator = (pptx, content, selectedTemplate) => {
  const themeStyle = themeStyles[selectedTemplate] || {};
  const background = images[selectedTemplate] || null;

  // Add Slide
  const slide = pptx.addSlide();
  if (background) {
    slide.background = { path: background };
  }

  // Add Title
  slide.addText(content.title, {
    x: 1,
    y: 0.27,
    w: 8,
    h: 0.8,
    fontSize: 26,
    bold: true,
    align: 'center',
    valign: 'middle',
    color: themeStyle.textColor || '000000',
    fontFace: 'Barlow', // Use the preferred font
  });

  // ✅ Timeline Line (Starts from 0.5 and ends with 0.5 padding)
  slide.addShape(pptx.ShapeType.line, {
    x: 0.5,
    y: 3.35,
    w: 9,
    h: 0.05,
    line: { color: themeStyle.backGroundColor, width: 3 },
  });

  let stepX = 1;
  const stepY = 3.5; // Center of the timeline

  content.sections.forEach((section, index) => {
    const isOdd = index % 2 === 0;
    const subtitleY = isOdd ? stepY + 0.3 : stepY - 1.1;
    const contentY = isOdd ? stepY - 2.3 : stepY + 0.3;

    // ✅ Number Circle (Centered text inside)
    slide.addShape(pptx.ShapeType.ellipse, {
      x: stepX + 0.3,
      y: stepY - 0.4,
      w: 0.5,
      h: 0.5,
      fill: { color: themeStyle.backGroundColor },
      line: { color: themeStyle.backGroundColor },
    });

    slide.addText(`${index + 1}`, {
      x: stepX + 0.33,
      y: stepY - 0.38,
      w: 0.44,
      h: 0.44, // Matches shape size
      fontSize: 16,
      bold: true,
      color: themeStyle.textColor,
      align: 'center',
      valign: 'middle', // Ensures full centering
      fontFace: 'Barlow', // Use the preferred font
    });

    // ✅ Subtitle Box (Rounded Corners)
    slide.addShape(pptx.ShapeType.roundRect, {
      x: stepX,
      y: subtitleY,
      w: 1.1,
      h: 0.5,
      fill: { color: themeStyle.backGroundColor},
      line: { color: '000000' },
      shadow: { type: 'outer', blur: 3, angle: 45, offset: 3, color: '666666', opacity: 0.5 },
      rectRadius: 0.15, // Rounded corners
    });

    slide.addText(section.subtitle, {
      x: stepX,
      y: subtitleY - 0.1,
      w: 1,
      h: 0.7,
      fontSize: 10,
      bold: true,
      align: 'center',
      valign: 'middle',
      color: themeStyle.textColor || '000000',
      fontFace: 'Barlow', // Use the preferred font
    });

    // ✅ Content Box (Rounded Corners)
    slide.addShape(pptx.ShapeType.roundRect, {
      x: stepX - 0.3,
      y: contentY,
      w: 1.7,
      h: 1.7,
      fill: { color: themeStyle.backGroundColor },
      line: { color: '000000' },
      shadow: { type: 'outer', blur: 3, angle: 45, offset: 3, color: '666666', opacity: 0.5 },
      rectRadius: 0.15, // Rounded corners
    });

    slide.addText(section.content, {
      x: stepX - 0.3,
      y: contentY - 0.1,
      w: 1.7,
      h: 2,
      fontSize: 10,
      align: 'center',
      valign: 'middle',
      color: themeStyle.textColor || '000000',
      fontFace: 'Barlow', // Use the preferred font
    });

    stepX += 1.7; // Move to next position
  });
};
