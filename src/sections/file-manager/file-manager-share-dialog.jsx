import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';

import { Iconify } from 'src/components/iconify';
import {
  EmailShareButton,
  FacebookShareButton,
  TwitterShareButton,
  WhatsappShareButton,
  LinkedinShareButton,
  RedditShareButton,
  TelegramShareButton,
  FacebookIcon,
  TwitterIcon,
  WhatsappIcon,
  EmailIcon,
  RedditIcon,
  LinkedinIcon,
  TelegramIcon,
} from 'react-share';
import { useSelector } from 'react-redux';
import { Typography } from '@mui/material';
import { toast } from 'sonner';
import { logger } from 'src/utils/logger';

// ----------------------------------------------------------------------

export function FileManagerShareDialog({
  message,
  link,
  open,
  shared,
  onClose,
  onCopyLink,
  isChatShare,
  ...other
}) {
  const shareUrl = link;
  const title = message;
  const [referralLink] = useState(link);
  // logger.log('referralLink:', referralLink);
  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl).then(
      () => {
        toast.success('Text copied to clipboard!');
      },
      (err) => {
        toast.success('Failed to copy text.');
      }
    );
  };

  return (
    <Dialog fullWidth maxWidth="xs" open={open} onClose={onClose} {...other}>
      <DialogTitle> Share with </DialogTitle>

      <Box component="ul" p={2} display="flex" justifyContent="space-around">
        <FacebookShareButton url={shareUrl} quote={title}>
          <FacebookIcon size={32} round />
        </FacebookShareButton>
        <TwitterShareButton url={shareUrl} title={title}>
          <TwitterIcon size={32} round />
        </TwitterShareButton>
        <WhatsappShareButton url={shareUrl} title={title}>
          <WhatsappIcon size={32} round />
        </WhatsappShareButton>
        <EmailShareButton url={shareUrl} subject={title} body="Check this out:">
          <EmailIcon size={32} round />
        </EmailShareButton>
        <RedditShareButton url={shareUrl} title={title}>
          <RedditIcon size={32} round />
        </RedditShareButton>
        <LinkedinShareButton url={shareUrl} title={title}>
          <LinkedinIcon size={32} round />
        </LinkedinShareButton>
        <TelegramShareButton url={shareUrl} title={title}>
          <TelegramIcon size={32} round />
        </TelegramShareButton>
      </Box>

      <Box px={3}>
        <Typography sx={{ textAlign: 'center', pb: 2 }}>or share with link</Typography>
        <TextField
          fullWidth
          variant="outlined"
          value={shareUrl}
          InputProps={{
            readOnly: true,
            endAdornment: (
              <Button onClick={handleCopyLink}>
                <Iconify icon="eva:copy-fill" />
              </Button>
            ),
          }}
        />
      </Box>

      <DialogActions sx={{ justifyContent: 'space-between' }}>
        
        {
         onCopyLink && (
          <Button startIcon={<Iconify icon="eva:link-2-fill" />} onClick={handleCopyLink}>
            {isChatShare ? 'Copy content' : 'Copy'}
          </Button>
        )}

        {onClose && (
          <Button variant="outlined" color="inherit" onClick={onClose}>
            Close
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
