import React, { useEffect, useRef, useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
  Stack,
  Menu,
  MenuItem,
  Skeleton,
} from '@mui/material';
import { Delete, FileUpload, NoteAdd, Search, MoreVert } from '@mui/icons-material';
import { useRouter } from 'src/routes/hooks';
import { useDispatch, useSelector } from 'react-redux';
import {
  deletePaidToolFiles,
  getAllMagicWriteDocs,
  uploadMagicWriteFile,
} from 'src/redux/aiToolsReducer/action';
import { toast } from 'sonner';
import { CircularProgress } from '@mui/material';
import { Document, Packer, Paragraph, TextRun } from 'docx';
import { saveAs } from 'file-saver';
import { Download } from '@mui/icons-material';
import { ArrowBack } from '@mui/icons-material';
import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist';
import SideLabel from 'src/components/sideLabel/sideLabel';
import { logger } from 'src/utils/logger';
// Set up PDF.js worker
GlobalWorkerOptions.workerSrc =
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.worker.min.js';

const stripHtml = (html) => {
  const div = document.createElement('div');
  div.innerHTML = html;
  return div.textContent || div.innerText || '';
};

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
};



// Skeleton Card Component for Loading State
const SkeletonCard = () => (
  <Card
    sx={{
      borderRadius: 3,
      height: '100%',
      boxShadow: 3,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
    }}
  >
    <CardContent sx={{ flexGrow: 1 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Skeleton variant="text" width={80} height={20} />
        <Skeleton variant="circular" width={24} height={24} />
      </Box>
      <Skeleton variant="text" width="70%" height={28} sx={{ mt: 1 }} />
      <Skeleton variant="text" width="90%" height={20} sx={{ mt: 1 }} />
      <Skeleton variant="text" width="60%" height={20} />
    </CardContent>
  </Card>
);

export function MagicWrite() {
  const [search, setSearch] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuIndex, setMenuIndex] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [downloadingId, setDownloadingId] = useState(null);
  const [visibleDocs, setVisibleDocs] = useState([]);
  const [batchSize] = useState(10);
  const [isLoading, setIsLoading] = useState(true); // Add loading state
  const fileInputRef = useRef(null);
  const [deletingId, setDeletingId] = useState(null);
  const { token, allMessage } = useSelector((store) => store.AuthReducer);
  const { magicWriteAllDocuments } = useSelector((store) => store.AiToolsReducer);
  const router = useRouter();
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchDocuments = async () => {
      setIsLoading(true);
      try {
        await dispatch(getAllMagicWriteDocs(token));
      } catch (error) {
        logger.error('Failed to fetch documents:', error);
        toast.error('Failed to load documents');
      } finally {
        setIsLoading(false);
      }
    };

    if (token) {
      fetchDocuments();
    }
  }, [dispatch, token]);

  // Load first batch when data is ready
  useEffect(() => {
    if (magicWriteAllDocuments?.length > 0) {
      const reversed = [...magicWriteAllDocuments].reverse();
      setVisibleDocs(reversed.slice(0, batchSize));
    }
  }, [magicWriteAllDocuments]);

  // Load more on scroll
  useEffect(() => {
    const handleScroll = () => {
      const { scrollTop, scrollHeight } = document.documentElement;
      const clientHeight = window.innerHeight;

      if (scrollTop + clientHeight >= scrollHeight - 100) {
        setVisibleDocs((prev) => {
          const currentLength = prev.length;
          const nextBatch = [...magicWriteAllDocuments]
            .reverse()
            .slice(currentLength, currentLength + batchSize);

          if (nextBatch.length === 0) return prev;
          return [...prev, ...nextBatch];
        });
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [magicWriteAllDocuments]);


  const price = allMessage
  .filter((tool) => tool.tool_name === 'Magic Write')
  .map((tool) => tool.price)[0];

  // Function to handle back navigation
  const handleGoBack = () => {
    router.back(); // This goes to the previous route in browser history
  };

  const handleMenuClick = (event, index) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
    setMenuIndex(index);
  };

  const handleMenuClose = (event) => {
    event?.stopPropagation();
    setAnchorEl(null);
    setMenuIndex(null);
  };

  const handleCardClick = (id) => {
    router.push(`/ai-tools/magic-write/edit/${id}`);
  };

  // logger.log("magicWriteAllDocuments:", magicWriteAllDocuments);

const filteredDocs = Array.isArray(magicWriteAllDocuments)
  ? magicWriteAllDocuments.filter((doc) => {
      const fileName = stripHtml(doc.file_name || "").toLowerCase().trim();
      const searchTerm = search.toLowerCase().trim();
      return fileName.includes(searchTerm);
    })
  : null;


  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (file) {
      // Allow PDF and TXT files
      const allowedTypes = ['application/pdf', 'text/plain'];
      const allowedExtensions = ['.pdf', '.txt'];
      const fileExtension = file.name
        .slice(((file.name.lastIndexOf('.') - 1) >>> 0) + 2)
        .toLowerCase();

      if (!allowedTypes.includes(file.type) && !allowedExtensions.includes(`.${fileExtension}`)) {
        toast.error('Please select a PDF or TXT file only');
        return;
      }

      // Check file size (50MB = 50 * 1024 * 1024 bytes)
      const maxSizeInBytes = 50 * 1024 * 1024;
      if (file.size > maxSizeInBytes) {
        toast.error('File size must not exceed 50MB');
        return;
      }

      setIsUploading(true);

      if (file.type === 'application/pdf' || fileExtension === 'pdf') {
        // PDF-specific checks
        try {
          const arrayBuffer = await file.arrayBuffer();
          const pdf = await getDocument({ data: arrayBuffer }).promise;
          const pageCount = pdf.numPages;

          if (pageCount > 50) {
            toast.error(
              `You have selected a ${pageCount}-page PDF, but we support only up to 50 pages. Please select a smaller PDF.`
            );
            setIsUploading(false);
            return;
          }

          setSelectedFile(file);
          handleUpload(file);
        } catch (error) {
          if (error.name === 'PasswordException') {
            toast.error('This file is encrypted. Please upload a valid PDF file.');
          } else if (error.name === 'InvalidPDFException') {
            toast.error('This file appears to be corrupted or is not a valid PDF.');
          } else if (error.name === 'MissingPDFException') {
            toast.error('PDF file is missing or empty.');
          } else {
            toast.error('Invalid PDF file. Please select a valid PDF.');
          }
          setIsUploading(false);
        }
      } else {
        // TXT file: no PDF checks needed
        setSelectedFile(file);
        handleUpload(file);
      }
    }
  };

  const handleUploadClick = () => {
    if (fileInputRef.current) fileInputRef.current.click();
  };

  const handleUpload = (file) => {
    setIsUploading(true);
    const formData = new FormData();
    formData.append('files', file);
    dispatch(uploadMagicWriteFile({ formData }, token))
      .then((res) => {
        router.push(`/ai-tools/magic-write/edit/${res.data.save_id}/?file_uploaded=true`);
      })
      .catch((err) => logger.error('File upload failed:', err))
      .finally(() => setIsUploading(false));
  };

  const handleDelete = (docId) => {
    setDeletingId(docId);
    const payload = {
      tools_data_id: docId,
      token: token,
      filetype: 'ai_readability',
    };
    dispatch(deletePaidToolFiles(payload))
      .then(() => {
        toast.success('Document deleted successfully');
        dispatch(getAllMagicWriteDocs(token));
        setAnchorEl(null);
        setMenuIndex(null);
      })
      .catch((err) => {
        toast.error('Failed to delete document');
        logger.error(err);
      })
      .finally(() => {
        setDeletingId(null);
      });
  };

  // Function to convert HTML content to plain text and preserve formatting
  const stripHtmlAndPreserveFormatting = (html) => {
    const div = document.createElement('div');
    div.innerHTML = html;

    // Replace <br> and <p> tags with line breaks
    div.innerHTML = div.innerHTML.replace(/<br\s*\/?>/gi, '\n');
    div.innerHTML = div.innerHTML.replace(/<\/p>/gi, '\n');
    div.innerHTML = div.innerHTML.replace(/<p[^>]*>/gi, '');

    return div.textContent || div.innerText || '';
  };

  // Function to handle DOCX download
  const handleDownloadDocx = async (doc) => {
    if (!doc.pdf_blob_url || doc.pdf_blob_url.trim().length === 0) {
      toast.error('No content to download');
      return;
    }

    setDownloadingId(doc._id);

    try {
      // Convert HTML content to structured data
      const div = document.createElement('div');
      div.innerHTML = doc.pdf_blob_url;

      // Extract paragraphs and preserve some formatting
      const elements = div.querySelectorAll('p, h1, h2, h3, h4, h5, h6, div');
      const docElements = [];

      if (elements.length === 0) {
        // Fallback: split by line breaks
        const plainText = div.textContent || div.innerText || '';
        const paragraphs = plainText.split('\n').filter((p) => p.trim().length > 0);

        docElements.push(
          ...paragraphs.map(
            (text) =>
              new Paragraph({
                children: [
                  new TextRun({
                    text: text.trim(),
                    size: 24,
                    font: 'Arial',
                  }),
                ],
                spacing: { after: 200 },
              })
          )
        );
      } else {
        // Process HTML elements
        elements.forEach((element) => {
          const text = element.textContent?.trim();
          if (text && text.length > 0) {
            const tagName = element.tagName.toLowerCase();
            let fontSize = 24; // Default 12pt
            let isBold = false;

            // Adjust formatting based on element type
            switch (tagName) {
              case 'h1':
                fontSize = 32; // 16pt
                isBold = true;
                break;
              case 'h2':
                fontSize = 28; // 14pt
                isBold = true;
                break;
              case 'h3':
                fontSize = 26; // 13pt
                isBold = true;
                break;
              default:
                fontSize = 24; // 12pt
                break;
            }

            docElements.push(
              new Paragraph({
                children: [
                  new TextRun({
                    text: text,
                    size: fontSize,
                    font: 'Arial',
                    bold: isBold,
                  }),
                ],
                spacing: { after: tagName.startsWith('h') ? 300 : 200 },
              })
            );
          }
        });
      }
      // Create document
      const docxDocument = new Document({
        sections: [
          {
            properties: {
              page: {
                margin: {
                  top: 1440, // 1 inch
                  right: 1440, // 1 inch
                  bottom: 1440, // 1 inch
                  left: 1440, // 1 inch
                },
              },
            },
            children: docElements,
          },
        ],
      });

      // Generate and download
      const blob = await Packer.toBlob(docxDocument);

      // Create meaningful filename
      const docTitle = stripHtml(doc.file_name) || 'Document';
      const cleanTitle = docTitle
        .substring(0, 30)
        .replace(/[^a-zA-Z0-9\s]/g, '')
        .trim();
      const filename = `${cleanTitle || 'Magic_Write_Document'}_${new Date().toISOString().slice(0, 10)}.docx`;

      saveAs(blob, filename);
      toast.success('Document downloaded successfully!');
    } catch (error) {
      logger.error('Error generating DOCX:', error);
      toast.error('Failed to download document');
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <Box sx={{ px: { xs: 2, md: 6 }, py: 4 }}>
      {/* Header */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        mb={4}
        gap={2}
      >
        <Stack direction="row" alignItems="center" spacing={2}>
          <IconButton
            onClick={handleGoBack}
            sx={{
              color: 'text.primary',
              '&:hover': {
                backgroundColor: 'action.hover',
              },
            }}
          >
            <ArrowBack />
          </IconButton>
          <Typography variant="h4" fontWeight={700} color="text.primary">
            📄 My Documents
          </Typography>
        </Stack>
        <Stack direction="row" spacing={2}>
          <Button
            onClick={() => router.push('/ai-tools/magic-write/new')}
            startIcon={<NoteAdd />}
            variant="contained"
            color="primary"
          >
            New Document
          </Button>
          <Button
            startIcon={isUploading ? <CircularProgress size={16} /> : <FileUpload />}
            variant="outlined"
            onClick={handleUploadClick}
            disabled={isUploading}
          >
            {isUploading ? 'Validating PDF...' : 'Upload PDF'}
          </Button>
          <input
            type="file"
            ref={fileInputRef}
            style={{ display: 'none' }}
            onChange={handleFileChange}
            accept=".pdf,.txt" // Allow both PDF and TXT files
          />
        </Stack>
      </Stack>

      {/* Search - Only show when not loading */}
      {!isLoading && (
        <TextField
          placeholder="Search by title..."
          fullWidth
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ mb: 4 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
          variant="outlined"
          size="medium"
        />
      )}

      {/* Document Cards */}
      <Grid container spacing={3}>
        {isLoading ? (
          // Show skeleton cards while loading
          Array.from({ length: 10 }, (_, index) => (
            <Grid item xs={12} sm={4} md={2.4} key={index}>
              <SkeletonCard />
            </Grid>
          ))
        ) : filteredDocs?.length > 0 ? (
          filteredDocs?.map((doc, index) => (
            <Grid item xs={12} sm={4} md={2.4} key={doc._id}>
              <Card
                sx={{
                  borderRadius: 3,
                  height: '100%',
                  transition: '0.3s',
                  boxShadow: 3,
                  ':hover': { boxShadow: 6, transform: 'scale(1.01)', cursor: 'pointer' },
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
                onClick={() => handleCardClick(doc._id)}
              >
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box
                    sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                  >
                    <Typography variant="caption" color="text.secondary">
                      {formatDate(doc.created_at)}
                    </Typography>
                    {/* Action Icons Container */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      {/* Download Icon */}
                      <IconButton
                        onClick={(e) => {
                          e.stopPropagation(); // Prevent card click
                          handleDownloadDocx(doc);
                        }}
                        size="small"
                        disabled={downloadingId === doc._id}
                        sx={{
                          '&:hover': {
                            bgcolor: 'primary.lighter',
                            color: 'primary.dark',
                          },
                          '&:disabled': {
                            color: 'text.disabled',
                          },
                        }}
                        title="Download DOCX"
                      >
                        {downloadingId === doc._id ? (
                          <CircularProgress size={16} color="inherit" />
                        ) : (
                          <Download fontSize="small" />
                        )}
                      </IconButton>

                      {/* Three Dots Menu Icon */}
                      <IconButton onClick={(e) => handleMenuClick(e, index)} size="small">
                        <MoreVert />
                      </IconButton>
                    </Box>
                    <Menu
                      anchorEl={anchorEl}
                      open={menuIndex === index}
                      onClose={handleMenuClose}
                      PaperProps={{
                        elevation: 2,
                        sx: {
                          borderRadius: 2,
                          mt: 1,
                          minWidth: 140,
                          boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
                        },
                      }}
                      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                      transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                    >
                      <MenuItem
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMenuClose(e);
                          router.push(`/ai-tools/magic-write/edit/${doc._id}`);
                        }}
                      >
                        ✏️ Edit
                      </MenuItem>
                      <MenuItem
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDownloadDocx(doc);
                          setAnchorEl(null);
                          setMenuIndex(null);
                        }}
                      >
                        {downloadingId === doc._id ? (
                          <CircularProgress size={18} color="inherit" />
                        ) : (
                          '📄 Download DOCX'
                        )}
                      </MenuItem>
                      <MenuItem
                        onClick={(e) => {
                          e.stopPropagation();
                          // Don't close the menu immediately
                          handleDelete(doc._id);
                        }}
                        sx={{ color: 'error.main' }}
                      >
                        {deletingId === doc._id ? (
                          <CircularProgress size={18} color="inherit" />
                        ) : (
                          '🗑️ Delete'
                        )}
                      </MenuItem>
                    </Menu>
                  </Box>
                  <Typography variant="subtitle1" fontWeight={600} mt={1} gutterBottom>
                    {doc.pdf_blob_url?.replace(/<[^>]*>/g, '')?.slice(0, 20) +
                      '_' +
                      doc?.created_at?.slice(0, 10)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" whiteSpace="pre-line">
                    {stripHtml(doc.pdf_blob_url).substring(0, 45) +
                      (stripHtml(doc.pdf_blob_url).length > 45 ? '...' : '')}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))
        ) : (
          <Grid item xs={12}>
            <Typography variant="body1" color="text.secondary" textAlign="center">
              No documents match your search.
            </Typography>
          </Grid>
        )}
      </Grid>

      <SideLabel price={price} unit="Sentence" />
    </Box>
  );
}
