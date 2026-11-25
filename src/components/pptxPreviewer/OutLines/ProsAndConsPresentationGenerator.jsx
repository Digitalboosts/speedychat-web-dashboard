import React from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Accordion, AccordionSummary, Box, Typography, useTheme } from '@mui/material';
import { logger } from 'src/utils/logger';

export default function ProsAndConsPresentationGenerator({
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
  const handleEdit = (type) => (e) => {
    const updatedText = e.target.innerText.trim();

    setFinalPptJson((prev) => {
      const updatedJson = JSON.parse(JSON.stringify(prev)); // Deep copy to avoid mutation
      updatedJson.section[i].subsection[index][type] = updatedText;
      return updatedJson;
    });
  };
  // logger.log('pros and cons', content);

  const handleProsConsEdit = (type, itemIndex) => (e) => {
    const updatedText = e.target.innerText.trim();

    setFinalPptJson((prev) => {
      const updatedJson = JSON.parse(JSON.stringify(prev)); // Deep clone
      updatedJson.section[i].subsection[index][type][itemIndex] = updatedText;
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
          style={{ marginTop: '0', padding: '0', height: '0px', backgroundColor: isDark && "#19282d" }}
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

        {/* Pros Section (Heading Non-Editable) */}
        <Box sx={{ padding: '15px' }}>
          <h4>Pros</h4>
          <ul>
            {content?.Pros?.map((pro, proIndex) => (
              <li
                key={`pro-${proIndex}`}
                contentEditable
                suppressContentEditableWarning
                onBlur={handleProsConsEdit('Pros', proIndex)}
                style={{ border: '1px solid #ccc', padding: '5px', minHeight: '20px' }}
              >
                {pro}
              </li>
            ))}
          </ul>

          {/* Cons Section (Heading Non-Editable) */}
          <h4>Cons</h4>
          <ul>
            {content?.Cons?.map((con, conIndex) => (
              <li
                key={`con-${conIndex}`}
                contentEditable
                suppressContentEditableWarning
                onBlur={handleProsConsEdit('Cons', conIndex)}
                style={{ border: '1px solid #ccc', padding: '5px', minHeight: '20px' }}
              >
                {con}
              </li>
            ))}
          </ul>
        </Box>
      </Accordion>
    </>
  );
}
