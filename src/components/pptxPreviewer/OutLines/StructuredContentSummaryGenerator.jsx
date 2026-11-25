import React from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Accordion, AccordionSummary, Box, Typography, useTheme } from '@mui/material';

export default function StructuredContentSummaryGenerator({
  finalPptJson,
  setFinalPptJson,
  key,
  index,
  i,
  content,
}) {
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
            <span
              contentEditable
              suppressContentEditableWarning
              onBlur={(e) => {
                const updatedText = e.target.innerText.trim();
                setFinalPptData((prev) => {
                  const updatedJson = JSON.parse(JSON.stringify(prev));
                  updatedJson.section[i].subsection[index].title = updatedText;
                  return updatedJson;
                });
              }}
            >
              {content?.heading}
            </span>
          </Typography>
        </AccordionSummary>
        <Box sx={{ padding: '15px' }}>
          <h4
            contentEditable
            suppressContentEditableWarning
            onBlur={(e) => {
              const updatedText = e.target.innerText.trim();
              setFinalPptData((prev) => {
                const updatedJson = JSON.parse(JSON.stringify(prev));
                updatedJson.section[i].subsection[index].sections[0].subtitle = updatedText;
                return updatedJson;
              });
            }}
          >
            {content?.subtitle}
          </h4>
          <div
            contentEditable
            suppressContentEditableWarning
            style={{ border: '1px solid #ddd', padding: '5px', minHeight: '50px' }}
            onBlur={(e) => {
              const updatedText = e.target.innerText.trim();
              setFinalPptData((prev) => {
                const updatedJson = JSON.parse(JSON.stringify(prev));
                updatedJson.section[i].subsection[index].sections[0].content = updatedText;
                return updatedJson;
              });
            }}
          >
            {content?.content}
          </div>
        </Box>
      </Accordion>
    </>
  );
}
