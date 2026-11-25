/* eslint-disable perfectionist/sort-imports */
import { toast } from 'sonner';
import ScratchCard from 'react-scratchcard-v2';
import { useDispatch, useSelector } from 'react-redux';
import { useRef, useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Card from '@mui/material/Card';
import Link from '@mui/material/Link';
import Tabs from '@mui/material/Tabs';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Unstable_Grid2';
// import Typography from '@mui/material/Typography';
import CardHeader from '@mui/material/CardHeader';
import dayjs from 'dayjs';

import {
  updateProfile,
  walletBalance,
  postScratchCardRedeem,
  walletTransactionHistory,
  getUser,
  getScratchCard,
  deleteFeedbackData,
  deleteAccount,
  postScratchCardScratched,
  logoutAction,
} from 'src/redux/authReducer/action';
// eslint-disable-next-line import/order
import creditBg from '../../assets/image/credits.jpg';
import foreGroundImg from '../../assets/image/scratch.webp';
import logoIcon from '../../assets/image/logo_Icon.webp';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import CardMembershipOutlinedIcon from '@mui/icons-material/CardMembershipOutlined';

import { useTabs } from 'src/hooks/use-tabs';
import { Iconify } from 'src/components/iconify';
import { useBoolean } from 'src/hooks/use-boolean';
// eslint-disable-next-line import/order
import { FileManagerNewFolderDialog } from '../file-manager/file-manager-new-folder-dialog';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined';
import HistoryOutlinedIcon from '@mui/icons-material/HistoryOutlined';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import axios from 'axios';
import { AppWelcome } from '../overview/app/app-welcome';
import SeoIllustration from 'src/assets/illustrations/seo-illustration';
import { FileManagerShareDialog } from '../file-manager/file-manager-share-dialog';
import {
  Avatar,
  Checkbox,
  DialogTitle,
  FormControl,
  FormControlLabel,
  IconButton,
  InputLabel,
  MenuItem,
  Modal,
  Select,
  TextField,
  Tooltip,
} from '@mui/material';
import { useLocation, useParams } from 'react-router';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import { useRouter } from 'src/routes/hooks';
import { set } from 'nprogress';
import { idText } from 'typescript';
import { copy } from 'stylis';
import { Field, Form } from 'src/components/hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { signOut } from 'firebase/auth';
import { useAuthContext } from 'src/auth/hooks';
import useFormatDate from 'src/hooks/useFormatDate';
import { SubscriptionModal } from 'src/components/subscriptionModal/subscriptionModal';
import { logger } from 'src/utils/logger';

// const {token} = useSelector((store) => store.AuthReducer);
// import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
const API_KEY = import.meta.env.VITE_API_BASE_URL;
const referral_base_url = import.meta.env.referral_base_url;

const TABS = [
  {
    value: 'one',
    icon: <Iconify icon="streamline:graph-arrow-increase-solid" width={24} />,
    label: 'Credit Added',
  },
  {
    value: 'two',
    icon: <Iconify icon="streamline:graph-arrow-decrease-solid" width={24} />,
    label: 'Credit Spent',
  },
  { value: 'three', icon: <Iconify icon="solar:share-bold" width={24} />, label: 'Refer & Earn' },
  {
    value: 'four',
    icon: <Iconify icon="material-symbols:trophy" width={24} />,
    label: 'Rewards Earned',
  },
];

const RewardDetails = ({ type, details, howToRedeem, termsAndConditions }) => {
  return (
    <div style={{ maxHeight: '400px', margin: '20px 0' }}>
      {type == 'cashback' ? (
        <Accordion>
          <AccordionSummary>
            <Typography>Details</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <li>Rewarded for making wallet topup</li>
          </AccordionDetails>
        </Accordion>
      ) : (
        <>
          <Accordion>
            <AccordionSummary>
              <Typography>Details</Typography>
            </AccordionSummary>
            <AccordionDetails>
              {details.items.map((item) => (
                <li>{item}</li>
              ))}
            </AccordionDetails>
          </Accordion>
          <Accordion>
            <AccordionSummary>
              <Typography>Details</Typography>
            </AccordionSummary>
            <AccordionDetails>
              {details.items.map((item) => (
                <li>{item}</li>
              ))}
            </AccordionDetails>
          </Accordion>
          <Accordion>
            <AccordionSummary>
              <Typography>How To Redeem</Typography>
            </AccordionSummary>
            <AccordionDetails>
              {howToRedeem.items.map((item) => (
                <li>{item}</li>
              ))}
            </AccordionDetails>
          </Accordion>
          <Accordion>
            <AccordionSummary>
              <Typography>Terms And Conditions</Typography>
            </AccordionSummary>
            <AccordionDetails>
              {termsAndConditions.items.map((item) => (
                <li>{item}</li>
              ))}
            </AccordionDetails>
          </Accordion>
        </>
      )}
    </div>
  );
};

export function ProfileHome({ info, posts, isProfile }) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [totalRewards, setTotalRewards] = useState(0);
  const dispatch = useDispatch();
  const fileRef = useRef(null);
  const { token, activeSubscription } = useSelector((store) => store.AuthReducer);
  const {
    user,
    transactionHistory,
    account,
    scratchCards: scratchCardsRaw,
    allMessage,
    referal,
  } = useSelector((store) => store.AuthReducer);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { checkUserSession } = useAuthContext();
  const scratchCards = Array.isArray(scratchCardsRaw) ? scratchCardsRaw : []; // Ensure scratchCards is an array
  const location = useLocation();
  const { insufficientFunds } = location.state || {}; // Extract the state
  const { id } = useParams();
  const newFolder = useBoolean();
  const dialog = useBoolean();
  const [country, setCountry] = useState(null);
  const [error, setError] = useState(null);
  const [referralHistory, setReferralHistory] = useState([]);
  const [folderName, setFolderName] = useState('');
  const [selectedTab, setSelectedTab] = useState('one');
  const [isScratched, setIsScratched] = useState(false); // Add state for isScratched
  const [modalData, setModalData] = useState({});
  const [shareModal, setShareModal] = useState(false);
  const [file, setFile] = useState(null);
  const [disable, setDisable] = useState(true);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [creditInfo, setCreditInfo] = useState(false);
  const reward_balance = useSelector((store) => store.AuthReducer.reward_balance);
  logger.log('reward_balance:', reward_balance);


   const signUpBonus = allMessage
    .filter((tool) => tool.tool_name === 'SignUpBonusAllow')
    .map((tool) => tool.price)[0];

       const referralBonus = allMessage
    .filter((tool) => tool.tool_name === 'ReferralBonusAllow')
    .map((tool) => tool.price)[0];


  const [formData, setFormData] = useState({
    profileImage: null,
    city: user.city || '',
    dob: user.dob || '',
    gender: user.gender || '',
    phone: user.phone || '',
  });
  const [formValues, setFormValues] = useState({
    satisfaction_level: '',
    delete_reason: '',
    likelihood_to_recommend: '',
    issues_faced: '',
    suggested_improvements: '',
    ease_of_use_rating: '',
    customer_support_rating: '',
    usage_frequency: '',
    additional_comments: '',
    consent: false,
  });
  const [deleteBox, setDeleteBox] = useState(false);
  const router = useRouter();
  const methodsProfile = useForm({});

  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);

  // When user clicks add credit but no active subscription

  const handleAddCredit = () => {
    logger.log('activele:', activeSubscription);

    if (!activeSubscription?.is_active) {
      setIsSubscriptionModalOpen(true);
    } else {
      newFolder.onTrue();
    }
  };

  // logger.log('transactionHistory:', transactionHistory);

  // Inside your component
  useEffect(() => {
    if (insufficientFunds) {
      newFolder.onTrue(); // Call the onTrue function if insufficientFunds is true
    } else {
      newFolder.onFalse(); // Call the onFalse function if insufficientFunds is false
    }
  }, [insufficientFunds]);
  // logger.log('dob:', formData.dob);
  // Get Location By GeoLocation------------------------------------------------
  // useEffect(() => {
  //   if (navigator.geolocation) {
  //     navigator.geolocation.getCurrentPosition(
  //       (position) => {
  //         logger.log('Latitude:', position.coords.latitude);
  //         logger.log('Longitude:', position.coords.longitude);
  //       },
  //       (error) => {
  //         logger.error('Error getting location:', error);
  //       }
  //     );
  //   } else {
  //     logger.error('Geolocation is not supported by this browser.');
  //   }
  // }, []);

  // Get Location By ipinfo.io------------------------------------------------

  // useEffect(() => {
  //   const getCountryByIP = async () => {
  //     try {
  //       const response = await axios.get('https://ipinfo.io', {
  //         params: {
  //           token: 'b59ff152ab9081', // Replace with your ipinfo.io API key
  //         },
  //       });
  //       logger.log("response:",response)
  //       const res = response.data;
  //       setCountry(res);
  //     } catch (error) {
  //       logger.error('Error getting country by IP:', error);
  //       setError('Failed to retrieve country information');
  //     }
  //   };

  //   getCountryByIP();
  // }, []);

  // Get Location By GeoJS------------------------------------------------

  useEffect(() => {
    const getCountryByGeoJS = async () => {
      try {
        const response = await axios.get('https://get.geojs.io/v1/ip/geo.json');
        // logger.log('response:', response);
        const { country } = response.data;
        setCountry(country);
      } catch (error) {
        // logger.error('Error getting country by GeoJS:', error);
        setError('Failed to retrieve country information');
      }
    };

    getCountryByGeoJS();
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormValues({
      ...formValues,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const access_token = localStorage.getItem('jwt_access_token');

  const handleDeleteSubmit = async () => {
    if (formValues.consent) {
      setIsSubmitting(true);
      // logger.log('Form Values:', formValues);
      try {
        const response = await dispatch(deleteFeedbackData(formValues, access_token));

        // logger.log("response2", response)
        toast.success(response.msg);
        // const responseData = await response.json();
        // logger.log('API response:', responseData);
        // Handle successful response here
        dialog.onFalse();
        setDeleteBox(true);
      } catch (error) {
        // logger.error('API error:', error);
        // Handle error response here
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleLogout = useCallback(async () => {
    dispatch(logoutAction());
    // await signOut();
    // await checkUserSession?.();
  }, []);

  const handleDeleteAccount = async () => {
    handleLogout();
    setIsSubmitting(true);
    try {
      const response = await dispatch(deleteAccount(access_token));

      // logger.log('response2', response);
      setIsSubmitting(false);
      setDeleteBox(false);
      toast.success(response.message);
      localStorage.removeItem('jwt_access_token');
      if (response.message === 'User Successfully Deleted') {
        // Redirect to login page
        // Refresh the router
        // router.push('/login');
        router.refresh();
      }
    } catch (error) {
      // logger.error('API error:', error);
      setDeleteBox(false);
      // Handle error response here
    } finally {
      setIsSubmitting(false);
      setDeleteBox(false);
    }
    setDeleteBox(false);
  };

  // logger.log('formData', formData);
  useEffect(() => {
    if (id === 'refer-and-earn') {
      setSelectedTab('three');
    } else {
      setSelectedTab('one');
    }
  }, [id]);

  useEffect(() => {
    setOpen(isProfile);
  }, [isProfile]);

  const calculateTotalRewards = () => {
    if (Array.isArray(scratchCards) && scratchCards.length > 0) {
      return scratchCards.reduce((acc, card) => {
        if (card.status === 'Redeemed') {
          if (card.card_type === 'cashback') {
            const cardValue = Number(card.value) || 0; // Ensure value is a number
            return acc + cardValue;
          } else if (card.card_type === 'sponsored') {
            const cardValue = Number(card.card_value) || 0; // Ensure card_value is a number
            return acc + cardValue;
          }
        }
        return acc;
      }, 0);
    } else {
      return 0; // Return 0 if scratchCards is not an array or is empty
    }
  };

  useEffect(() => {
    if (Array.isArray(scratchCards)) {
      const total = calculateTotalRewards();
      setTotalRewards(total);
    } else {
      // Handle the case where scratchCards is a string message
      // logger.log('ScratchCard message:', scratchCards);
      setTotalRewards(0); // or any appropriate value based on your requirement
    }
  }, [scratchCards]);

  const handlePreviewOpen = (reward) => {
    if (reward.card_type !== 'null') {
      setPreviewOpen(true);
      setModalData(reward);
    } else {
      toast.warning('Better luck next time');
    }
  };
  const handlePreviewClose = () => {
    setPreviewOpen(false);
  };
  const handleCheckRewardsClick = () => {
    setSelectedTab('four');
  };
  const handleDeleteClick = () => {
    setDeleteModalOpen(true);
  };
  const TAB_DATA = {
    one: transactionHistory
      .filter((transaction) => transaction.transaction_type === 'credited to')
      .map((transaction) => ({
        id: transaction.transaction_id,
        author: { name: transaction.reason, avatarUrl: '' }, // Add avatarUrl if available
        message: `+ ${transaction.amount}`,
        createdAt: transaction.timestamp,
        invoiceBlob: transaction.invoiceBlob,
        transaction_type: transaction.transaction_type
      })),
    two: transactionHistory
      .filter((transaction) => transaction.transaction_type === 'Debited from')
      .map((transaction) => ({
        id: transaction.transaction_id,
        author: { name: transaction.reason, avatarUrl: '' }, // Add avatarUrl if available
        message: `${transaction.amount}`,
        createdAt: transaction.timestamp,
      })),
    three: referralHistory,
    four: scratchCards,
  };

  useEffect(() => {
    dispatch(walletBalance(token));
    dispatch(walletTransactionHistory(token));
    dispatch(getScratchCard(token));
    dispatch(getUser(token.access));
    fetchReferralHistory();
  }, [dispatch, token]);

  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
  };

  const handleAttach = () => {
    if (fileRef.current) {
      fileRef.current.click();
    }
  };

  const handleScratchOnComplete = (id) => {
    setIsScratched(true);
    // logger.log('isScratchedId:', id);
    try {
      // logger.log('isScratchedIdInside:', id);
      dispatch(postScratchCardScratched(id));
      // logger.log('isScratchedIdInsideAfter:', id);
      toast.success('Congratulation');
      dispatch(getScratchCard(token));
    } catch (err) {
      // logger.log('Error posting Srcatch Card Status:', err);
    }
  };

  const handleRedeem = async (id) => {
    try {
      const res = await dispatch(postScratchCardRedeem(id));
      toast.success('Coupon Redeemed Successfuly');
      handlePreviewClose();
      dispatch(getScratchCard(token));
      dispatch(walletBalance(token));
      dispatch(walletTransactionHistory(token));
    } catch (error) {
      // logger.log(error);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };
    return date.toLocaleDateString('en-US', options);
  };

  const fetchReferralHistory = async () => {
    try {
      const response = await axios.get(
        `${API_KEY}refferalhistory/?referral_code=${user.referral_code}`,
        {
          headers: {
            Authorization: `Bearer ${token.access}`,
          },
        }
      );
      setReferralHistory(response.data.data);
    } catch (err) {
      if (err.response.status == 401) {
        try {
          const newToken = await refreshToken();
          const response = await axios.get(
            `${API_KEY}refferalhistory/?referral_code=${user.referral_code}`,
            {
              headers: {
                Authorization: `Bearer ${newToken.access}`,
              },
            }
          );
          setReferralHistory(response.data.data);
        } catch (error) {
          // handleLogout();
        }
      }
    }
  };

  // const sendMessage = async (phone) => {
  //   try {
  //     if (navigator.share) {
  //       await navigator.share({
  //         title: 'title',
  //         text: "Recharge your wallet now and unlock exclusive perks, instant gratification, and endless possibilities! Don't miss out—boost your fun today! 🚀💰",
  //       });
  //       // toast.success('Message shared successfully!');
  //     } else {
  //       toast.error('Share not supported on this browser.');
  //     }
  //   } catch (error) {
  //     toast.error('Failed to share the message.');
  //   }
  // };

  const handleCopy = useCallback(() => {
    toast.success('Copied!');
    copy('hello');
  }, []);

  const handleChangeFolderName = useCallback((event) => {
    setFolderName(event.target.value);
  }, []);

  // UPDATE PROFILE

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   logger.log("name:",name)
  //   logger.log("value:",value)
  //   setFormData({ ...formData, [name]: value, phone: name === "phone" ? value : formData.phone });
  //   setDisable(false);
  // };
  const handleChange = (e) => {
    let name, value;

    // Check if e.target exists (native event) or use e directly (custom event)
    if (e?.target) {
      name = e.target.name;
      value = e.target.value;
    } else {
      name = 'phone'; // If the event is directly passing the value, assume it's for "phone"
      value = e; // Use the event object directly as the value
    }

    // logger.log('name:', name);
    // logger.log('value:', value);

    setFormData({ ...formData, [name]: value });
    setDisable(false);
  };

  // logger.log('formDatasss', formData);

  const handleFileChange = (e) => {
    setFormData({ ...formData, profileImage: e.target.files[0] });
    setFile(e.target.files[0]);
    setDisable(false);
  };

  const calculateAge = (dob) => {
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age;
  };

  const handleSubmit = () => {
    const age = calculateAge(formData.dob);

    if (age < 13) {
      // alert('You must be at least 13 years old.');
      toast.warning('You must be at least 13 years old.');
      return;
    }

    if (file) {
      setLoading(true);
      const formData2 = new FormData();
      formData2.append('profile_image', file);
      const filePayload = { formData: formData2, id: user.id, token: token.access };
      dispatch(updateProfile(filePayload)).then((res) => {
        handleClose();
        toast.success(res.msg);
        dispatch(getUser(token.access));
        setLoading(false);
      });
      const payload = { formData, id: user.id, token: token.access };
      dispatch(updateProfile(payload)).then((res) => {
        handleClose();
        // toast.success(res.msg);
        dispatch(getUser(token.access));
        setLoading(false);
      });
    } else {
      setLoading(true);
      const payload = { formData, id: user.id, token: token.access };
      dispatch(updateProfile(payload)).then((res) => {
        handleClose();
        toast.success(res.msg);
        dispatch(getUser(token.access));
        setLoading(false);
      });
    }
  };
  // logger.log('token', token.access);
  const handleCreditInfo = () => {
    setCreditInfo(true)
  }
  const renderFollows = (
    <Card sx={{ py: 3, textAlign: 'center', typography: 'h4', padding: 2 }}>
      <Stack
        direction="row"
        divider={<Divider orientation="vertical" flexItem sx={{ borderStyle: 'dashed' }} />}
      >
        <Stack width={1} >
          <Stack direction="row" alignItems="center" justifyContent={'center'}>
            {account}
            {activeSubscription?.previous_subscription?.length > 0 && <Tooltip title="Credits Breakdown" arrow placement="top">
              <IconButton size="small" onClick={handleCreditInfo}>
                <InfoOutlinedIcon fontSize="small" />
              </IconButton>
            </Tooltip>}
          </Stack>
          <Box component="span" sx={{ color: 'text.secondary', typography: 'body2' }}>
            Total Credits
          </Box>

        </Stack>

        <Stack width={1}>
          {reward_balance}
          <Box component="span" sx={{ color: 'text.secondary', typography: 'body2' }}>
            Reward Balance
          </Box>
        </Stack>
      </Stack>
      <Box sx={{ gap: 2, display: 'flex' }} mt={3}>
        <Button
          fullWidth
          variant="contained"
          color="warning"
          onClick={handleAddCredit}
          sx={{ fontSize: '12px', paddingLeft: '0px', paddingRight: '0px' }}
        >
          Add Credits
        </Button>

        <Button
          fullWidth
          variant="contained"
          color="primary"
          sx={{ fontSize: '12px', paddingLeft: '0px', paddingRight: '0px' }}
          onClick={handleCheckRewardsClick}
        >
          Check Rewards
        </Button>
      </Box>
    </Card>
  );
  // logger.log('userprofile_image', user);
  const renderAbout = (
    <Card>
      <CardHeader title="About" />
      <Box
        onClick={handleOpen}
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          marginTop: '-1.3rem',
          marginRight: '1rem',
          cursor: 'pointer',
        }}
      >
        <Iconify icon="solar:pen-bold" />
      </Box>
      <Stack spacing={2} sx={{ p: 3 }}>
        {/* City */}
        <Stack direction="row" spacing={2}>
          <Iconify icon="mingcute:location-fill" width={24} />
          <Box sx={{ typography: 'body2' }}>
            {`Live at : `}
            {user.city ? (
              <Link variant="subtitle2" color="inherit">
                {user.city}
              </Link>
            ) : (
              <Button variant="text" color="primary" onClick={handleOpen}>
                Add City
              </Button>
            )}
          </Box>
        </Stack>

        {/* Email */}
        <Stack direction="row" sx={{ typography: 'body2' }}>
          <Iconify icon="fluent:mail-24-filled" width={24} sx={{ mr: 2 }} />
          {`Email : `}
          {user.email ? (
            user.email
          ) : (
            <Button variant="text" color="primary" onClick={handleOpen}>
              Add Email
            </Button>
          )}
        </Stack>

        {/* Gender */}
        <Stack direction="row" spacing={2}>
          <Iconify icon="ep:avatar" width={24} />
          <Box sx={{ typography: 'body2' }}>
            {`Gender : `}
            {user.gender ? (
              user.gender
            ) : (
              <Button variant="text" color="primary" onClick={handleOpen}>
                Add Gender
              </Button>
            )}
          </Box>
        </Stack>

        {/* Phone */}
        <Stack direction="row" spacing={2}>
          <Iconify icon="eva:phone-call-fill" width={24} />
          <Box sx={{ typography: 'body2' }}>
            {`Phone : `}
            {user.phone ? (
              user.phone
            ) : (
              <Button variant="text" color="primary" onClick={handleOpen}>
                Add Phone
              </Button>
            )}
          </Box>
        </Stack>

        {/* Date of Birth */}
        <Stack direction="row" spacing={2}>
          <Iconify icon="eva:calendar-fill" width={24} />
          <Box sx={{ typography: 'body2' }}>
            {`Dob : `}
            {user.dob ? (
              <Link variant="subtitle2" color="inherit">
                {user.dob.includes('Z') ? user.dob.slice(1, 11) : user.dob}
              </Link>
            ) : (
              <Button variant="text" color="primary" onClick={handleOpen}>
                Add Date of Birth
              </Button>
            )}
          </Box>
        </Stack>
      </Stack>

      <Modal
        open={open}
        onClose={handleClose}
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <Box sx={{ bgcolor: 'background.paper', boxShadow: 24, p: 4, borderRadius: 2, width: 400 }}>
          <Stack spacing={2}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mb: 2,
                position: 'relative',
              }}
            >
              {/* {formData.profileImage ? (
                <Avatar
                  alt="Profile Picture"
                  src={URL.createObjectURL(formData.profileImage)}
                  sx={{ width: 80, height: 80, mr: 2 }}
                />
              ) : (
                <Avatar
                  alt="Profile Picture"
                  src={user.profileImage || 'https://source.unsplash.com/1600x900/?portrait'}
                  sx={{ width: 80, height: 80, mr: 2 }}
                >
                  {user.name?.charAt(0).toUpperCase()}
                </Avatar>
              )} */}
              <input
                accept="image/*"
                style={{ display: 'none' }}
                id="profile-picture-upload-modal"
                type="file"
                onChange={handleFileChange}
              />
              <label
                htmlFor="profile-picture-upload-modal"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 119,
                  width: '24%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'rgba(0, 0, 0, 0.5)',
                  opacity: 0,
                  transition: 'opacity 0.3s ease-in-out',
                  cursor: 'pointer',
                  borderRadius: '50%',
                }}
                onMouseEnter={(e) => (e.target.style.opacity = 1)}
                onMouseLeave={(e) => (e.target.style.opacity = 0)}
              >
                <Iconify icon="material-symbols:upload" width={24} color="#fff" />
              </label>
            </Box>

            <TextField
              label="City"
              name="city"
              value={formData.city}
              onChange={handleChange}
              fullWidth
            />
            <TextField
              label="Date of Birth"
              name="dob"
              type="date"
              value={formData.dob}
              onChange={handleChange}
              fullWidth
              InputLabelProps={{ shrink: true }}
            />
            <FormControl fullWidth>
              <InputLabel id="gender-label">Gender</InputLabel>
              <Select
                labelId="gender-label"
                id="gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                label="Gender" // This line associates the label with the Select component
              >
                <MenuItem value="male">Male</MenuItem>
                <MenuItem value="female">Female</MenuItem>
                <MenuItem value="other">Other</MenuItem>
              </Select>
            </FormControl>

            <Form methods={methodsProfile}>
              <Field.Phone
                name="number"
                label="Phone number"
                placeholder="Phone number"
                onChange={handleChange}
                value={formData.phone}
                InputLabelProps={{ shrink: true }}
              />
            </Form>
            <Button
              variant="contained"
              color="primary"
              onClick={handleSubmit}
              disabled={disable}
              isSubmitting={loading}
            >
              Save
            </Button>
          </Stack>
        </Box>
      </Modal>
    </Card>
  );

  const renderPostInput = (
    <Card sx={{ p: 3 }}>
      <Tabs value={selectedTab} onChange={handleTabChange}>
        {TABS.map((tab) => (
          <Tab
            key={tab.value}
            icon={tab.icon}
            label={tab.label}
            value={tab.value}
            sx={{ gap: '5px', marginRight: '20px' }}
          />
        ))}
      </Tabs>

      <Stack
        spacing={1.5}
        sx={{ px: 0, pb: 0, pt: 2, height: '460px', maxHeight: '460px', overflow: 'auto' }}
      >
        {TAB_DATA[selectedTab] &&
          (selectedTab === 'four' ? (
            <Grid container spacing={2}>
              {TAB_DATA[selectedTab]?.map((reward) => (
                <Grid key={reward.id} item xs={6} sm={3} gap={10} overflow={'hidden'}>
                  {reward.status === 'Unused' ? (
                    <ScratchCard
                      width={140}
                      height={140}
                      image={foreGroundImg}
                      finishPercent={60}
                      onComplete={() => handleScratchOnComplete(reward._id)}
                    >
                      <Box
                        sx={{
                          width: '140px',
                          height: '140px',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: '1px solid grey',
                          borderRadius: '20px',
                          ...(isScratched && {
                            position: 'absolute',
                            zIndex: -1,
                          }),
                        }}
                        onClick={handlePreviewOpen}
                      >
                        <img
                          style={{ width: '100%', height: '45%', borderRadius: '20px 20px 0 0' }}
                          src={creditBg}
                          alt="Reward"
                        />
                        <Box sx={{ padding: '10px', height: '55%' }}>
                          <Typography sx={{ fontWeight: 700 }}>
                            {reward.card_type === 'cashback'
                              ? reward.value
                              : reward.card_type === 'sponsored'
                                ? reward.card_heading
                                : 'Better luck next time'}
                          </Typography>

                          <Typography sx={{ fontSize: '11px' }}>
                            {reward.card_type === 'cashback'
                              ? 'Credit Cashback'
                              : reward.card_type === 'sponsored'
                                ? reward.card_msg.slice(0, 40)
                                : null}
                          </Typography>
                        </Box>
                      </Box>
                    </ScratchCard>
                  ) : (
                    <Box
                      sx={{
                        width: '140px',
                        height: '140px',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid grey',
                        borderRadius: '20px',
                        zIndex: 0,
                        ...(isScratched && {
                          zIndex: 1,
                        }),
                      }}
                      onClick={() => handlePreviewOpen(reward)}
                    >
                      <img
                        style={{ width: '100%', height: '45%', borderRadius: '20px 20px 0 0' }}
                        src={creditBg}
                        alt="Reward"
                      />
                      <Box sx={{ padding: '10px', height: '55%' }}>
                        <Typography sx={{ fontWeight: 700 }}>
                          {reward.card_type === 'cashback'
                            ? reward.value
                            : reward.card_type === 'sponsored'
                              ? reward.card_heading
                              : 'Better luck next time'}
                        </Typography>

                        <Typography
                          sx={{
                            fontSize: '11px',
                            display: '-webkit-box',
                            overflow: 'hidden',
                            WebkitBoxOrient: 'vertical',
                            WebkitLineClamp: 2,
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {reward.card_type === 'cashback'
                            ? 'Credit Cashback'
                            : reward.card_type === 'sponsored'
                              ? reward.card_msg.slice(0, 40)
                              : null}
                        </Typography>
                      </Box>
                    </Box>
                  )}
                </Grid>
              ))}
            </Grid>
          ) : selectedTab === 'three' ? (
            <Stack spacing={2}>
              <AppWelcome
                title={`Gift ${signUpBonus} credits & Get ${referralBonus} credits`}
                 description={`Share your referral link with friends: they’ll get ${signUpBonus} free credits when they sign up using your code, and you’ll receive ${referralBonus} credits after their first wallet top-up. T&C apply.`}
                action={
                  <Button variant="contained" color="primary" onClick={() => setShareModal(true)}>
                    Refer now
                  </Button>
                }
              />
              {TAB_DATA[selectedTab]?.map((referral) => (
                <Stack direction="row" spacing={2}>
                  <Paper sx={{ p: 1.5, flexGrow: 1, bgcolor: 'background.neutral' }}>
                    <Stack
                      sx={{ mb: 0.5 }}
                      alignItems={{ sm: 'center' }}
                      justifyContent="space-between"
                      direction={{ xs: 'column', sm: 'row' }}
                    >
                      <Box sx={{ typography: 'subtitle2' }}>{referral.email}</Box>
                      <Box>+{referral.balance}</Box>
                    </Stack>
                    <Box sx={{ typography: 'caption', color: 'text.disabled' }}>
                      {useFormatDate(referral.created_at)}
                    </Box>
                  </Paper>
                </Stack>
              ))}
            </Stack>
          ) : (
            TAB_DATA[selectedTab]?.map((comment) => (
              <Stack key={comment.id} direction="row" spacing={2}>
                <Paper sx={{ p: 1.5, flexGrow: 1, bgcolor: 'background.neutral' }}>
                  <Stack
                    sx={{ mb: 0.5 }}
                    alignItems={{ sm: 'center' }}
                    justifyContent="space-between"
                    direction={{ xs: 'column', sm: 'row' }}
                  >
                    <Box sx={{ typography: 'subtitle2' }}>{comment.author.name}</Box>
                    <Box
                      sx={{
                        typography: 'body2',
                        color: comment.message.includes('+') ? '#00A76F' : 'red',
                      }}
                    >
                      {comment.message}
                    </Box>
                  </Stack>
                  <Stack
                    sx={{ mb: 0.5 }}
                    alignItems={{ sm: 'center' }}
                    justifyContent="space-between"
                    direction={{ xs: 'column', sm: 'row' }}
                  >
                    <Box sx={{ typography: 'caption', color: 'text.disabled' }}>
                      {comment.createdAt}
                    </Box>
                    {comment.invoiceBlob !== '' && comment.transaction_type == "credited to" && (
                      <Box
                        sx={{
                          typography: 'body2',
                          color: '#ff5630',
                          fontSize: '12px',
                          cursor: 'pointer',
                        }}
                        onClick={() => handleViewInvoice(comment.invoiceBlob)}
                      >
                        View Invoice
                      </Box>
                    )}
                  </Stack>
                </Paper>
              </Stack>
            ))
          ))}
      </Stack>
    </Card>
  );

  const handleViewInvoice = (link) => {
    window.open(link, '_blank');
  };
  const InfoRow = ({ label, value }) => (
    <Stack direction="row" justifyContent="space-between">
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="body2" fontWeight={500}>
        {value}
      </Typography>
    </Stack>
  );
  return (
    <>
      <Grid container spacing={3}>
        <Grid xs={12} md={4}>
          <Stack spacing={3}>
            {renderFollows}
            {renderAbout}
            <Button
              sx={{ bgcolor: 'red' }}
              variant="contained"
              onClick={async () => {
                try {
                  await handleLogout();
                  const url = `https://speedychat.io/delete-account?transaction_id=${token.access}`;
                  window.open(url, '_blank');
                } catch (error) {
                  // logger.error('Error while logging out or navigating:', error);
                  toast.error(
                    'Something went wrong while logging out or navigating to the delete page!'
                  );
                }
              }}
            >
              Delete Account
            </Button>
          </Stack>
        </Grid>

        <Grid xs={12} md={8}>
          <Stack spacing={3}>{renderPostInput}</Stack>
        </Grid>
      </Grid>
      <FileManagerNewFolderDialog
        newFolder={newFolder}
        open={newFolder.value}
        onClose={newFolder.onFalse}
        title="Top Up Credits"
        onCreate={() => {
          // logger.log("Top Up Credits:",newFolder)
          newFolder.onFalse();
          setFolderName('');
          // logger.info('CREATE NEW FOLDER', folderName);
        }}
        folderName={folderName}
        onChangeFolderName={handleChangeFolderName}
        credit
      />

      <Dialog
        style={{ height: '600px' }}
        open={previewOpen}
        onClose={handlePreviewClose}
        maxWidth="xs"
      >
        <img style={{ width: '300px', height: '160px' }} src={creditBg} alt="prev" />
        <DialogContent style={{ width: '300px' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '10px 0' }}>
            <img
              style={{
                borderRadius: '100px',
                height: '40px',
                width: '40px',
              }}
              src={modalData.company_name ? modalData.icon : logoIcon}
              alt="prev"
            />
            <Typography>
              {modalData.company_name ? modalData.company_name : 'SpeedyChat'}
            </Typography>
          </Box>
          {modalData?.card_type == 'sponsored' ? (
            <Typography sx={{ fontSize: '18px', fontWeight: 600 }}>
              {modalData?.card_msg}
            </Typography>
          ) : (
            <Typography sx={{ fontSize: '18px', fontWeight: 600 }}>
              Congrats! You got {modalData?.value} Credits
            </Typography>
          )}

          <Box>
            <Typography
              sx={{
                backgroundColor:
                  new Date(modalData.expiration_date) > new Date() ? '#43ccb4' : '#f44336',
                padding: '0 10px',
                width: '60px',
                borderRadius: '10px',
                color: '#fff',
                fontSize: '12px',
                textAlign: 'center',
                margin: '10px 0',
              }}
            >
              {new Date(modalData.expiration_date) > new Date() ? 'Active' : 'Expired'}
            </Typography>
          </Box>
          <Typography sx={{ fontSize: '14px', fontWeight: '700' }}>Expiry Date</Typography>
          <Typography> {formatDate(modalData.expiration_date)}</Typography>
          <RewardDetails
            type={modalData?.card_type}
            details={modalData?.card_details}
            howToRedeem={modalData?.how_to_redeem}
            termsAndConditions={modalData?.terms_and_conditions}
          />
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => handleRedeem(modalData._id)}
            fullWidth
            variant="contained"
            color="primary"
            disabled={
              modalData?.status == 'Redeemed' || new Date(modalData.expiration_date) < new Date()
            }
          >
            {modalData?.card_type === 'cashback' || 'sponsored'
              ? modalData?.status !== 'Redeemed'
                ? new Date(modalData.expiration_date) < new Date()
                  ? 'Coupon Expired'
                  : 'Claim Cashback'
                : 'Already Redeemed'
              : 'Redeem Now'}
          </Button>
        </DialogActions>
      </Dialog>

      <FileManagerShareDialog
        message={`🚀 Discover SpeedyChat on iOS, Android & Web! 🎉

Join SpeedyChat and get *${signUpBonus} FREE credits* as a signup bonus! Use my referral code *${user.referral_code}* during registration to join the SpeedyChat community and claim your credits instantly!

🌐 Website: https://app.speedychat.io/

Or download our app now:
📱 iOS: https://apps.apple.com/app/id6670736743
🤖 Android: https://play.google.com/store/apps/details?id=com.writingassistantapp

📢 Referral Link: https://app.speedychat.io/sign-up?${user.referral_code}

Join 100K+ users today!`}
        link={`https://app.speedychat.io/sign-up?${user.referral_code}`}
        open={shareModal}
        shared={false}
        onCopyLink={handleCopy}
        onClose={() => setShareModal(false)}
      />
      <Box>
        <Dialog open={dialog.value} onClose={dialog.onFalse}>
          <DialogTitle>Delete My Account</DialogTitle>

          <DialogContent>
            {/* <Typography sx={{ mb: 3 }}>Submit Feedback & Delete Account</Typography> */}
            <Typography sx={{ mb: 3 }}>Submit Feedback & Delete Account</Typography>
            <TextField
              fullWidth
              margin="normal"
              label="Satisfaction level (1-5)"
              type="number"
              id="satisfaction_level"
              name="satisfaction_level"
              placeholder="Eg: 5"
              inputProps={{ min: 1, max: 5 }}
              value={formValues.satisfaction_level}
              onChange={handleInputChange}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Reason for deletion"
              type="text"
              id="delete_reason"
              name="delete_reason"
              placeholder="Eg: No longer needed"
              value={formValues.delete_reason}
              onChange={handleInputChange}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Likelihood to recommend (1-5)"
              type="number"
              id="likelihood_to_recommend"
              name="likelihood_to_recommend"
              placeholder="Eg: 5"
              inputProps={{ min: 1, max: 5 }}
              value={formValues.likelihood_to_recommend}
              onChange={handleInputChange}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Issues faced"
              type="text"
              id="issues_faced"
              name="issues_faced"
              placeholder="Issues faced"
              value={formValues.issues_faced}
              onChange={handleInputChange}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Suggested improvements"
              type="text"
              id="suggested_improvements"
              name="suggested_improvements"
              placeholder="Suggested improvements"
              value={formValues.suggested_improvements}
              onChange={handleInputChange}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Ease of use rating (1-5)"
              type="number"
              id="ease_of_use_rating"
              name="ease_of_use_rating"
              placeholder="Eg: 5"
              inputProps={{ min: 1, max: 5 }}
              value={formValues.ease_of_use_rating}
              onChange={handleInputChange}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Customer support rating (1-5)"
              type="number"
              id="customer_support_rating"
              name="customer_support_rating"
              placeholder="Eg: 5"
              inputProps={{ min: 1, max: 5 }}
              value={formValues.customer_support_rating}
              onChange={handleInputChange}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Usage frequency"
              type="text"
              id="usage_frequency"
              name="usage_frequency"
              placeholder="Eg: Frequency"
              value={formValues.usage_frequency}
              onChange={handleInputChange}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Additional comments"
              type="text"
              id="additional_comments"
              name="additional_comments"
              placeholder="Please write your comment here"
              multiline
              rows={4}
              value={formValues.additional_comments}
              onChange={handleInputChange}
            />
            <FormControlLabel
              control={
                <Checkbox
                  id="consentCheckbox"
                  name="consent"
                  checked={formValues.consent}
                  onChange={handleInputChange}
                />
              }
              label="I understand that my data and account will be permanently deleted."
            />
            <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
              If you agree to delete your account, all remaining or unused credits will also be
              forfeited, with no possibility of cashback or refund.
            </Typography>
          </DialogContent>

          <DialogActions>
            <Button onClick={dialog.onFalse} variant="outlined" color="inherit">
              Cancel
            </Button>
            <Button
              onClick={() => handleDeleteSubmit()}
              variant="contained"
              disabled={!formValues.consent}
            >
              Submit Feedback & Delete Account
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
      <Box>
        <Dialog open={deleteBox} onClose={() => setDeleteModalOpen(false)}>
          <DialogContent>
            <DialogTitle></DialogTitle>
            <Typography>Are you sure you want to delete your account?</Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDeleteBox(false)} variant="outlined" color="inherit">
              Cancel
            </Button>
            <Button
              sx={{ bgcolor: 'red' }}
              onClick={() => handleDeleteAccount()}
              variant="contained"
              onLoad={isSubmitting}
            >
              Delete Account
            </Button>
          </DialogActions>
        </Dialog>
      </Box>

      <SubscriptionModal
        isSubscriptionModalOpen={isSubscriptionModalOpen}
        setIsSubscriptionModalOpen={setIsSubscriptionModalOpen}
      />
      <Dialog
        open={creditInfo}
        onClose={() => setCreditInfo(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            px: 3,
            py: 2,
            bgcolor: '#ffffff',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
          },
        }}
      >
        <DialogTitle
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            fontWeight: 700,
            fontSize: '1.5rem',
            mb: 1,
            color: 'text.primary',
            pb: 0,
          }}
        >
          <WorkspacePremiumOutlinedIcon color="primary" sx={{ fontSize: 28 }} />
          Subscription Details
        </DialogTitle>

        <DialogContent sx={{ pt: 1 }}>
          {/* Previous Subscription */}
          <Box
            sx={{
              p: 2,
              mb: 3,
              borderRadius: 2,
              border: '1px solid #e0e0e0',
              backgroundColor: '#fafafa',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <HistoryOutlinedIcon sx={{ fontSize: 20, color: 'text.secondary' }} />
              <Typography variant="subtitle2" fontWeight={600} color="text.secondary">
                Previous Subscription
              </Typography>
            </Box>
            <Stack spacing={1}>
              <InfoRow label="Name" value={activeSubscription?.previous_subscription?.name?.toUpperCase()} />
              <InfoRow label="Credit Remaining" value={activeSubscription?.previous_subscription?.price_inr} />
              <InfoRow label="Expiry Date" value={dayjs(activeSubscription?.previous_subscription?.end_date).format('D MMM YYYY')} />
            </Stack>
          </Box>

          {/* Current Subscription */}
          <Box
            sx={{
              p: 2,
              borderRadius: 2,
              border: '1px solid #e0e0e0',
              backgroundColor: '#f0f8ff',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <AutoAwesomeOutlinedIcon sx={{ fontSize: 20, color: 'primary.main' }} />
              <Typography variant="subtitle2" fontWeight={600} color="text.secondary">
                Current Subscription
              </Typography>
            </Box>
            <Stack spacing={1}>
              <InfoRow label="Name" value={activeSubscription?.plan_details?.name?.toUpperCase()} />
              <InfoRow label="Credit Remaining" value={activeSubscription?.plan_details?.price_inr} />
              <InfoRow label="Expiry Date" value={dayjs(activeSubscription?.end_date).format('D MMM YYYY')} />
            </Stack>
          </Box>

          <Button
            variant="contained"
            color="primary"
            fullWidth
            sx={{
              mt: 4,
              borderRadius: 2,
              py: 1.2,
              fontWeight: 600,
              fontSize: '0.95rem',
              textTransform: 'none',
            }}
            onClick={() => setCreditInfo(false)}
          >
            Close
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
