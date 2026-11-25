import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { styled, useTheme } from '@mui/material/styles';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';
import logo from '/logo/white-logo.webp';

import { Logo } from 'src/components/logo';

import { HeaderSection } from './header-section';
import { Searchbar } from '../components/searchbar';
import { MenuButton } from '../components/menu-button';
import { SignInButton } from '../components/sign-in-button';
import { AccountDrawer } from '../components/account-drawer';
import { SettingsButton } from '../components/settings-button';
import { LanguagePopover } from '../components/language-popover';
import { ContactsPopover } from '../components/contacts-popover';
import { WorkspacesPopover } from '../components/workspaces-popover';
import { NotificationsDrawer } from '../components/notifications-drawer';
import { useLocation } from 'react-router';
import { useSelector } from 'react-redux';
import { useMediaQuery } from '@mui/material';
import { Link } from 'react-router-dom';
import AuthModal from 'src/components/authModal/authModal';
import { useState } from 'react';
import ProgressDrawer from '../components/progress-drawer';
import { logger } from 'src/utils/logger';

// ----------------------------------------------------------------------

const StyledDivider = styled('span')(({ theme }) => ({
  width: 1,
  height: 10,
  flexShrink: 0,
  display: 'none',
  position: 'relative',
  alignItems: 'center',
  flexDirection: 'column',
  marginLeft: theme.spacing(2.5),
  marginRight: theme.spacing(2.5),
  backgroundColor: 'currentColor',
  color: theme.vars.palette.divider,
  '&::before, &::after': {
    top: -5,
    width: 3,
    height: 3,
    content: '""',
    flexShrink: 0,
    borderRadius: '50%',
    position: 'absolute',
    backgroundColor: 'currentColor',
  },
  '&::after': { bottom: -5, top: 'auto' },
}));

// ----------------------------------------------------------------------

export function HeaderBase({
  sx,
  data,
  slots,
  slotProps,
  onOpenNav,
  layoutQuery,

  slotsDisplay: {
    signIn = true,
    account = true,
    helpLink = true,
    settings = true,
    purchase = true,
    contacts = true,
    searchbar = true,
    workspaces = true,
    menuButton = true,
    localization = true,
    notifications = true,
  } = {},

  ...other
}) {
  const theme = useTheme();
  const location = useLocation();
  const isHomeOrDashboard = location.pathname == '/auth/jwt/sign-in';
  const isSignup = location.pathname == '/auth/jwt/sign-up';
  const isSignin = location.pathname == '/auth/jwt/sign-in';
  const isPrivacyPolicy = location.pathname == '/privacy-policy';
  const isPricing = location.pathname == '/pricing';
  const isAboutUs = location.pathname == '/terms-and-conditions';
  const shouldShowImage = isSignup || isSignin || isPrivacyPolicy || isAboutUs || isPricing;
  const [authModalVisible, setAuthModalVisible] = useState(false);
  const { isAuth } = useSelector((store) => store.AuthReducer);
  // logger.log('isAuth', isAuth)
  const isMobile = useMediaQuery('(max-width:600px)');


  return (
    <HeaderSection
      sx={sx}
      layoutQuery={layoutQuery}
      slots={{
        ...slots,
        leftAreaStart: slots?.leftAreaStart,
        leftArea: (
          <>
            {slots?.leftAreaStart}

            {/* -- Menu button -- */}
            {menuButton && (
              <MenuButton
                data-slot="menu-button"
                onClick={onOpenNav}
                sx={{
                  mr: 1,
                  ml: -1,
                  [theme.breakpoints.up(layoutQuery)]: { display: 'none' },
                }}
              />
            )}

            {/* -- Logo -- */}
            {/* <Logo data-slot="logo" /> */}
            {shouldShowImage && (
              <Link to="/">
                <img src={logo} alt="Logo" style={{ width: '200px', objectFit: 'cover' }} />
              </Link>
            )}

            {/* -- Divider -- */}
            <StyledDivider data-slot="divider" />

            {!isAuth && !isMobile && <SignInButton setAuthModalVisible={setAuthModalVisible} />}

            {/* -- Workspace popover -- */}
            {workspaces && isAuth && (
              <WorkspacesPopover data-slot="workspaces" data={data?.workspaces} />
            )}

            {slots?.leftAreaEnd}
          </>
        ),
        rightArea: (
          <>
            {slots?.rightAreaStart}

            <Box
              data-area="right"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: { xs: 1, sm: 1.5 },
              }}
            >
              {/* -- Searchbar -- */}
              {searchbar && <Searchbar data-slot="searchbar" data={data?.nav} />}

              {/* -- Language popover -- */}
              {/* {localization && <LanguagePopover data-slot="localization" data={data?.langs} />} */}

              {/* -- Notifications popover -- */}
              {/* {notifications && (
                <NotificationsDrawer data-slot="notifications" data={data?.notifications} />
              )} */}

              {/* -- Contacts popover -- */}
              {/* {contacts && <ContactsPopover data-slot="contacts" data={data?.contacts} />} */}

              {/* -- Settings button -- */}
              {settings && <SettingsButton data-slot="settings" />}

              {/* -- Account drawer -- */}
              {account && <AccountDrawer data-slot="account" data={data?.account} />}
              
              {/* <Box sx={{ display: 'flex', alignItems: 'center', marginLeft: '10px' }}> */}
                <ProgressDrawer />
              {/* </Box> */}
              {/* -- Sign in button -- */}

              {/* {!isAuth && !isMobile && <SignInButton />} */}

              {/* -- Purchase button -- */}
              {purchase && (
                isAuth ? (
                  <Link to="/">
                    <Button
                      data-slot="purchase"
                      variant="contained"
                      rel="noopener"
                      sx={{
                        display: 'none',
                        [theme.breakpoints.up(layoutQuery)]: {
                          display: 'inline-flex',
                        },
                      }}
                    >
                      Go to Dashboard
                    </Button>
                  </Link>
                ) : (
                  <Button
                    data-slot="purchase"
                    variant="contained"
                    rel="noopener"
                    onClick={() => setAuthModalVisible(true)}
                    sx={{
                      display: 'none',
                      [theme.breakpoints.up(layoutQuery)]: {
                        display: 'inline-flex',
                      },
                    }}
                  >
                    Create account
                  </Button>
                )
              )}

            </Box>

            <AuthModal
              heading="Login to continue"
              description="Log in or sign up to access premium tools, file chat, AI Assistant, and more"
              isAuth={isAuth}
              visible={authModalVisible}
              onClose={() => setAuthModalVisible(false)}
              setAuthModalVisible={setAuthModalVisible} // Explicitly pass it here
            />

            {slots?.rightAreaEnd}
          </>
        ),
      }}
      slotProps={slotProps}
      {...other}
    />
  );
}
