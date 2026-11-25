import { useCallback } from 'react';
import PptxGenJS from 'pptxgenjs';
import { useDispatch, useSelector } from 'react-redux';
import { postGeneratedPPTFile } from 'src/redux/aiToolsReducer/action';
import { BenefitSectionsPresentationGenerator } from 'src/components/pptxPreviewer/DownloadPPTX/BenefitSectionsPresentationGenerator';
import { ComprehensivePresentationOutlineGenerator } from 'src/components/pptxPreviewer/DownloadPPTX/ComprehensivePresentationOutlineGenerator';
import { ConclusionContentSummaryGenerator } from 'src/components/pptxPreviewer/DownloadPPTX/ConclusionContentSummaryGenerator';
import { DetailedContentSummaryGenerator } from 'src/components/pptxPreviewer/DownloadPPTX/DetailedContentSummaryGenerator';
import { DetailedContentSummaryGeneratorwithimage } from 'src/components/pptxPreviewer/DownloadPPTX/DetailedContentSummaryGeneratorwithimage';
import { FiveKeyAspectsContentGenerator } from 'src/components/pptxPreviewer/DownloadPPTX/FiveKeyAspectsContentGenerator';
import { KeyAspectsPresentationGenerator } from 'src/components/pptxPreviewer/DownloadPPTX/KeyAspectsPresentationGenerator';
import { KeyAspectsPresentationGeneratorWithImage } from 'src/components/pptxPreviewer/DownloadPPTX/KeyAspectsPresentationGeneratorWithImage';
import { ProsAndConsPresentationGenerator } from 'src/components/pptxPreviewer/DownloadPPTX/ProsAndConsPresentationGenerator';
import { Structured5WHContentGenerator } from 'src/components/pptxPreviewer/DownloadPPTX/Structured5WHContentGenerator';
import { StructuredContentGenerator } from 'src/components/pptxPreviewer/DownloadPPTX/StructuredContentGenerator';
import { thankyou } from 'src/components/pptxPreviewer/DownloadPPTX/thankyou';
import { introSlide } from 'src/components/pptxPreviewer/DownloadPPTX/introSlide';
import { toast } from 'sonner';
import { two_content_without_imageprompt } from 'src/components/pptxPreviewer/DownloadPPTX/two_content_without_imageprompt';
import { three_content_without_imageprompt } from 'src/components/pptxPreviewer/DownloadPPTX/three_content_without_imageprompt';
import { four_content_without_imageprompt } from 'src/components/pptxPreviewer/DownloadPPTX/four_content_without_imageprompt';
import { three_content_with_single_imageprompt } from 'src/components/pptxPreviewer/DownloadPPTX/three_content_with_single_imageprompt';
import { two_content_with_single_imageprompt } from 'src/components/pptxPreviewer/DownloadPPTX/two_content_with_single_imageprompt';
import { two_content_with_imageprompt } from 'src/components/pptxPreviewer/DownloadPPTX/two_content_with_imageprompt';
import { three_content_with_imageprompt } from 'src/components/pptxPreviewer/DownloadPPTX/three_content_with_imageprompt';
import { All_section_content } from 'src/components/pptxPreviewer/DownloadPPTX/all_section_content';
// import { Single_section_slides } from 'src/components/pptxPreviewer/DownloadPPTX/Single_section_slides';
import { Single_section_slides } from 'src/components/pptxPreviewer/DownloadPPTX/single_section_slides';
import { StructuredContentSummaryGenerator } from 'src/components/pptxPreviewer/DownloadPPTX/StructuredContentSummaryGenerator';
import { logger } from 'src/utils/logger';

const slideFunctions = {
  All_section_content,
  BenefitSectionsPresentationGenerator,
  ComprehensivePresentationOutlineGenerator,
  ConclusionContentSummaryGenerator,
  DetailedContentSummaryGenerator,
  DetailedContentSummaryGeneratorwithimage,
  FiveKeyAspectsContentGenerator,
  KeyAspectsPresentationGenerator,
  KeyAspectsPresentationGeneratorWithImage,
  ProsAndConsPresentationGenerator,
  Single_section_slides,
  Structured5WHContentGenerator,
  StructuredContentGenerator,
  StructuredContentSummaryGenerator,
  thankyou,

  two_content_without_imageprompt,
  three_content_without_imageprompt,
  four_content_without_imageprompt,
  three_content_with_single_imageprompt,
  two_content_with_single_imageprompt,
  two_content_with_imageprompt,
  three_content_with_imageprompt,
};

const useDownloadPPTX = () => {
  // logger.log('called hook');

  const dispatch = useDispatch();
  const { token } = useSelector((store) => store.AuthReducer);

  const createPPT = useCallback(
    async (response, selectedTemplate, isDownload = false, id) => {
      // logger.log('Responsezz:', response);
      // logger.log('Selected Template:', selectedTemplate);
      // Check if response and selectedTemplate are defined
      if (!response || !selectedTemplate) {
        // logger.error('Error: Missing response or selectedTemplate.');
        return;
      }

      try {
        const pptx = new PptxGenJS();
        introSlide(pptx, response, selectedTemplate);
        response.section[0]['Section_1'] !== '' &&
          All_section_content(pptx, response, selectedTemplate);

        response.section.forEach((section, i) => {
          section &&
            section[`Section_${i + 1}`] !== '' &&
            Single_section_slides(pptx, response, i, selectedTemplate);
          section.subsection.forEach((sub) => {
            const slideFunction = slideFunctions[sub.slidsName];
            if (slideFunction) {
              slideFunction(pptx, sub, selectedTemplate);
            } else {
              // logger.warn(`Slide function not found for: ${sub.slidsName}`);
            }
          });
        });

        if (isDownload) {
          pptx.writeFile({ fileName: response.title_text.slice(0, 15) });
        }

        const uint8Array = await pptx.write('uint8array'); // Get file as Uint8Array
        const pptFile = new File([uint8Array], 'Sample_Presentation.pptx', {
          type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        });

        // logger.log('Generated PPT File:', pptFile);
        // logger.log('Response Docs ID:', response?.docs_id || id);
        // logger.log('Response Object:', response);

        if (!response?.docs_id) {
          // logger.error('Error: docs_id is missing. Cannot proceed with file upload.');
          return;
        }

        response.tempName = selectedTemplate; // To update the selected template
        const formData = new FormData();
        formData.append('files', pptFile);
        formData.append('docs_id', response.docs_id);
        formData.append('ppt_json', JSON.stringify(response));
        formData.append('website', true);

        const uploadResponse = await dispatch(postGeneratedPPTFile(formData, token));

        if (uploadResponse?.status === 201) {
          toast.success('Changes saved successfully');
          // logger.log('Changes saved successfully');
        } else {
          // logger.error('Changes saved failed:', uploadResponse);
        }
      } catch (error) {
        // logger.error('Error generating or uploading file:', error);
      }
    },
    [dispatch, token]
  );

  return createPPT; // ✅ Returning function instead of calling with arguments
};

export default useDownloadPPTX;
