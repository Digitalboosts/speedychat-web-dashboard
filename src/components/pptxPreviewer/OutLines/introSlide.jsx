import PptxGenJS from 'pptxgenjs';
import whiteBlackwithTreeBackgroundWithrightImage from './them_images/them_images/beige bloom/whiteBlackwithTreeBackgroundWithrightImage.jpg'; // Ensure correct extension


const backgroundImage = (templateName)=>{
    if(templateName === 'beige bloom'){
        return whiteBlackwithTreeBackgroundWithrightImage
    }
}
export const introSlide = (pptx, response,templateName) => {
    const slide = pptx.addSlide();
    slide.background = { path: backgroundImage(templateName) };

    slide.addText(response?.title_text, {
        x: 0.3, y: 1,w:9,h:1, fontSize: 35, bold: true, color: '000000'
    });
    slide.addText(`Presenter: ${response?.presenter_name}`, {
        x: 0.3, y: 2.3, fontSize: 15, bold: true, color: '000000'
    });
};
