import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import { useTheme } from '@mui/material/styles';
import ListItemText from '@mui/material/ListItemText';
import { varAlpha, bgGradient } from 'src/theme/styles';
import { useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import { updateProfile, getUser } from 'src/redux/authReducer/action';

// ----------------------------------------------------------------------

export function ProfileCover({ name, avatarUrl, email, coverUrl, setIsProfile }) {
  const theme = useTheme();
  const dispatch = useDispatch();
  const fileRef = useRef(null);
  const { token, user } = useSelector((store) => store.AuthReducer);
  const [localAvatar, setLocalAvatar] = useState(avatarUrl || '');
  const [uploading, setUploading] = useState(false);

  const handleAvatarClick = () => {
    if (fileRef.current) fileRef.current.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    // preview immediately
    try {
      const objectUrl = URL.createObjectURL(file);
      setLocalAvatar(objectUrl);

      // prepare form data and call updateProfile
      setUploading(true);
      const formData = new FormData();
      formData.append('profile_image', file, file.name);

      const payload = { formData, id: user?.id, token: token?.access };
      const res = await dispatch(updateProfile(payload));
      if (res) {
        toast.success(res.msg || 'Profile updated');
        // refresh user data
        try {
          await dispatch(getUser(token.access));
        } catch (err) {
          // ignore
        }
      }
    } catch (err) {
      console.error('Avatar upload failed', err);
      toast.error('Failed to upload avatar');
    } finally {
      setUploading(false);
    }
  };

  return (
    <Box
      sx={{
        ...bgGradient({
          color: `0deg, ${varAlpha(theme.vars.palette.primary.darkerChannel, 0.8)}, ${varAlpha(theme.vars.palette.primary.darkerChannel, 0.8)}`,
          imgUrl: coverUrl,
        }),
        height: 1,
        color: 'common.white',
      }}
    >
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        sx={{
          left: { md: 24 },
          bottom: { md: 24 },
          zIndex: { md: 10 },
          pt: { xs: 6, md: 0 },
          position: { md: 'absolute' },
        }}
      >
        <input
          ref={fileRef}
          accept="image/*"
          style={{ display: 'none' }}
          type="file"
          onChange={handleFileChange}
        />

        <Avatar
          alt={name}
          src={localAvatar || avatarUrl}
          sx={{
            mx: 'auto',
            width: { xs: 64, md: 128 },
            height: { xs: 64, md: 128 },
            border: `solid 2px ${theme.vars.palette.common.white}`,
            cursor: 'pointer',
            opacity: uploading ? 0.7 : 1,
          }}
          onClick={handleAvatarClick}
        >
          {(!localAvatar && !avatarUrl) && name?.charAt(0).toUpperCase()}
        </Avatar>

        <ListItemText
          sx={{ mt: 3, ml: { md: 3 }, textAlign: { xs: 'center', md: 'unset' } }}
          primary={name}
          secondary={email}
          primaryTypographyProps={{ typography: 'h4' }}
          secondaryTypographyProps={{
            mt: 0.5,
            color: 'inherit',
            component: 'span',
            typography: 'body2',
            sx: { opacity: 0.48 },
          }}
        />
      </Stack>
    </Box>
  );
}
