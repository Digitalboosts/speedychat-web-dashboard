import React, { useState } from 'react';
import { Box } from '@mui/material';
import PptxPreviewer from 'src/components/pptxPreviewer/pptxPreviewer';

const PPTXPreviewer = () => {
  return (
    <Box sx={{ padding: 2 }}>
      <PptxPreviewer />
    </Box>
  );
};

export default PPTXPreviewer;
