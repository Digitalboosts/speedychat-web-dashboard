import React from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Accordion, AccordionSummary, Box, Typography, useTheme } from '@mui/material';

export default function single_section_slides(content, i, setFinalPptJson) {
  const handleContentChange = (event, i) => {
    const updatedText = event.target.innerText.trim();

    setFinalPptJson((prev) => ({
      ...prev,
      all_content: prev.all_content.map((item, index) => (index === i ? updatedText : item)),
    }));
  };
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  return (
    <>
      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          style={{ margin: '0', padding: '0', height: '0px',backgroundColor: isDark && "#19282d" }}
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
            Section {i + 1} :{' '}
          </Typography>
        </AccordionSummary>
        <Box sx={{ padding: '15px' }}>
          <Typography
            contentEditable
            suppressContentEditableWarning={true}
            onBlur={(event) => handleContentChange(event, i)}
            style={{
              padding: '5px',
              borderRadius: '5px',
              cursor: 'text',
            }}
          >
            {content}
          </Typography>
        </Box>
      </Accordion>
    </>
  );
}
