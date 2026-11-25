import React from 'react';
import { Accordion, AccordionSummary, Box, Typography, useTheme } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { logger } from 'src/utils/logger';

export default function ContentSlide(finalPptJson, setFinalPptJson) {
  // logger.log('Checking content:', finalPptJson?.all_content);

  const handleContentChange = (index, event) => {
    const updatedText = event.target.innerText.trim();

    setFinalPptJson((prev) => ({
      ...prev,
      all_content: prev.all_content.map((item, i) => (i === index ? updatedText : item)),
    }));
  };
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  return (
    <>
      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          style={{ margin: '0px', padding: '0px', height:'0px', backgroundColor: isDark && "#19282d" }}
        >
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
            Content
          </Typography>
        </AccordionSummary>
        <Box sx={{ padding: '15px' }}>

       
        <ul style={{ listStyleType: 'disc', padding:'0px 30px 20px 30px', backgroundColor:isDark && "#19282d" }}>
          {finalPptJson?.all_content?.map((sub, i) => (
            <li
              key={i}
              contentEditable
              suppressContentEditableWarning={true}
              onBlur={(e) => handleContentChange(i, e)}
              style={{
                fontSize: '14px',
                padding: '7px 10px',
                width: '90%',
                backgroundColor: isDark ? "#19282d" : "#fff",
               
              }}
            >
              {sub}
            </li>
          ))}
        </ul>
        </Box>
      </Accordion>
    </>
  );
}
