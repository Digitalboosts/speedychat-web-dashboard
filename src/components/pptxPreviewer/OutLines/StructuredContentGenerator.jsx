import React from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Accordion, AccordionSummary, Box, Typography, useTheme } from '@mui/material';

export default function StructuredContentGenerator({
  finalPptJson,
  setFinalPptJson,
  key,
  index,
  i,
  content,
}) {
  // Function to handle content edits
  const handleEdit = (i, index, field) => (e) => {
    const updatedText = e.target.innerText.trim();

    setFinalPptJson((prev) => {
      // Clone the previous state to avoid direct mutation
      const updatedJson = JSON.parse(JSON.stringify(prev));
      // Update the specific field inside the nested structure
      updatedJson.section[i].subsection[index][field] = updatedText;

      return updatedJson; // Return the modified state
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
            <span
              contentEditable
              suppressContentEditableWarning
              onBlur={handleEdit(i, index, 'heading')}
            >
              {content?.heading}
            </span>
          </Typography>
        </AccordionSummary>
        <Box sx={{ padding: '15px' }}>
          <h4
            contentEditable
            suppressContentEditableWarning
            onBlur={handleEdit(i, index, 'subheading')}
          >
            {content?.subheading}
          </h4>
          <div
            contentEditable
            suppressContentEditableWarning
            onBlur={handleEdit(i, index, 'paragraph')}
            style={{ border: '1px solid #ddd', padding: '5px', minHeight: '50px' }}
          >
            {content?.paragraph}
          </div>
        </Box>
      </Accordion>
    </>
  );
}
