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

// Function to generate structured content slide
export const StructuredContentSummaryGenerator = (pptx, content, selectedTemplate) => {
  const themeStyle = themeStyles[selectedTemplate] || {};
  const background = images[selectedTemplate] || null;

  const slide = pptx.addSlide();

  // Set background
  if (background) {
    slide.background = { path: background };
  }

  // Define reusable text addition function
  const addText = (text, options) => {
    if (text) {
      slide.addText(text, options);
    }
  };
  // Title: Lily and Her Animal Friends
  slide.addText(
    [
      {
        text: content?.title,
        options: { bold: true, fontSize: 26, color: themeStyle.textColor, fontFace: 'Barlow' },
      },
      {
        text: `\n${content?.sections[0]?.subtitle}`,
        options: { bold: true, fontSize: 16, color: themeStyle.textColor, fontFace: 'Barlow' },
      },
      {
        text: `\n${content?.sections[0]?.content}`,
        options: { fontSize: 12, color: themeStyle.textColor, breakLine: true, fontFace: 'Barlow' },
      },
    ],
    {
      x: 0.5,
      y: 0.5,
      w: 5,
      h: 2.5,
      align: 'left',
    }
  );

  // Add image of woman on laptop (replace with actual base64 or file path)
  slide.addImage({
    path: content.sections[0]?.imageurl, // Replace with your path or base64 image string
    x: 6.0,
    y: 0.45,
    w: 3.5,
    h: 4.7,
  });
};
