import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { useBoolean } from 'src/hooks/use-boolean';
import { useSetState } from 'src/hooks/use-set-state';

import { fIsAfter, fIsBetween } from 'src/utils/format-time';

import { FILE_TYPE_OPTIONS } from 'src/_mock';
import { DashboardContent } from 'src/layouts/dashboard';

import { toast } from 'src/components/snackbar';
import { fileFormat } from 'src/components/file-thumbnail';
import { EmptyContent } from 'src/components/empty-content';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useTable, rowInPage, getComparator } from 'src/components/table';

import { _tags } from '../../../_mock/assets';
import { FileManagerTable } from '../file-manager-table';
import { FileManagerFilters } from '../file-manager-filters';
import { FileManagerGridView } from '../file-manager-grid-view';
import { FileManagerFiltersResult } from '../file-manager-filters-result';
/* eslint-disable-next-line perfectionist/sort-imports */
/* eslint-disable-next-line import/order */
import { useNavigate, useParams } from 'react-router';
import { getAllPaidToolFiles, postPPTImageDetails, textToPdf } from 'src/redux/aiToolsReducer/action';
import { FileManagerNewFolderDialog } from '../file-manager-new-folder-dialog';
import { useCopyToClipboard } from 'src/hooks/use-copy-to-clipboard';

import { getAllAITools, deletePaidToolsRes } from 'src/redux/aiAssistantReducer/action';
import { Iconify } from 'src/components/iconify';
import { Link } from 'react-router-dom';
import { FileManagerShareDialog } from '../file-manager-share-dialog';

import { all } from 'axios';
import { Box } from '@mui/material';
import { LoadingScreen } from 'src/components/loading-screen';
import { namedQuery } from 'firebase/firestore';
import { logger } from 'src/utils/logger';
const API_KEY = import.meta.env.VITE_API_BASE_URL;

// ----------------------------------------------------------------------

