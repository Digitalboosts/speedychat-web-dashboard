import { useState, useCallback, useEffect } from 'react';
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import MenuList from '@mui/material/MenuList';
import MenuItem from '@mui/material/MenuItem';
import ButtonBase from '@mui/material/ButtonBase';
import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';
import { usePopover, CustomPopover } from 'src/components/custom-popover';
import { IconButton } from '@mui/material';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  getScratchCard,
  walletBalance,
  walletTransactionHistory,
} from 'src/redux/authReducer/action';
import { AnimatePresence, LazyMotion, domAnimation, m } from 'framer-motion';
import { useBoolean } from 'src/hooks/use-boolean';
import { FileManagerNewFolderDialog } from 'src/sections/file-manager/file-manager-new-folder-dialog';
import { SubscriptionModal } from 'src/components/subscriptionModal/subscriptionModal';
import { useRouter } from 'src/routes/hooks';
import { logger } from 'src/utils/logger';

// ----------------------------------------------------------------------

export function WorkspacesPopover({ data = [], sx, ...other }) {
  const navigate = useNavigate();
  const popover = usePopover();
  const { token, account, activeSubscription } = useSelector((store) => store.AuthReducer);
  const dispatch = useDispatch();
  const newFolder = useBoolean();
  const [folderName, setFolderName] = useState('');
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);

  // logger.log('newFolder:', newFolder);

  const mediaQuery = 'sm';
    const router = useRouter();
  

  const [workspace, setWorkspace] = useState(data[0]);
  const [deductions, setDeductions] = useState([]);

  // To track previous account value
  const [previousAccount, setPreviousAccount] = useState(null);

  const handleCreditChange = (change) => {
    const newDeduction = { id: Date.now(), amount: change };

    setDeductions((prev) => [...prev, newDeduction]);

    // Remove the deduction effect after it animates out
    setTimeout(() => {
      setDeductions((prev) => prev.filter((item) => item.id !== newDeduction.id));
    }, 1000); // Adjust timing to match animation duration
  };

  useEffect(() => {
    // logger.log("Checking:", account);

    // Condition to check if the account has been initialized
    if (previousAccount !== null) {
      const change = account - previousAccount;

      if (change !== 0) {
        handleCreditChange(change);
      }
    }

    // Update previous account state
    setPreviousAccount(account);
  }, [account, previousAccount]);

  const handleChangeWorkspace = useCallback(
    (newValue) => {
      setWorkspace(newValue);
      popover.onClose();
    },
    [popover]
  );

  const handleTransaction = () => {
    navigate('/user-profile', { state: { insufficientFunds: false } });
  };

  const handleTopup = () => {
    logger.log('activele:', activeSubscription);

    if (!activeSubscription?.is_active) {
      setIsSubscriptionModalOpen(true);
    } else {
      newFolder.onTrue();
    }
  };

  // const handleTopup = () => {
  //   navigate('/user-profile', { state: { insufficientFunds: true } });
  // };
  useEffect(() => {
    dispatch(walletBalance(token));
    dispatch(walletTransactionHistory(token));
    dispatch(getScratchCard(token));
  }, [dispatch, token]);

  const handleChangeFolderName = useCallback((event) => {
    setFolderName(event.target.value);
  }, []);

  return (
    <>
      <ButtonBase
        disableRipple
        onClick={popover.onOpen}
        sx={{
          py: 0.5,
          gap: { xs: 0.5, [mediaQuery]: 1 },
          ...sx,
        }}
        {...other}
      >
        <IconButton size="small">
          <Iconify icon="ph:coins-fill" width={30} color="#FFAB00" />
        </IconButton>

        <Box
          component="span"
          sx={{
            typography: 'subtitle2',
            display: { xs: 'none', [mediaQuery]: 'inline-flex' },
          }}
        >
          {workspace?.name}
        </Box>

        <Label
          color={workspace?.plan === 'Free' ? 'default' : 'info'}
          sx={{
            height: 22,
            display: { xs: 'none', [mediaQuery]: 'inline-flex' },
          }}
        >
          {account}
        </Label>

        {/* ------------------------------------------ */}
        <LazyMotion features={domAnimation}>
          <div>
            <div style={{ position: 'relative', left: '-50px', height: '50px', width: '50px' }}>
              <AnimatePresence>
                {deductions.map((deduction) => (
                  <m.div
                    key={deduction.id}
                    initial={{ opacity: 1, y: 0 }}
                    animate={{ opacity: 0, y: -30 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 2 }}
                    style={{
                      position: 'absolute',
                      color: deduction.amount < 0 ? 'red' : 'green',
                      fontSize: '16px',
                      fontWeight: 'bold',
                      left: '50%',
                      transform: 'translateX(-50%)',
                    }}
                  >
                    {deduction.amount > 0 ? `+${deduction.amount}` : deduction.amount}
                  </m.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </LazyMotion>
        {/* ------------------------------------------ */}

        <Iconify width={16} icon="carbon:chevron-sort" sx={{ color: 'text.disabled' }} />
      </ButtonBase>

      <CustomPopover
        open={popover.open}
        anchorEl={popover.anchorEl}
        onClose={popover.onClose}
        slotProps={{ arrow: { placement: 'top-left' } }}
      >
        <MenuList sx={{ display: 'flex', flexDirection: 'row', width: '100%', gap: '10px' }}>
          <div style={{ flexGrow: 1 }}>
            <MenuItem
              sx={{
                height: 48,
                flexGrow: 1,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: '#000',
                color: '#ffffff',
                borderRadius: 1,
                '&:hover': {
                  backgroundColor: 'grey',
                },
                padding: '0 16px',
              }}
              onClick={handleTransaction}
            >
              Transactions
            </MenuItem>
          </div>

          <div style={{ flexGrow: 1 }}>
            <MenuItem
              sx={{
                height: 48,
                flexGrow: 1,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: '#FFAB00',
                color: '#000',
                borderRadius: 1,
                '&:hover': {
                  backgroundColor: '#e0e0e0',
                },
                padding: '0 16px',
              }}
              onClick={handleTopup}
              // onClick={newFolder.onTrue()}
            >
              Add Credits
            </MenuItem>
          </div>
          <div style={{ flexGrow: 1 }}>
            <MenuItem
              sx={{
                height: 48,
                flexGrow: 1,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: '#42ccb4',
                color: '#fff',
                borderRadius: 1,
                '&:hover': {
                  backgroundColor: '#e0e0e0',
                },
                padding: '0 16px',
              }}
              onClick={() => router.push('/pricing')}
            >
              Pricing
            </MenuItem>
          </div>
        </MenuList>
        <FileManagerNewFolderDialog
          open={newFolder.value}
          onClose={newFolder.onFalse}
          title="Top Up Credits"
          onCreate={() => {
            newFolder.onFalse();
            setFolderName('');
            // logger.info('CREATE NEW FOLDER', folderName);
          }}
          folderName={folderName}
          onChangeFolderName={handleChangeFolderName}
          credit
        />
      </CustomPopover>

      <SubscriptionModal
        isSubscriptionModalOpen={isSubscriptionModalOpen}
        setIsSubscriptionModalOpen={setIsSubscriptionModalOpen}
      />
    </>
  );
}
