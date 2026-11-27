import { useNavigate, useParams } from 'react-router';
import { useState, useCallback } from 'react';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import MenuList from '@mui/material/MenuList';
import MenuItem from '@mui/material/MenuItem';
import Checkbox from '@mui/material/Checkbox';
import { useTheme } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import ListItemText from '@mui/material/ListItemText';
import TableRow, { tableRowClasses } from '@mui/material/TableRow';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import AvatarGroup, { avatarGroupClasses } from '@mui/material/AvatarGroup';

import { useBoolean } from 'src/hooks/use-boolean';
import { useCopyToClipboard } from 'src/hooks/use-copy-to-clipboard';

import { fDate, fTime } from 'src/utils/format-time';

import { varAlpha } from 'src/theme/styles';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { FileThumbnail } from 'src/components/file-thumbnail';
import { usePopover, CustomPopover } from 'src/components/custom-popover';

import { FileManagerShareDialog } from './file-manager-share-dialog';
import { FileManagerFileDetails } from './file-manager-file-details';
import { useDoubleClick } from 'src/hooks/use-double-click';
import { Label } from 'src/components/label';
import { textToPdf } from 'src/redux/aiToolsReducer/action';
import { useDispatch, useSelector } from 'react-redux';
import { Box } from '@mui/material';
import { logger } from 'src/utils/logger';

// ----------------------------------------------------------------------
// Utility function to convert string to URL-friendly format
/* eslint-disable arrow-body-style */
const toUrlFriendly = (str) => {
  /* eslint-disable arrow-body-style */
  return str.toLowerCase().replace(/\s+/g, '-');
};

