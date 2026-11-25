import React from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Accordion, AccordionSummary, Box, Typography, useTheme } from "@mui/material";
import { logger } from "src/utils/logger";

export default function TopicIntroSlides(pptJson, setPptJson) {
  // logger.log("check content: ", pptJson);
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const handleTextChange = (key) => (event) => {
    setPptJson((prev) => ({
      ...prev,
      [key]: event.target.innerText, // Dynamically update key
    }));
  };

  return (
    <Accordion>
      <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ margin: 0, padding: 0, height: 0, backgroundColor: isDark && "#19282d" }}>
        <Typography
          variant="body2"
          sx={{
            padding: "7px 10px",
            width: "7%",
            textAlign: "center",
            backgroundColor: isDark ? "#19282d" : "#ebebeb",
            borderTopLeftRadius: "7px",
            borderBottomLeftRadius: "7px",
          }}
        >
          ⮞
        </Typography>
        <Typography
          contentEditable
          suppressContentEditableWarning
          onBlur={handleTextChange("title_text")}
          variant="body1"
          sx={{
            fontSize: "14px",
            fontWeight: "600",
            padding: "7px 10px",
            width: "93%",
            backgroundColor: isDark ? "#19282d" : "#fff",
            borderTopRightRadius: "7px",
            borderBottomRightRadius: "7px",
            outline: "none", // Prevents unwanted blue border on focus
          }}
        >
          {pptJson?.title_text}
        </Typography>
      </AccordionSummary>

      <Box sx={{ padding: "15px" }}>
        {pptJson?.section[0]?.["Section_1"] === '' && (
          <Typography
            contentEditable
            suppressContentEditableWarning
            variant="body2"
            sx={{
              padding: "5px",
              borderBottom: "1px solid #ccc", // Small underline effect
              display: "inline-block",
              outline: "none",
            }}
            onBlur={handleTextChange('subtitle_text')}
          >
            {pptJson?.subtitle_text}
          </Typography>
        )}
        {/* Editable Author Name */}
        <Typography variant="body2" sx={{ fontWeight: "bold" }}>
          Author:
        </Typography>
        <Typography
          contentEditable
          suppressContentEditableWarning
          onBlur={handleTextChange("presenter_name")}
          variant="body1"
          sx={{
            padding: "5px",
            borderBottom: "1px solid #ccc", // Small underline effect
            display: "inline-block",
            outline: "none",
          }}
        >
          {pptJson?.presenter_name}
        </Typography>
      </Box>
    </Accordion>
  );
}
