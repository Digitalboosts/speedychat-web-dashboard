import React from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Accordion, AccordionSummary, Box, Typography, useTheme } from '@mui/material';

export default function KeyAspectsPresentationGeneratorWithImage({
  finalPptJson,
  setFinalPptJson,
  index, // subsection index
  i, // section index
  content,
}) {
  if (!content) {
    return <div>No content available</div>;
  }

  // Function to handle text edits dynamically
  const handleEdit = (field) => (e) => {
    const updatedText = e.target.innerText.trim();

    setFinalPptJson((prev) => {
      const updatedJson = JSON.parse(JSON.stringify(prev));
      updatedJson.section[i].subsection[index][field] = updatedText;
      return updatedJson;
    });
  };
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  return (
    <>
      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          style={{ margin: '0', padding: '0', height: '0px', backgroundColor: isDark && "#19282d" }}
        >
          {/* Editable Title */}
          <Typography
            variant="body2"
            sx={{
              padding: '7px 10px',
              width: '7%',
              textAlign: 'center',
              backgroundColor: isDark ? "#19282d" : "#ebebeb",
              borderTopLeftRadius: '7px',
              borderBottomLeftRadius: '7px',
            }}
          >
            ⮞
          </Typography>
          <Typography
            variant="body1"
            style={{
              fontSize: '14px',
              fontWeight: '600',
              padding: '7px 10px',
              width: '93%',
              backgroundColor: isDark ? "#19282d" : "#fff",
              borderTopRightRadius: '7px',
              borderBottomRightRadius: '7px',
            }}
          >
            Slide: {index + 1} -{' '}
            <span contentEditable suppressContentEditableWarning onBlur={handleEdit('title')}>
              {content.title}
            </span>
          </Typography>
        </AccordionSummary>
        <Box sx={{ padding: '15px' }}>
          {content.image_path && (
            <div>
              <img
                src={content.image_path}
                alt="Slide Image"
                style={{ maxWidth: '100%', height: 'auto', marginBottom: '10px' }}
              />
            </div>
          )}

          {content.sections?.map((section, sectionIndex) => (
            <div key={sectionIndex}>
              <h4
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => {
                  const updatedText = e.target.innerText.trim();
                  setFinalPptJson((prev) => {
                    const updatedJson = JSON.parse(JSON.stringify(prev));
                    updatedJson.section[i].subsection[index].sections[sectionIndex].subtitle =
                      updatedText;
                    return updatedJson;
                  });
                }}
              >
                {section.subtitle}
              </h4>

              <div
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => {
                  const updatedText = e.target.innerText.trim();
                  setFinalPptJson((prev) => {
                    const updatedJson = JSON.parse(JSON.stringify(prev));
                    updatedJson.section[i].subsection[index].sections[sectionIndex].content =
                      updatedText;
                    return updatedJson;
                  });
                }}
                style={{ border: '1px solid #ccc', padding: '5px', minHeight: '50px' }}
              >
                {section.content}
              </div>
            </div>
          ))}
        </Box>
      </Accordion>
    </>
  );
}
