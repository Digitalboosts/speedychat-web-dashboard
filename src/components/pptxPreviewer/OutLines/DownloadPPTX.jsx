import React from 'react';
import { Button, Box, Typography } from '@mui/material';
import PptxGenJS from 'pptxgenjs';
import { topic_intro_slides } from './topic_intro_slides';
import { all_section_content } from './all_section_content';
import { single_section_slides } from './single_section_slides';
import { StructuredContentGenerator } from './StructuredContentGenerator';
import { ComprehensivePresentationOutlineGenerator } from './ComprehensivePresentationOutlineGenerator';
import { DetailedContentSummaryGenerator } from './DetailedContentSummaryGenerator';
import { KeyAspectsPresentationGenerator } from './KeyAspectsPresentationGenerator';
import { BenefitSectionsPresentationGenerator } from './BenefitSectionsPresentationGenerator';
import { KeyAspectsPresentationGeneratorWithImage } from './KeyAspectsPresentationGeneratorWithImage';
import { DetailedContentSummaryGeneratorwithimage } from './DetailedContentSummaryGeneratorwithimage';
import { Structured5WHContentGenerator } from './Structured5WHContentGenerator';
import { ProsAndConsPresentationGenerator } from './ProsAndConsPresentationGenerator';
import { FiveKeyAspectsContentGenerator } from './FiveKeyAspectsContentGenerator';
import { ConclusionContentSummaryGenerator } from './ConclusionContentSummaryGenerator';
import { Thank_You } from './thankyou';
import whiteBlackwithTreeBackgroundWithrightImage from './them_images/them_images/beige bloom/whiteBlackwithTreeBackgroundWithrightImage.jpg'; // Ensure correct extension
import left_whiteBlackwithTreeBackgroundWithrightImage from './them_images/them_images/beige bloom/left_whiteBlackwithTreeBackgroundWithrightImage.jpg'; // Ensure correct extension
import { introSlide } from './introSlide';
import { contentSlide } from './contentSlide';
import { logger } from 'src/utils/logger';

const slideFunctions = {
    topic_intro_slides,
    all_section_content,
    single_section_slides,
    StructuredContentGenerator,
    ComprehensivePresentationOutlineGenerator,
    DetailedContentSummaryGenerator,
    KeyAspectsPresentationGenerator,
    BenefitSectionsPresentationGenerator,
    KeyAspectsPresentationGeneratorWithImage,
    DetailedContentSummaryGeneratorwithimage,
    Structured5WHContentGenerator,
    ProsAndConsPresentationGenerator,
    FiveKeyAspectsContentGenerator,
    ConclusionContentSummaryGenerator,
    Thank_You,
};

const backgroundImage = (templateName) => {
    if (templateName === 'beige bloom') {
        return left_whiteBlackwithTreeBackgroundWithrightImage
    }
}

export default function DownloadPPTX({ response }) {
    const downloadPPTX = async () => {
        // logger.log("Download successfully:", response);
        createPPT()
    };

    const createPPT = () => {
        const pptx = new PptxGenJS();
        introSlide(pptx, response, 'beige bloom');
        contentSlide(pptx, response, 'beige bloom');

        response.section.forEach((section, i) => {

            const slide = pptx.addSlide();
            slide.background = { path: backgroundImage('beige bloom') };

            slide.addText(`section${i + 1}`, {
                x: 1, y: 1,w:8,h:1,align:'center', fontSize: 24, bold: true, color: '000000'
            });
            slide.addText(response.all_content[i], {
                x: 1, y: 1.5,w:8,h:1,align:'center', fontSize: 24, bold: true, color: '000000'
            });
            section.subsection.forEach((sub) => {
                const slideFunction = slideFunctions[sub.slidsName]; // Get function by name
                if (slideFunction) {
                    slideFunction(pptx, sub,'beige bloom'); // Call respective function
                } else {
                    // logger.warn(`Slide function not found for: ${sub.slidsName}`);
                }
            });
        });

        const lastSlide = pptx.addSlide();
        lastSlide.addText('Thank you!', {
            x: 1, y: 1, fontSize: 24, bold: true, color: '000000'
        });

        pptx.writeFile({ fileName: 'Sample Presentation' });
    }

    return (
        <Box sx={{ padding: 2, textAlign: 'center' }}>
            <Button
                variant="contained"
                color="primary"
                onClick={downloadPPTX}>
                Download PPTX
            </Button>
        </Box>
    );
}
