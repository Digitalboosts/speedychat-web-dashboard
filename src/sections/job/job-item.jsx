import Link from '@mui/material/Link';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import ListItemText from '@mui/material/ListItemText';

import { RouterLink } from 'src/routes/components';

import { Iconify } from 'src/components/iconify';
import { usePopover } from 'src/components/custom-popover';
import { logger } from 'src/utils/logger';

// ----------------------------------------------------------------------

export function JobItem({ job, des, onView, onEdit, onDelete, freeTools }) {
  const popover = usePopover();
  // logger.log('jobsss', job);
  return (
    <Link
      component={RouterLink}
      target={freeTools ? '_blank' : '_self'}
      href={freeTools ? `https://speedychat.io${job?.slug}` : `${job?.slug}`}
      color="inherit"
    >
      <Card style={{ height: '30vh' }}>
        <IconButton onClick={popover.onOpen} sx={{ position: 'absolute', top: 8, right: 8 }}>
          {/* <Iconify icon="eva:more-vertical-fill" /> */}
        </IconButton>

        <Stack sx={{ p: 3, pb: 2 }}>
          <Avatar
            alt={job.name}
            src={job.icon}
            variant="rounded"
            sx={{ width: 48, height: 48, mb: 2 }}
          />
          <ListItemText
            sx={{ mb: 1 }}
            primary={<div>{job.name}</div>}
            secondary={`${job.desc || des}`}
            primaryTypographyProps={{ typography: 'h5' }}
            secondaryTypographyProps={{
              mt: 1,
              component: 'span',
              typography: 'caption',
              color: 'text.disabled',
            }}
          />
        </Stack>
      </Card>
    </Link>
  );
}