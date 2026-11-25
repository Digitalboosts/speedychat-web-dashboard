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
export const ProsAndConsPresentationGenerator = (pptx, content, templateName) => {
  const themeStyle = themeStyles[templateName] || {};
  const background = images[templateName] || null;

  const slide = pptx.addSlide();
  if (background) {
    slide.background = { path: background };
  }

  // Slide Title
  slide.addText(content.title, {
    x: 0.5,
    y: 0.3,
    w: 9,
    h: 0.8,
    fontSize: 26,
    bold: true,
    color: themeStyle.textColor || '000000',
    align: 'center',
    fontFace: 'Barlow', // Use the preferred font

  });

  // Table Headers with Grey Background
  const tableData = [
    [
      {
        text: 'Pros',
        options: {
          bold: true,
          color: themeStyle.textColor,
          fill: themeStyle.pros_color,
          align: 'center',
          valign: 'middle',
          fontSize: 12,
      fontFace: 'Barlow', // Use the preferred font

        },
      },
      {
        text: 'Cons',
        options: {
          bold: true,
          color: themeStyle.textColor,
          fill: themeStyle.pros_color,
          align: 'center',
          valign: 'middle',
          fontSize: 12,
      fontFace: 'Barlow', // Use the preferred font

        },
      },
    ],
  ];

  // Add Pros and Cons Rows with alternating colors (Teal & White)
  for (let i = 0; i < Math.max(content.Pros.length, content.Cons.length); i++) {
    const isTeal = i % 2 !== 0; // Alternate row color
    tableData.push([
      {
        text: content.Pros[i] || '',
        options: {
          align: 'left',
          valign: 'middle',
          fontSize: 12,
          fill: isTeal ? themeStyle.pros_color : 'FFFFFF', // Left: Teal-White Alternating
          color: isTeal ? themeStyle.textColor : '000000', // White text on teal rows
        },
      },
      {
        text: content.Cons[i] || '',
        options: {
          align: 'left',
          valign: 'middle',
          fontSize: 14,
          fill: isTeal ? themeStyle.pros_color : 'FFFFFF', // Right: Opposite of Left
          color: isTeal ? themeStyle.textColor : '000000', // White text on teal rows
        },
      },
    ]);
  }

  // Add Table to Slide with increased row height
  slide.addTable(tableData, {
    x: 0.5,
    y: 1.2,
    w: 8,
    colW: [4.5, 4.5], // Equal column widths
    rowH: 0.5, // Increased row height
    border: { type: 'solid', pt: 1, color: 'EDEDED' },
  });
};
