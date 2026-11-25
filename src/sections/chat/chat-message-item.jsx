import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import { Iconify } from 'src/components/iconify';
import { useMockedUser } from 'src/auth/hooks';
import { useMessage } from './hooks/use-message';

export function ChatMessageItem({ message, participants, onOpenLightbox }) {
  const { user } = useMockedUser();
  const { me, senderDetails, hasImage } = useMessage({
    message,
    participants,
    currentUserId: `${user?.id}`,
  });

  const { firstName, avatarUrl } = senderDetails;
  const { question, answere } = message;

  const renderQuestion = (
    <Stack
      sx={{
        p: 1.5,
        minWidth: 48,
        maxWidth: 700,
        borderRadius: 1,
        typography: 'body1',
        bgcolor: 'background.neutral',
        fontWeight: 'bold',
      }}
    >
      {question}
    </Stack>
  );

  const renderAnswer = (
    <Stack
      sx={{
        p: 1.5,
        minWidth: 48,
        maxWidth: 700,
        borderRadius: 1,
        typography: 'body2',
        bgcolor: 'grey.200',
        ...(me && { color: 'grey.800', bgcolor: 'primary.lighter' }),
        ...(hasImage && { p: 0, bgcolor: 'transparent' }),
      }}
    >
      {hasImage ? (
        <Box
          component="img"
          alt="attachment"
          src={answere}
          onClick={() => onOpenLightbox(answere)}
          sx={{
            width: 400,
            height: 'auto',
            borderRadius: 1.5,
            cursor: 'pointer',
            objectFit: 'cover',
            aspectRatio: '16/11',
            '&:hover': { opacity: 0.9 },
          }}
        />
      ) : (
        <Box
          component="div"
          dangerouslySetInnerHTML={{ __html: answere }}
          sx={{ whiteSpace: 'pre-wrap' }}
        />
      )}
    </Stack>
  );

  const renderActions = (
    <Stack
      direction="row"
      className="message-actions"
      sx={{
        pt: 0.5,
        left: 0,
        opacity: 0,
        top: '100%',
        position: 'absolute',
        transition: (theme) =>
          theme.transitions.create(['opacity'], { duration: theme.transitions.duration.shorter }),
        ...(me && { right: 0, left: 'unset' }),
      }}
    >
      <IconButton size="small">
        <Iconify icon="eva:refresh-outline" width={16} /> {/* Regenerate icon */}
      </IconButton>

      <IconButton size="small">
        <Iconify icon="eva:copy-outline" width={16} /> {/* Copy icon */}
      </IconButton>

      <IconButton size="small">
        <Iconify icon="eva:share-outline" width={16} /> {/* Share icon */}
      </IconButton>

      <IconButton size="small">
        <Iconify icon="eva:edit-outline" width={16} /> {/* Humanize icon */}
      </IconButton>
    </Stack>
  );

  return (
    <Stack sx={{ mb: 5 }}>
      <Stack direction="row" justifyContent="flex-end">
        {renderQuestion}
      </Stack>
      <Stack
        direction="row"
        justifyContent="flex-start"
        sx={{ position: 'relative', '&:hover': { '& .message-actions': { opacity: 1 } } }}
      >
        {renderAnswer}
        {renderActions}
      </Stack>
    </Stack>
  );
}
