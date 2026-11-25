import React, { useState } from 'react';
import { Box, IconButton, Modal } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import Topic_intro_slides from './slides/topic_intro_slides';
import single_section_slides from './slides/single_section_slides';
import AllSectionContent from './slides/all_section_content';
import { logger } from 'src/utils/logger';
// import { All_section_content } from './DownloadPPTX/all_section_content';

const PresentationModal = ({
  content,
  slideComponents,
  isModalOpen,
  setIsModalOpen,
  selectedTemplate,
}) => {
  const handleClose = () => setIsModalOpen(false);
  const [finalPptData, setFinalPptData] = useState(() => {
    const storedData = localStorage.getItem('pptData');
    return storedData ? JSON.parse(storedData) : null;
  });

  return (
    <>
      <Modal
        open={isModalOpen}
        onClose={handleClose}
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <Box
          sx={{
            position: 'relative',
            width: '100vw',
            height: '100vh',
            backgroundImage:
              'linear-gradient(354deg, rgba(2,0,36,1) 0%, rgba(9,9,121,1) 35%, rgba(0,212,255,1) 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            overflow: 'auto',
          }}
        >
          {/* Exit Button */}
          <IconButton
            onClick={handleClose}
            sx={{
              position: 'absolute',
              top: 10,
              right: 10,
              color: 'white',
            }}
          >
            <CloseIcon />
          </IconButton>

          {/* Presentation Content */}
          <Box
            style={{
              width: '950px',
              padding: '10px 50px',
              overflowY: 'auto',
              height: '100%',
              margin: 'auto',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            <Topic_intro_slides
              finalPptData={finalPptData}
              setFinalPptData={setFinalPptData}
              selectedTemplate={selectedTemplate}
            />
            {content?.section[0]['Section_1'] !== '' &&
              // AllSectionContent(
              //   finalPptData,
              //   setFinalPptData,
              //   selectedTemplate,
              // )}
                <AllSectionContent
                finalPptData={finalPptData}
                setFinalPptData={setFinalPptData}
                selectedTemplate={selectedTemplate}
              />}
            {content?.section?.map((sec, i) => (
              <React.Fragment key={i}>
                {/* Log and increment for each section */}
                {sec && sec[`Section_${i + 1}`] !== '' && (
                  <>
                    {/* {single_section_slides(
                      finalPptData?.all_content[i],
                      i,
                      setFinalPptData,
                      selectedTemplate
                    )} */}
                    <single_section_slides
                      content={finalPptData?.all_content[i]}
                      i={i}
                      setFinalPptJson={setFinalPptData}
                      selectedTemplate={selectedTemplate}
                    />
                  </>
                )}
                {/* {slideCounter++} */}

                {/* Map through subsections and update slideCounter correctly */}
                {sec &&
                  sec[`Section_${i + 1}`] !== '' &&
                  sec?.subsection?.map((subsec, index) => {
                    const SlideComponent = slideComponents[subsec?.slidsName];

                    return SlideComponent ? (
                      <SlideComponent
                        key={`${i}-${index}`}
                        finalPptData={finalPptData}
                        setFinalPptData={setFinalPptData}
                        index={index}
                        i={i}
                        content={subsec}
                        selectedTemplate={selectedTemplate}
                      />
                    ) : null;
                  })}

                {/* Render single slide when section content is empty */}
                {sec &&
                  sec[`Section_${i + 1}`] === '' &&
                  (() => {
                    const SlideComponent = slideComponents[sec?.subsection[0]?.slidsName];
                    // logger.log('nice check:', SlideComponent);
                    // logger.log('nice check:', sec);
                    return SlideComponent ? (
                      <SlideComponent
                        key={`empty-slide-${i}`}
                        finalPptData={finalPptData}
                        setFinalPptData={setFinalPptData}
                        i={i}
                        content={sec.subsection[0]}
                        selectedTemplate={selectedTemplate}
                      />
                    ) : null;
                  })()}
              </React.Fragment>
            ))}
          </Box>
        </Box>
      </Modal>
    </>
  );
};

export default PresentationModal;
