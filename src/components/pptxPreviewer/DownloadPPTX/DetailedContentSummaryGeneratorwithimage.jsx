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

export const DetailedContentSummaryGeneratorwithimage = (pptx, content, selectedTemplate) => {
  const themeStyle = themeStyles[selectedTemplate] || {};
  const background = images[selectedTemplate] || null;

  const slide = pptx.addSlide();
  if (background) {
    slide.background = { path: background };
  }

  // Define layout properties
  const slideWidth = 10; // Standard 16:9 width
  const slideHeight = 5.63; // Standard 16:9 height
  const leftPanelWidth = slideWidth * 0.3; // 20% for the title on the left
  const rightPanelWidth = slideWidth * 0.8; // 80% for mapping on the right
  const contentWidth = rightPanelWidth * 0.5 - 0.5; // Half of the right panel for text
  const contentHeight = 2.4; // Content box height
  const imageWidth = 2; // Image box width
  const imageHeight = 1.7; // Image height
  const yOffset = 1; // Start below the title
  const centerY = slideHeight / 2 - 0.4; // Center the title vertically

  // Add Main Title (Left Panel - 20% Width)
  slide.addText(content.title, {
    x: 0.2,
    y: centerY,
    w: leftPanelWidth,
    h: 1,
    fontSize: 26,
    bold: true,
    color: themeStyle.textColor || '000000',
    align: 'center',
    valign: 'middle',
    fontFace: 'Barlow', // Use the preferred font
  });

  // Loop through sections and alternate image & text positions within the right 80%
  content.sections.forEach((section, index) => {
    const isImageLeft = index % 2 === 0; // Alternate positions

    const mappingStartX = leftPanelWidth + 0.5; // Start at 20% mark + padding
    const imgX = isImageLeft ? mappingStartX : mappingStartX + contentWidth + 0.5; // Alternate left-right
    const textX = isImageLeft ? mappingStartX + imageWidth + 0.5 : mappingStartX; // Opposite side

    const sectionY = yOffset + index * contentHeight; // Adjust vertical position

    // Add Image
    slide.addImage({
      path: section.imageurl,
      // path:whiteBlackwithTreeBackgroundWithrightImage,
      x: imgX,
      y: sectionY,
      w: imageWidth,
      h: imageHeight,
    });

    // Add Subtitle
    slide.addText(section.subtitle, {
      x: textX,
      y: sectionY,
      w: contentWidth,
      h: 0.6,
      fontSize: 16,
      bold: true,
      color: themeStyle.textColor || '000000',
      align: 'left',
      fontFace: 'Barlow', // Use the preferred font
    });

    // Add Content Text
    slide.addText(section.content, {
      x: textX,
      y: sectionY + 0.2,
      w: contentWidth,
      h: contentHeight - 0.8,
      fontSize: 12,
      color: themeStyle.textColor || '000000',
      align: 'left',
      wrap: true,
      fontFace: 'Barlow', // Use the preferred font
    });
  });
};