export function FileManagerTableRow({ row, selected, onSelectRow, onDeleteRow }) {
  // logger.log('FileManagerTableRow:', row);

  const theme = useTheme();
  const navigate = useNavigate();

  const { copy } = useCopyToClipboard();

  const [inviteEmail, setInviteEmail] = useState('');
  const [shareModal, setShareModal] = useState(false);
  const [resBlobUrl, setResBlobUrl] = useState('');

  const favorite = useBoolean(row.isFavorited);

  const details = useBoolean();

  const share = useBoolean();

  const confirm = useBoolean();

  const popover = usePopover();

  const name = useParams();

  const { token } = useSelector((store) => store.AuthReducer);
  // logger.log("nameparam", name)
  const dispatch = useDispatch();
  const handleChangeInvite = useCallback((event) => {
    setInviteEmail(event.target.value);
  }, []);

  const formattedDate = row.created_at.slice(0, 23) + 'Z';

  const utcDate = new Date(formattedDate);

  // Format the date to the user's local time zone
  const localDate = new Intl.DateTimeFormat(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZoneName: 'short',
  }).format(utcDate);

  const handleClick = useDoubleClick({
    // click: () => {
    //   details.onTrue();
    // },
    // doubleClick: () => logger.info('DOUBLE CLICK'),
  });

  const handleDownload = useCallback(async () => {
    const downloadFile = async (url) => {
      // logger.log("downloadFile", url)
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const blob = await response.blob();
        const blobUrl = URL.createObjectURL(blob);

        // Create a temporary anchor element to trigger download
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = row.file_name; // Name of the downloaded file
        document.body.appendChild(link);
        link.click();

        // Clean up
        document.body.removeChild(link);
        URL.revokeObjectURL(blobUrl);
      } catch (error) {
        // logger.error('Error downloading the file:', error);
      }
    };
    const docs_type = row.docs_type;

    if (
      docs_type === 'summarizer' ||
      docs_type === 'scanned_to_text' ||
      docs_type === 'scan_to_native' ||
      docs_type === 'assured_seo' ||
      docs_type === 'humanized_content'
    ) {
      // logger.log('rowsssRes:', row.res_blob_url);

      downloadFile(row.res_blob_url);
    } else if (docs_type === 'ppt_data') {
      // logger.log('rowsssDown:', row.download_blob_url);
      downloadFile(row.download_blob_url);
    } else {
      downloadFile(row.download_blob_url);
    }
  }, [row]);

  const handleCopy = useCallback(async () => {
    // logger.log('roeeeee:', row);
    const docs_type = row.docs_type;

    if (
      docs_type === 'summarizer' ||
      docs_type === 'scanned_to_text' ||
      docs_type === 'scan_to_native' ||
      docs_type === 'assured_seo' ||
      docs_type === 'humanized_content'
    ) {
      copy(row.res_blob_url);
      toast.success('Copied!');
      // logger.log("yes");
    } else if (docs_type === 'ppt_data') {
      copy(row.download_blob_url);
      toast.success('Copied!');
    } else {
      copy(row.download_blob_url);
      toast.success('Copied!');
    }
  }, [copy, row, dispatch, token]);

  const defaultStyles = {
    borderTop: `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.16)}`,
    borderBottom: `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.16)}`,
    '&:first-of-type': {
      borderTopLeftRadius: 16,
      borderBottomLeftRadius: 16,
      borderLeft: `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.16)}`,
    },
    '&:last-of-type': {
      borderTopRightRadius: 16,
      borderBottomRightRadius: 16,
      borderRight: `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.16)}`,
    },
  };
  // logger.log("docs_name:", row.docs_name)
  const handleRowClick = () => {
    if (row.status === 'processing') {
      toast.error('This file is still in progress and cannot be opened yet.');
      return;
    }

    logger.log('rowz:', row.status);
    if (row.docs_name) {
      const urlFriendlyDocsName = toUrlFriendly(row.docs_name);
      navigate(`/ai-assistant/${urlFriendlyDocsName}/${row.id}`);
    } else {
      let finalUrl =
        row.docs_type === 'assured_seo'
          ? 'assured-seo'
          : row.docs_type === 'humanized_content'
            ? 'humanize-content'
            : row.docs_type === 'ppt_data'
              ? 'ppt-generator'
              : row.docs_type === 'summarizer'
                ? 'workspace'
                : row.docs_type === 'scanned_to_text'
                  ? 'image-to-text'
                  : row.docs_type === 'scan_to_native'
                    ? 'scanned-to-native-pdf'
                    : null;

      // If this is a ppt-generator item, only allow opening when completed
      if (finalUrl === 'ppt-generator') {
        if (row.status !== 'completed') {
          toast.error('This PPT is not available. Only completed PPTs can be opened.');
          return;
        }

        const pptJson = row.ppt_json || {};
        pptJson.docs_id = row.id;
        localStorage.setItem('pptData', JSON.stringify(pptJson));
        navigate(`/pptx-previewer`);
      } else {
        const urlFriendlyDocsName = toUrlFriendly(finalUrl);
        navigate(`/ai-tools/${urlFriendlyDocsName}/${row.id}`);
      }
    }
  };

  const handleDelete = async () => {
    try {
      await onDeleteRow(); // Assuming this is a promise-based function
      confirm.onFalse(); // Close the confirm dialog
    } catch (error) {
      // logger.error('Failed to delete:', error);
    }
  };

  const parseCustomDate = (customDateString) => {
    // Split the custom date string to extract date part
    const [datePart] = customDateString.split(' at '); // "August 16, 2024"

    // Split the date part into month, day, and year
    const [monthDayYear] = datePart.split(', ');
    const [month, day] = monthDayYear.split(' ');
    const year = datePart.split(' ')[2]; // "2024"

    // Convert month name to month number
    const monthIndex = new Date(Date.parse(month + ' 1, 2020')).getMonth() + 1; // Get month number from month name

    // Format day and month with leading zeros if needed
    const formattedDay = day.padStart(2, '0');
    const formattedMonth = monthIndex.toString().padStart(2, '0');

    // Return the date in "DD-MM-YYYY" format
    return `${formattedDay}-${formattedMonth}-${year}`;
  };
  const parseCustomTime = (customDateString) => {
    // Split the custom date string to extract time part
    const [, timePart] = customDateString.split(' at '); // "06:21:17 PM GMT+5:30"

    // Extract time and period (AM/PM)
    const [time, period] = timePart.split(' '); // "06:21:17" and "PM"

    // Format time to 12-hour format with period (AM/PM)
    return `${time} ${period}`;
  };

  // logger.log('copylink:', row);

  return (
    <>
      <TableRow
        selected={selected}
        sx={{
          borderRadius: 2,
          [`&.${tableRowClasses.selected}, &:hover`]: {
            backgroundColor: 'background.paper',
            boxShadow: theme.customShadows.z20,
            transition: theme.transitions.create(['background-color', 'box-shadow'], {
              duration: theme.transitions.duration.shortest,
            }),
            '&:hover': { backgroundColor: 'background.paper', boxShadow: theme.customShadows.z20 },
          },
          [`& .${tableCellClasses.root}`]: { ...defaultStyles },
          ...(details.value && { [`& .${tableCellClasses.root}`]: { ...defaultStyles } }),
        }}
      >
        <TableCell padding="checkbox">
          <Checkbox
            checked={selected}
            onDoubleClick={() => logger.info('ON DOUBLE CLICK')}
            onClick={onSelectRow}
            inputProps={{ id: `row-checkbox-${row.id}`, 'aria-label': `row-checkbox` }}
          />
        </TableCell>

        <TableCell onClick={handleClick}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <FileThumbnail file={row.type} />
            <Box>
              <Typography
                noWrap
                variant="inherit"
                onClick={handleRowClick}
                sx={{
                  maxWidth: 360,
                  cursor: 'pointer',
                  ...(details.value && { fontWeight: 'fontWeightBold' }),
                }}
              >
                {row.name}
              </Typography>
              <span style={{ color: '#637381', fontSize: '0.75rem' }}>{row.docs_name}</span>
            </Box>
          </Stack>
        </TableCell>
        <TableCell sx={{ whiteSpace: 'nowrap' }} onClick={handleClick}>
          <ListItemText
            // primary={formatDate(localDate)} // Local date
            primary={parseCustomDate(localDate)} // Local date
            secondary={parseCustomTime(localDate)} // Local time
            primaryTypographyProps={{ typography: 'body2' }}
            secondaryTypographyProps={{ mt: 0.5, component: 'span', typography: 'caption' }}
          />
        </TableCell>

        <TableCell sx={{ whiteSpace: 'nowrap' }} onClick={handleClick}>
          {row.progress_percentage}%
        </TableCell>
        <TableCell onClick={handleClick}>
          <Label
            variant={'soft'}
            color={
              (row.status === 'completed' && 'success') ||
              (row.status === 'processing' && 'warning') ||
              (row.status === 'faild' && 'error')
            }
          >
            {row.status}
          </Label>
        </TableCell>

        <TableCell align="right" sx={{ px: 1, whiteSpace: 'nowrap' }}>
          <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}>
            <Iconify icon="eva:more-vertical-fill" />
          </IconButton>
        </TableCell>
      </TableRow>

      <CustomPopover
        open={popover.open}
        anchorEl={popover.anchorEl}
        onClose={popover.onClose}
        slotProps={{ arrow: { placement: 'right-top' } }}
      >
        <MenuList>
          {/* {row.res_blob_url && ( */}
          {row.docs_type != 'ppt_data' && row.docs_type != 'summarizer' && (
            <MenuItem
              onClick={(row) => {
                popover.onClose();
                handleCopy(row);
              }}
            >
              <Iconify icon="eva:link-2-fill" />
              Copy Link
            </MenuItem>
          )}
          {/* )} */}

          {row.docs_type != 'ppt_data' && row.docs_type != 'summarizer' && (
            <MenuItem
              onClick={() => {
                // logger.log(':insideShareLinkL', row.download_blob_url);
                setResBlobUrl(
                  row.docs_type === 'ppt_data' ? row.download_blob_url : row.res_blob_url
                );
                setShareModal(true);
              }}
            >
              <Iconify icon="solar:share-bold" />
              Share
            </MenuItem>
          )}

          {/* <MenuItem
            onClick={(row) => {
              // logger.log('rowee:', row.res_blob_url);
              popover.onClose();
              // share.onTrue();
              handleDownload(row);
            }}
          >
            <Iconify icon="eva:arrow-circle-down-fill" />
            Download
          </MenuItem> */}
          {/* {row.docs_type != 'ppt_data' && (
            <MenuItem
              disabled={row.progress_percentage !== 100} // Disable if progress is not 100%
              onClick={() => {
                if (row.progress_percentage === 100) {
                  popover.onClose();
                  handleDownload(row);
                }
              }}
            >
              <Iconify icon="eva:arrow-circle-down-fill" />
              Download
            </MenuItem>
          )} */}

          <Divider sx={{ borderStyle: 'dashed' }} />

          <MenuItem
            onClick={() => {
              confirm.onTrue();
              popover.onClose();
            }}
            sx={{ color: 'error.main' }}
          >
            <Iconify icon="solar:trash-bin-trash-bold" />
            Delete
          </MenuItem>
        </MenuList>
      </CustomPopover>

      <FileManagerFileDetails
        item={row}
        favorited={favorite.value}
        onFavorite={favorite.onToggle}
        onCopyLink={handleCopy}
        open={details.value}
        onClose={details.onFalse}
        onDelete={onDeleteRow}
      />

      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Delete"
        content="Are you sure want to delete?"
        action={
          <Button variant="contained" color="error" onClick={handleDelete}>
            Delete
          </Button>
        }
      />
      <FileManagerShareDialog
        message={'You can click the link below to download/preview the file'}
        link={resBlobUrl}
        open={shareModal}
        shared={false}
        onCopyLink={handleCopy}
        onClose={() => setShareModal(false)}
      />
    </>
  );
}
