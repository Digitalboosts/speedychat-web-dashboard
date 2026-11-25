import React, { useState, useEffect, useCallback, useRef } from 'react';
import { DashboardContent } from 'src/layouts/dashboard';
import { getComparator, rowInPage, useTable } from 'src/components/table';
import { useDispatch, useSelector } from 'react-redux';
import { FileManagerTable } from '../file-manager/file-manager-table';
import { deletePaidToolsRes, getAllAITools } from 'src/redux/aiAssistantReducer/action';
import { useSetState } from 'src/hooks/use-set-state';
import { fIsAfter } from 'src/utils/format-time';
import { _tags } from 'src/_mock';
import { getAllPaidToolFiles, postPPTImageDetails } from 'src/redux/aiToolsReducer/action';
import { Box, Chip, Skeleton } from '@mui/material';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';

import { ConfirmDialog } from 'src/components/custom-dialog';
import { toast } from 'sonner';
import { useBoolean } from 'src/hooks/use-boolean';
import { logger } from 'src/utils/logger';

export function Files() {
  const table = useTable({ defaultRowsPerPage: 10 });
  const theme = useTheme();
  const skeletonBg = theme?.palette?.mode === 'light' ? 'rgba(0,0,0,0.06)' : undefined;
  const dispatch = useDispatch();
  const [name, setName] = useState('ai-assistant'); // Default to no tool selected
  const [data, setData] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [allAIAssistantList, setAllAIAssistantList] = useState([]);
  const { token } = useSelector((store) => store.AuthReducer);
  const [selectedCategory, setSelectedCategory] = useState('ai-assistant');
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteId, setDeleteId] = useState([]);
  const confirm = useBoolean();
  const scrollContainerRef = useRef(null);

  const tools = [
    { id: 'ai-assistant', label: 'AI Assistant' },
    // { id: 'assured-seo', label: 'Assured SEO' },
    { id: 'humanize-content', label: 'Humanize Content' },
    { id: 'summarizer', label: 'Summarizer' },
    { id: 'ppt-generator', label: 'PPT Generator' },
    { id: 'image-to-text', label: 'Image to Text' },
    { id: 'scanned-to-native-pdf', label: 'Scanned to Native PDF' },
  ];
  logger.log("allAIAssistantList", allAIAssistantList);

  useEffect(() => {
    if (name) {
      fetchData();
    }
  }, [name]); // Fetch data when a tool is selected
  const checkAndGenerateImages = useCallback(async (data) => {
    if (!data || !Array.isArray(data)) return;

    const allImagePrompts = [];

    // Collect all image prompts from the data
    for (const item of data) {
      if (item.ppt_json) {
        const imagePrompts = findImagePrompts(item.ppt_json, item._id);
        allImagePrompts.push(...imagePrompts);
      }
    }

    if (allImagePrompts.length === 0) {
      logger.log('No image prompts found without image URLs.');
      return;
    }

    // Process image prompts
    for (const { docs_id, imageprompt } of allImagePrompts) {
      const imagePayload = {
        ppt_json: JSON.stringify(
          data.find((item) => item._id === docs_id)?.ppt_json
        ),
        docs_id,
      };

      try {
        logger.log('Calling postPPTImageDetails with payload:', imagePayload);
        const imageRes = await dispatch(postPPTImageDetails(imagePayload, token));

        if (imageRes?.data?.res) {
          setAllAIAssistantList((prevList) =>
            prevList.map((listItem) =>
              listItem._id === docs_id
                ? { ...listItem, ppt_json: imageRes.data.res }
                : listItem
            )
          );
          // toast.success(`Image generated successfully for docs_id: ${docs_id}`);
        } else {
          logger.warn('No valid response from postPPTImageDetails:', imageRes);
          toast.error('Image generation failed: Invalid response.');
        }
      } catch (error) {
        logger.error(`Error generating image for docs_id: ${docs_id}`, error);
        toast.error(`Failed to generate image for docs_id: ${docs_id}`);
      }
    }
  }, [dispatch, token]);
  const fetchData = async () => {
    setIsFetching(true);
    try {
      let response;
      if (name === 'ai-assistant') {
        // logger.log('token:', token);
        // logger.log('nameeeL:', name);
        response = await dispatch(getAllAITools(token)); // Fetch AI tools data
        setAllAIAssistantList(response);
      } else {
        // logger.log('Ckced');
        response = await dispatch(
          getAllPaidToolFiles({ toolName: name, docs_id: '', token: token }) // Fetch paid tool files data
        );

        if (response?.data?.data) {
          setAllAIAssistantList(response?.data?.data);
          await checkAndGenerateImages(response?.data?.data);
        } else {
          setAllAIAssistantList([]);
        }
      }

      if (response) {
        setData(response);
      }
    } catch (error) {
      // logger.error('Error fetching data:', error);
    } finally {
      setIsFetching(false);
    }
  };

  function compareDates(a, b) {
    const dateA = new Date(a.created_at).getTime();
    const dateB = new Date(b.created_at).getTime();
    return dateB - dateA; // Sort in descending order (most recent first)
  }


  // Handle error message in allAIAssistantList
  const isNoFilesFound =
    typeof allAIAssistantList === 'string' &&
    allAIAssistantList.includes('No files found for the specified criteria');

  const formattedList = !isNoFilesFound && Array.isArray(allAIAssistantList)
    ? allAIAssistantList
      .map((item) => ({
        id: item._id,
        name: item.file_name,
        docs_type: item.docs_type,
        docs_name: item.docs_name,
        file_name: item.file_name,
        download_blob_url: item.download_blob_url,
        status: item.status,
        ppt_json: item?.ppt_json,
        tags: _tags.slice(0, 10),
        created_at: item.created_at,
        created_time: item.createdAt,
        res_blob_url: item.res_blob_url,
        progress_percentage: item.progress_percentage,
        type: /\.(pptx|pdf|txt)$/.test(item.file_name) ? item.file_name.split('.').pop() : 'pdf',
      }))
      .sort(compareDates)
    : [];

  const tableData = formattedList;

  const handleToolSelection = (toolName) => {
    switch (toolName) {
      case 'assured-seo':
        setName('assured_seo');
        break;
      case 'humanize-content':
        setName('humanized_content');
        break;
      case 'summarizer':
        setName('summarizer');
        break;
      case 'ppt-generator':
        setName('ppt_data');
        break;
      case 'image-to-text':
        setName('scanned_to_text');
        break;
      case 'scanned-to-native-pdf':
        setName('scan_to_native');
        break;
      default:
        setName('ai-assistant');
    }
  };

  const filters = useSetState({
    name: '',
    type: [],
    startDate: null,
    endDate: null,
  });
  const dateError = fIsAfter(filters.state.startDate, filters.state.endDate);

  const dataFiltered = applyFilter({
    inputData: tableData,
    comparator: getComparator(table.order, table.orderBy),
    filters: filters.state,
    dateError,
  });

  const handleSelectCategory = (category) => {
    setSelectedCategory(category === 'ai-assistant' ? null : category);
  };
  const dataInPage = rowInPage(dataFiltered, table.page, table.rowsPerPage);

  const handleDeleteItem = useCallback(
    async (id) => {
      setIsDeleting(true);
      const deleteRow = tableData.filter((row) => row.id !== id);
      const deleteitem = [];
      deleteitem.push(id);
      setDeleteId([...deleteId, id]);
      const finaldata = JSON.stringify(deleteitem).replace(/'/g, '"');
      const payload = {
        finaldata: finaldata,
        name: name,
      };
      try {
        await dispatch(deletePaidToolsRes(payload, token));
        // await dispatch(getAllPaidToolFiles({ toolName: name, docs_id: '' }));
        fetchData();
        toast.success('Deleted Successfully!');
        table.onUpdatePageDeleteRow(deleteRow.length);
      } catch (error) {
        toast.error('Delete failed!');
        // logger.error('Delete failed:', error);
      } finally {
        setIsDeleting(false);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [dataInPage?.length, table, tableData]
  );

  const handleDeleteItems = useCallback(async () => {
    setIsDeleting(true);
    // Filter out rows that are not selected
    const deleteRows = tableData.filter((row) => table.selected.includes(row.id));

    // Extract IDs from the rows to be deleted
    const idsToDelete = deleteRows?.map((row) => row.id);

    // Format IDs as an array of strings
    const formattedIds = JSON.stringify(idsToDelete);
    // logger.log("formattedIds", formattedIds)
    const payload = {
      finaldata: formattedIds,
      name: name,
    };
    try {
      await dispatch(deletePaidToolsRes(payload, token));
      fetchData();
      toast.success('Deleted Successfully!');
      table.onUpdatePageDeleteRows({
        totalRowsInPage: dataInPage.length,
        totalRowsFiltered: dataFiltered?.length,
      });
    } catch (error) {
      toast.error('Delete failed!');
      // logger.error('Delete failed:', error);
    } finally {
      setIsDeleting(false); // Stop loading
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataFiltered?.length, dataInPage?.length, table, tableData]);
  logger.log("dataFiltered123", dataFiltered);

  return (
    <>
      <DashboardContent>
        <div>
          <h2>Select a Tool to View Files</h2>
          <Box
            ref={scrollContainerRef}
            sx={{
              display: 'flex',
              overflow: 'auto',
              whiteSpace: 'nowrap',
              width: '100%',
              marginBottom: '20px',
              '&::-webkit-scrollbar': {
                display: 'none',
              } /* Hide scrollbar for Chrome, Safari, and Opera */,
              '-ms-overflow-style': 'none' /* Hide scrollbar for Internet Explorer and Edge */,
              'scrollbar-width': 'none' /* Hide scrollbar for Firefox */,
            }}
          >
            {tools.map((tool) => (
              <Chip
                key={tool.id}
                label={tool.label}
                variant={selectedCategory === tool.id ? 'filled' : 'outlined'}
                clickable
                onClick={() => {
                  handleToolSelection(tool.id);
                  handleSelectCategory(tool.id);
                }}
                sx={{ margin: '0 8px', border: '1px solid #00a66e' }}
              >
                {tool.label}
              </Chip>
            ))}
          </Box>
        </div>

        {isFetching ? (
          <div style={{ padding: '1rem' }}>
            <Skeleton variant="text" width="40%" sx={{ mb: 1, bgcolor: skeletonBg }} />
            {[...Array(6)].map((_, i) => (
              <Box key={i} sx={{ display: 'flex', gap: 2, alignItems: 'center', py: 1 }}>
                <Skeleton variant="circular" width={40} height={40} sx={{ bgcolor: skeletonBg }} />
                <Box sx={{ flex: 1 }}>
                  <Skeleton width="60%" sx={{ mb: 0.5, bgcolor: skeletonBg }} />
                  <Skeleton width="30%" sx={{ bgcolor: skeletonBg }} />
                </Box>
                <Skeleton width={80} sx={{ bgcolor: skeletonBg }} />
              </Box>
            ))}
          </div>
        ) : isNoFilesFound ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>
            No files found for the specified criteria.
          </div>
        ) : (
          <FileManagerTable
            table={table}
            dataFiltered={dataFiltered}
            onDeleteRow={handleDeleteItem}
            onOpenConfirm={confirm.onTrue}
          />
        )}
      </DashboardContent>
      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Delete"
        content={
          <>
            Are you sure want to delete <strong> {table.selected.length} </strong> items?
          </>
        }
        action={
          <Button
            variant="contained"
            color="error"
            onClick={() => {
              handleDeleteItems();
              confirm.onFalse();
            }}
          >
            Delete
          </Button>
        }
      />
    </>
  );
}

function applyFilter({ inputData, comparator, filters, dateError }) {
  const { name, type, startDate, endDate } = filters;
  const stabilizedThis = inputData?.map((el, index) => [el, index]);

  stabilizedThis?.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });

  inputData = stabilizedThis?.map((el) => el[0]);

  if (name) {
    inputData = inputData?.filter(
      (file) => file?.name?.toLowerCase().indexOf(name?.toLowerCase()) !== -1
    );
  }

  if (type.length) {
    inputData = inputData?.filter((file) => type?.includes(fileFormat(file?.type)));
  }

  if (!dateError) {
    if (startDate && endDate) {
      inputData = inputData?.filter((file) => fIsBetween(file?.created_at, startDate, endDate));
    }
  }
  // logger.log('inputData', inputData);

  return inputData;
}
// Utility function to recursively check for imageprompt and imageurl
const findImagePrompts = (obj, docs_id, imagePrompts = []) => {
  if (!obj || typeof obj !== 'object') return imagePrompts;

  // Check if the current object has imageprompt without imageurl
  if (obj.imageprompt && !obj.imageurl) {
    imagePrompts.push({ docs_id, imageprompt: obj.imageprompt, path: obj });
  }

  // Recursively check all nested objects and arrays
  for (const key in obj) {
    if (Array.isArray(obj[key])) {
      obj[key].forEach((item) => findImagePrompts(item, docs_id, imagePrompts));
    } else if (typeof obj[key] === 'object') {
      findImagePrompts(obj[key], docs_id, imagePrompts);
    }
  }

  return imagePrompts;
};