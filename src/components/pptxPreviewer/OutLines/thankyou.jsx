import React from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Accordion, AccordionSummary, Box, Typography, useTheme } from '@mui/material';

export default function ThankYou({ finalPptJson, setFinalPptJson, index, i, content }) {
  if (!content) {
    return <Typography variant="body1">No content available</Typography>;
  }

  // Function to handle editing dynamically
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
    <Accordion>
      <AccordionSummary expandIcon={<ExpandMoreIcon />} style={{ margin: '0', padding: '0', height: '0px', backgroundColor: isDark && "#19282d" }}>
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
          Slide {index + 1} -{' '}
          <span
            contentEditable
            suppressContentEditableWarning
            onBlur={handleEdit('msg')}
          >
            {content.msg}
          </span>
        </Typography>
      </AccordionSummary>

      {/* <Box sx={{ padding: '15px' }}>
        <Typography
          variant="body1"
          contentEditable
          suppressContentEditableWarning
          onBlur={handleEdit('msg')}
          style={{ padding: '5px', minHeight: '50px' }}
        >
          {content.msg}
        </Typography>
      </Box> */}
    </Accordion>
  );
}
