import React from 'react';
import { useTheme } from '@mui/material';
import { toolbarPlugin } from '@react-pdf-viewer/toolbar';
import { Viewer, Worker, ViewMode, ScrollMode, SpecialZoomLevel } from '@react-pdf-viewer/core';
import { Box } from '@mui/material';
import '@react-pdf-viewer/core/lib/styles/index.css';
import '@react-pdf-viewer/toolbar/lib/styles/index.css';
import '@react-pdf-viewer/page-navigation/lib/styles/index.css';
import '@react-pdf-viewer/thumbnail/lib/styles/index.css';
import { logger } from 'src/utils/logger';

const PdfPreviewer = ({ pdfUrl, tool = true, onDocumentLoadSuccess }) => {
  const toolbarPluginInstance = toolbarPlugin();
  const { Toolbar } = toolbarPluginInstance;
  const theme = useTheme();
  const isDark = theme?.palette?.mode === 'dark';

  const handleDocumentLoadSuccess = (pdf) => {
    
    const numPages = pdf?.doc?._pdfInfo?.numPages;
    // logger.log("numpage", numPages)
    if (onDocumentLoadSuccess) {
      onDocumentLoadSuccess(numPages);
    }
  };

  // In development, proxy Azure Blob URLs through the Vite dev server to avoid CORS issues.
  let fileUrlToLoad = pdfUrl;
  try {
    if (pdfUrl && import.meta.env.DEV && pdfUrl.startsWith('https://expedblobstorage.blob.core.windows.net')) {
      const u = new URL(pdfUrl);
      fileUrlToLoad = `/blob${u.pathname}${u.search}`;
    }
  } catch (e) {
    // ignore malformed urls
  }

  return (
    <Box
      sx={{
        flexGrow: 1,
        height: '100%',
        overflow: 'hidden',
      }}
    >
      <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js"> 
      {/* <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js">  */}
        {tool && (
          <Box
            sx={{
              // Override toolbar styles from @react-pdf-viewer for dark mode
              '& .rpv-core__toolbar, & .rpv-toolbar': {
                backgroundColor: isDark ? 'transparent' : undefined,
                color: isDark ? '#fff' : undefined,
              },
              // buttons and icons
              '& .rpv-core__toolbar-button, & .rpv-toolbar button, & .rpv-toolbar__button': {
                color: isDark ? '#fff' : undefined,
              },
              // any title or text inside toolbar
              '& .rpv-toolbar__title, & .rpv-core__toolbar-title': {
                color: isDark ? '#fff' : undefined,
              },
            }}
          >
            <Toolbar />
          </Box>
        )}
        <Box sx={{ width: '26vw', margin: 'auto', overflow: 'hidden' }}>
          <Viewer
            defaultScale={SpecialZoomLevel.PageWidth}
            scrollMode={ScrollMode.Vertical}
            viewMode={ViewMode.SinglePageWithCover}
            fileUrl={fileUrlToLoad}
            onDocumentLoad={handleDocumentLoadSuccess}
            plugins={[toolbarPluginInstance]}
          />
        </Box>
      </Worker>
    </Box>
  );
};

export default PdfPreviewer;

// import React from 'react';
// import { Document, Page } from 'react-pdf';

// // Load PDF.js worker
// pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js`;

// const PdfViewer = ({ pdfUrl }) => {
//   const [numPages, setNumPages] = useState();
//   const [pageNumber, setPageNumber] = useState(1)

//   return (
//     <div>
//       <Document file={pdfUrl} onLoadSuccess={onDocumentLoadSuccess}>
//         <Page pageNumber={pageNumber} />
//       </Document>
//       <p>
//         Page {pageNumber} of {numPages}
//       </p>
//     </div>
//   );
// };

// export default PdfViewer;