export function FileManagerView() {
  const { allMessage, token } = useSelector((store) => store.AuthReducer);
  const table = useTable({ defaultRowsPerPage: 10 });
  const navigate = useNavigate();
  const [allAIAssistantList, setAllAIAssistantList] = useState([]);
  const [deleteId, setDeleteId] = useState([]);
  const [isFetching, setIsFetching] = useState(true);
  const [allBtn, setAllBtn] = useState('All AI Tools');
  const [shareModal, setShareModal] = useState(false);
  const [sharingUrl, setSharingUrl] = useState([]);
  const [isDeleting, setIsDeleting] = useState(false);
  const dispatch = useDispatch();
  const { copy } = useCopyToClipboard();
  let { name } = useParams();
  const params = name;
  logger.log('name:', name);
  logger.log('token:', token);
  
  if (name == 'assured-seo') {
    name = 'assured_seo';
  } else if (name == 'humanize-content') {
    name = 'humanized_content';
  } else if (name == 'ppt-generator') {
    name = 'ppt_data';
  } else if (name == 'image-to-text') {
    name = 'scanned_to_text';
  } else if (name == 'scanned-to-native-pdf') {
    name = 'scan_to_native';
  }

  // logger.log("name:",params)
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
    if (name === 'ai-assistant') {
      setAllBtn('All AI Assistant');
      const response = await dispatch(getAllAITools(token));
      setAllAIAssistantList(response); // Uncomment and adjust if ne
      if (response === undefined) {
        setIsFetching(false);
      } else {
        const allCompleted = response?.every((item) => item.progress_percentage === 100);
        if (allCompleted) {
          setIsFetching(false);
        }
      }
    } else {
      const response = await dispatch(
        getAllPaidToolFiles({ toolName: name, docs_id: '', token: token })
      );
      // logger.log("getAllPaidToolFilesresponse", response);
      setAllAIAssistantList(response?.data?.data);
      await checkAndGenerateImages(response?.data?.data);
      const data = response?.data?.data;
      if (data === undefined) {
        setIsFetching(false);
      } else {
        const allCompleted = data?.every((item) => item.progress_percentage === 100);
        if (allCompleted) {
          setIsFetching(false);
        }
      }
    }
  };
  function compareDates(a, b) {
    const dateA = new Date(a.created_at).getTime();
    const dateB = new Date(b.created_at).getTime();
    return dateB - dateA; // Sort in descending order (most recent first)
  }
  useEffect(() => {
    fetchData();
    const interval = setInterval(() => {
      // logger.log('isFetching', isFetching);
      if (isFetching) {
        fetchData();
        setIsFetching(false);
      } else {
        clearInterval(interval);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [isFetching]);
// Handle error message in allAIAssistantList
  const isNoFilesFound =
    typeof allAIAssistantList === 'string' &&
    allAIAssistantList.includes('No files found for the specified criteria');

  logger.log('allAIAssistantList', allAIAssistantList);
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
  const openDateRange = useBoolean();

  const confirm = useBoolean();

  const upload = useBoolean();

  const [view, setView] = useState('list');

  const tableData = formattedList;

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
  // logger.log('dataFiltered', dataFiltered);

  const dataInPage = rowInPage(dataFiltered, table.page, table.rowsPerPage);

  const canReset =
    !!filters.state.name ||
    filters.state.type.length > 0 ||
    (!!filters.state.startDate && !!filters.state.endDate);

  const notFound = (!dataFiltered?.length && canReset) || !dataFiltered?.length;

  const handleChangeView = useCallback((event, newView) => {
    if (newView !== null) {
      setView(newView);
    }
  }, []);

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

  const handleCopy = useCallback(async () => {
    // Filter out rows that are not selected
    const deleteRows = tableData.filter((row) => table.selected.includes(row.id));
    try {
      const resArray = await Promise.all(
        deleteRows.map(async (row, index) => {
          const payload = {
            html_content: row.res_blob_url,
          };
          // logger.log("payload", payload)
          const res = await dispatch(textToPdf(payload, token));
          // logger.log("res", res)
          // setSharingUrl([...sharingUrl, res?.data?.res_blob_url]);
          return res?.data?.res_blob_url; // Assuming the response data is what you want to generate
        })
      );
      // try {
      //   if (navigator.share) {
      //     await navigator.share({
      //       title: 'title',
      //       text: `${resArray}`,
      //     });
      //     // toast.success('Message shared successfully!');

      //   } else {
      //     // toast.error('Share not supported on this browser.');
      //   }
      // } catch (error) {
      //   // toast.error('Failed to share the message.');
      // }
      // logger.log("resArray", resArray);
      // Pass the response array into the copy function as a string
      copy(JSON.stringify(resArray));
      toast.success('Copied!');
    } catch (err) {
      // logger.log(err);
    }
    // logger.log("idsToDelete", idsToDelete);
  }, [copy, tableData, table, token, dispatch]);

  const renderFilters = (
    <Stack
      spacing={2}
      direction={{ xs: 'column', md: 'row' }}
      alignItems={{ xs: 'flex-end', md: 'center' }}
    >
      <FileManagerFilters
        filters={filters}
        dateError={dateError}
        onResetPage={table.onResetPage}
        openDateRange={openDateRange.value}
        onOpenDateRange={openDateRange.onTrue}
        onCloseDateRange={openDateRange.onFalse}
        options={{ types: FILE_TYPE_OPTIONS }}
      />
    </Stack>
  );

  const renderResults = (
    <FileManagerFiltersResult
      filters={filters}
      totalResults={dataFiltered?.length}
      onResetPage={table.onResetPage}
    />
  );

  return (
    <>
      <DashboardContent>
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Typography variant="h4">
            {name
              .split(/[-_]/) // Use a regex to split by '-' or '_'
              .map((word) => word.charAt(0).toUpperCase() + word.slice(1)) // Capitalize each word
              .join(' ')}
            {' - '}
            All Files
          </Typography>

          <Box style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
            {params !== 'ai-assistant' && (
              <Box
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '7px',
                  cursor: 'pointer',
                  marginRight: '5px',
                }}
                title="Create"
                onClick={() => navigate(`/ai-tools/${params}`)}
              >
                <Iconify
                  icon="material-symbols:create-new-folder"
                  color="#549ac9"
                  width={30}
                  title="Create New"
                />
                <Typography
                  variant="body2"
                  sx={{
                    alignContent: 'center',
                    fontSize: '10px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                  }}
                >
                  Create New
                </Typography>
              </Box>
            )}
            <Button
              variant="contained"
              onClick={() => navigate(allBtn == 'All AI Assistant' ? '/ai-assistant' : '/ai-tools')} // Corrected this line
            >
              {allBtn}
            </Button>
          </Box>
        </Stack>

        <Stack spacing={2.5} sx={{ my: { xs: 3, md: 5 } }}>
          {renderFilters}
          {canReset && renderResults}
        </Stack>

        {isDeleting || isFetching ? (
          <LoadingScreen />
        ) : notFound ? (
          <EmptyContent filled sx={{ py: 10 }} />
        ) : (
          <>
            {view === 'list' ? (
                <FileManagerTable
                  table={table}
                  dataFiltered={dataFiltered}
                  onDeleteRow={handleDeleteItem}
                  notFound={notFound}
                  onOpenConfirm={confirm.onTrue}
                  onOpenShare={() => setShareModal(true)}
                />
            ) : (
              <FileManagerGridView
                table={table}
                dataFiltered={dataFiltered}
                onDeleteItem={handleDeleteItem}
                onOpenConfirm={confirm.onTrue}
              />
            )}
          </>
        )}

      </DashboardContent>
      <FileManagerNewFolderDialog open={upload.value} onClose={upload.onFalse} />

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
      {shareModal && table.selected}
      <FileManagerShareDialog
        message={sharingUrl}
        link="https://expedblobstorage.blob.core.windows.net/images/ExpediChat_550fa88c-ba1f-4667-8a0d-d387be90ba80.pdf?se=2138-09-07T18%3A57%3A08Z&sp=r&sv=2023-11-03&sr=b&sig=yHa5q1Nqb0z9xlCDBnZo40JGRa/MvQwyt6KSXXvRBrE%3D"
        open={shareModal}
        shared={false}
        onCopyLink={handleCopy}
        onClose={() => setShareModal(false)}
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

  // Always sort by created_at descending (most recent first)
  inputData = inputData?.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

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