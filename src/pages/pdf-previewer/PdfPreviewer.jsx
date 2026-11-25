// Required dependencies: @mui/material, @react-pdf-viewer, react

import React, { useEffect, useState } from 'react';
import { Button, Box, TextField, Typography } from '@mui/material';
import { Worker, Viewer } from '@react-pdf-viewer/core';
import '@react-pdf-viewer/core/lib/styles/index.css';
import PdfPreviewer from 'src/components/PdfPreviewer/PdfPreviewer';

const PDFPreviewer = () => {
  const [pdfLink, setPdfLink] = useState(null);

  useEffect(() => {
    const storedPdfLink = localStorage.getItem('pdfLink');
    if (storedPdfLink) {
      setPdfLink(storedPdfLink);
    }
  }, []);

  return (
    <Box sx={{ padding: 2 }}>
      <Typography variant="h4" gutterBottom>
        PDF Previewer
      </Typography>

      {pdfLink ? (
        <PdfPreviewer pdfUrl={pdfLink} />
      ) : (
        <Typography variant="body1" color="textSecondary">
          No PDF loaded. Paste a Base64 string or upload a file to preview.
        </Typography>
      )}
    </Box>
  );
};

export default PDFPreviewer;
