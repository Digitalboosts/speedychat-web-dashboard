import Button from '@mui/material/Button';

import { RouterLink } from 'src/routes/components';

import { CONFIG } from 'src/config-global';



// ----------------------------------------------------------------------

  export function SignInButton({ setAuthModalVisible, sx, ...other }) {
  return (
    <Button
    onClick={()=>setAuthModalVisible(true)}
      // component={RouterLink}
      // href={CONFIG.auth.redirectPath}
      variant="outlined"
      sx={sx}
      color='primary'
      {...other}
    >
      Get Started
    </Button>
  );
}
