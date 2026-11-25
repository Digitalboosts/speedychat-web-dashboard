import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { useTheme } from '@emotion/react';
import { useState, useEffect, useCallback } from 'react';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import TextField from '@mui/material/TextField';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import { Checkbox, InputAdornment } from '@mui/material';

import {
  Box,
  Chip,
  Avatar,
  Slider,
  CardHeader,
  IconButton,
  sliderClasses,
  Typography,
} from '@mui/material';

import { Upload } from 'src/components/upload';
import { Iconify } from 'src/components/iconify';
import paypalApi from './paypalApi';
import Cookies from 'js-cookie';
import Razorpay from 'razorpay';
import { useLocation } from 'react-router';
import queryString from 'query-string';
import {
  getScratchCard,
  walletBalance,
  walletTransactionHistory,
} from 'src/redux/authReducer/action';
import { toast, Toaster } from 'sonner';
import { logger } from 'src/utils/logger';

const API_KEY = import.meta.env.VITE_API_BASE_URL;

export function FileManagerNewFolderDialog({
  newFolder,
  open,
  onClose,
  onCreate,
  onUpdate,
  folderName,
  onChangeFolderName,
  credit,
  title = 'Upload files',
  ...other
}) {
  const theme = useTheme();
  const [country, setCountry] = useState('');
  const [files, setFiles] = useState([]);
  const [selectedAmount, setSelectedAmount] = useState(country === 'India' ? '50' : '5'); // default selected amount
  const [showPaymentDetails, setShowPaymentDetails] = useState(false);
  const { token, user, allMessage } = useSelector((store) => store.AuthReducer);
  const [paypalUrl, setPaypalUrl] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const currencySymbol = country === 'India' ? '₹' : '$';
  const dispatch = useDispatch();
  // State to track if GST is checked and store GSTIN and business name
  const [isGSTChecked, setIsGSTChecked] = useState(false);
  const [gstin, setGstin] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [paypalTokenNew, setPaypalTokenNew] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [couponResponse, setCouponResponse] = useState('');
  const [couponError, setCouponError] = useState('');
  const [paymentSuccessOpen, setPaymentSuccessOpen] = useState(false);
  const [paymentSuccessOutput, setPaymentSuccessOutput] = useState({});
  const { activeSubscription } = useSelector((store) => store.AuthReducer);

  const handleApplyCoupon = async () => {
    // setLoading(true);
    const payload = {
      coupon_code: couponCode,
      amount: Math.round(+selectedAmount), // Ensures amount is an integer
    };
    try {
      const response = await axios.post(`${API_KEY}verify/coupon/`, payload, {
        headers: {
          Authorization: `Bearer ${token.access}`,
          'Content-Type': 'application/json',
        },
      });

      if (response) {
        // setDiscountAmount(response.data.discountAmount);
        // setIsCouponApplied(true);
        setCouponResponse(response?.data?.msg);
      }
    } catch (error) {
      setCouponError(error?.response?.data?.error);
      // Enhanced error handling
    } finally {
      // setLoading(false); // Hide loading spinner
    }
  };

  // Function to handle checkbox change
  const handleGSTCheckChange = (event) => {
    setIsGSTChecked(event.target.checked);
  };
  const TopUp_Traget = allMessage.find(
    (tool) => tool.tool_name === 'TopUp Extra Bonus Traget' && tool.status === 'active'
  )?.price;
  const dollarToCredit = allMessage.find(
    (tool) => tool.tool_name === 'Dollar To Credits Conversion' && tool.status === 'active'
  )?.price;
  const extraDollar = allMessage.find(
    (tool) => tool.tool_name === 'Extar Target for Dollar' && tool.status === 'active'
  )?.price;
  const extraAbove = allMessage.find(
    (tool) =>
      tool.tool_name === `TopUp Extra Bonus Above_${TopUp_Traget}` && tool.status === 'active'
  )?.price;
  const extraBelow = allMessage.find(
    (tool) =>
      tool.tool_name === `TopUp Extra Bonus Below_${TopUp_Traget}` && tool.status === 'active'
  )?.price;

  useEffect(() => {
    setSelectedAmount(country === 'India' ? '50' : '5');
  }, []);
  const handleSliderChange = useCallback((event, newValue) => {
    setSelectedAmount(`${newValue}`);
  }, []);

  const handleChipClick = useCallback((amount) => {
    setSelectedAmount(amount);
  }, []);

  const handleAmountChange = (event) => {
    setSelectedAmount(event.target.value);
  };

  useEffect(() => {
    if (!open) {
      setFiles([]);
      setShowPaymentDetails(false);
    }
  }, [open]);

  const handleDrop = useCallback(
    (acceptedFiles) => {
      setFiles([...files, ...acceptedFiles]);
    },
    [files]
  );

  const handleUpload = () => {
    onClose();
    // logger.info('ON UPLOAD');
  };

  const handleRemoveFile = (inputFile) => {
    const filtered = files.filter((file) => file !== inputFile);
    setFiles(filtered);
  };

  const handleRemoveAllFiles = () => {
    setFiles([]);
  };

  const handleNext = () => {
    setShowPaymentDetails(true);
  };

  const handleBackToMain = () => {
    setShowPaymentDetails(false);
  };

  const amounts = [
    '50',
    '100',
    '200',
    '300',
    '400',
    '500',
    '1000',
    '1500',
    '2000',
    '2500',
    '3000',
    '4000',
    '5000',
    '10000',
    '25000',
    '50000',
  ];
  const dollarAmounts = [
    '5',
    '10',
    '15',
    '20',
    '25',
    '30',
    '35',
    '40',
    '50',
    '55',
    '60',
    '65',
    '70',
    '80',
    '90',
    '100',
  ];

  const selectedAmountNumber = parseFloat(selectedAmount.replace('₹', ''));
  // const selectedAmountNumber = 1;
  const gstAmount = selectedAmountNumber * 0.18;
  const totalPayableAmount = selectedAmountNumber + (country === 'India' ? gstAmount : 0);
  // const gstin = 'kfggkfmgf6454534knkfdf';
  // const business_name = 'hello';

  useEffect(() => {
    const getCountryByGeoJS = async () => {
      try {
        const response = await axios.get('https://get.geojs.io/v1/ip/geo.json');
        const { country } = response.data;
        setCountry(country);
      } catch (error) {
        setError('Failed to retrieve country information');
      }
    };

    getCountryByGeoJS();
  }, []);

  const handleTopUp = () => {
    // country === 'India' ? handlePhonePayTopUp() : handlePaypalTopUp();
    // country === 'India' ? handleTopUpWithRazorPay() : handlePaypalTopUp();
    country === 'India' ? handleTopUpWithRazorPay() : handleTopUpWithRazorPay();
  };

  const handlePaypalTopUp = async () => {
    try {
      const paypalToken = await paypalApi.generateToken();
      setPaypalTokenNew(paypalToken);
      localStorage.setItem('paypalToken', paypalToken); // Store token in localStorage

      const res = await paypalApi.createOrder(paypalToken, totalPayableAmount);
      setAccessToken(paypalToken);
      if (res.links) {
        const findUrl = res.links.find((data) => data.rel === 'approve');
        if (findUrl) {
          // Redirect to PayPal approval URL
          window.location.href = findUrl.href;
        }
      }
    } catch (error) {
      // logger.error('Error:', error);
    }
  };

  const location = useLocation();

  useEffect(() => {
    const { search } = location;
    const urlValues = queryString.parseUrl(search);
    const { PayerID, token } = urlValues.query;
    const paypalToken = localStorage.getItem('paypalToken');

    if (location.pathname === '/user-profile' && token) {
      // paymentSuccess(PayerID,paypalTokenNew);
      paymentSuccess(token, paypalToken);
    }
  }, [location]);

  const onUrlChange = (webviewState) => {
    if (webviewState.url.includes('https://example.com/cancel')) {
      clearPaypalState();
      return;
    }
    if (webviewState.url.includes('https://app.speedychat.io/user-profile')) {
      const urlValues = queryString.parseUrl(webviewState.url);
      const { token } = urlValues.query;
      if (token) {
        paymentSuccess(token);
      }
    }
  };

  const afterPayment = async (paymentId) => {
    try {
      // Create FormData instance
      const formData = new FormData();
      // Append JSON string to FormData
      formData.append('payment_data', JSON.stringify(paymentId));
      if (couponResponse !== '') {
        formData.append('coupon', couponCode);
      }

      // Perform the POST request using Axios
      const response = await axios.post(
        `${API_KEY}paypal/create/`,
        formData, // Send FormData instance
        {
          headers: {
            Authorization: `Bearer ${token.access}`,
            'Content-Type': 'multipart/form-data', // Set Content-Type to multipart/form-data
          },
        }
      );
    } catch (error) {
      // logger.error('Error making POST request:', error);
    }
  };

  const paymentSuccess = async (id, accessToken) => {
    try {
      const res = await paypalApi.capturePayment(id, accessToken);
      if (res?.status === 'COMPLETED') {
        await afterPayment(res);
        // Alert.alert('Payment successful...!!!');
        toast.success('Payment successful...!!!');
        // Update wallet and navigate
        setCouponCode('');
        setCouponResponse('');
        setCouponError('');
        dispatch(walletBalance(token));
        dispatch(walletTransactionHistory(token));
        dispatch(getScratchCard(token));
        // setModalVisible(true);
        setShowPaymentDetails(false);
        navigation.navigate('Wallet');
        clearPaypalState();
        localStorage.removeItem('paypalToken');
      }
    } catch (error) {
      // logger.error('Error in payment capture:', error);
    }
  };

  const clearPaypalState = () => {
    setPaypalUrl(null);
    setAccessToken(null);
  };

  const handleTopUpWithRazorPay = async () => {
    // const orderID = await generateOrderID(country === 'India' ? 'INR' : 'USD', 1);
    const orderID = await generateOrderID(country === 'India' ? 'INR' : 'USD', totalPayableAmount);

    const loadScript = (src) => {
      return new Promise((resolve) => {
        const script = document.createElement('script');
        script.src = src;
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
      });
    };

    const res = await loadScript('https://checkout.razorpay.com/v1/checkout.js');

    if (!res) {
      alert('Razorpay SDK failed to load. Are you online?');
      return;
    }

    const payload = {
      description: 'Credits towards TopUp',
      currency: 'INR',
      key: 'rzp_live_qZJewwi0gGUy4Y',
      // amount: 1,
      amount: totalPayableAmount * 100,
      name: 'SpeedyChat',
      order_id: orderID?.id,
      prefill: {
        email: user.email,
        contact: user.phone,
        name: user.name,
      },
      theme: { color: '#42ccb4' },
      handler: async (response) => {
        const { razorpay_payment_id, razorpay_order_id, razorpay_signature } = response;
        const paymentResponse = await afterRazorPayPaymentSuccess(
          razorpay_payment_id,
          razorpay_order_id,
          razorpay_signature
        );
        dispatch(walletBalance(token));
        dispatch(walletTransactionHistory(token));
        dispatch(getScratchCard(token));
        setShowPaymentDetails(false);
        setPaymentSuccessOpen(true);
      },
    };

    const paymentObject = new window.Razorpay(payload);
    paymentObject.open();
  };

  const generateOrderID = async (currency, amount) => {
    const url = `${API_KEY}create/razorpay/orderid/`;

    const payload = {
      currency: currency,
      amount: amount,
    };

    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token.access}`,
    };

    try {
      const response = await axios.post(url, payload, { headers: headers });
      return response.data?.data;
    } catch (error) {
      // logger.error('There was a problem with the Axios request:', error);
    }
  };

  const afterRazorPayPaymentSuccess = async (
    razorpay_payment_id,
    razorpay_order_id,
    razorpay_signature
  ) => {
    const url = `${API_KEY}add/razorpay/payment/`;

    const payload = {
      business_name: businessName,
      razorpay_payment_id: razorpay_payment_id,
      razorpay_order_id: razorpay_order_id,
      razorpay_signature: razorpay_signature,
      gstin: gstin,
      amount: selectedAmountNumber,
      gst_amount: gstAmount,
    };

    // Add coupon code to payload only if it's defined and not an empty string
    if (couponResponse !== '') {
      payload.coupon = couponCode;
    }

    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token.access}`,
    };

    try {
      const response = await axios.post(url, payload, { headers: headers });
      if (response) {
        // newFolder.onFalse();
        setShowPaymentDetails(false);
        // logger.log('payment success done', response);
        setPaymentSuccessOutput(response.data);
        setCouponCode('');
        setCouponResponse('');
        setCouponError('');
      }
      return response.data?.data;
    } catch (error) {
      // logger.error('There was a problem with the Axios request:', error);
    }
  };

  // -----------------------------------------------------------------------------------------------------------

  // phonepay payment integration--------------------------------------------------------------------------
  const handlePhonePayTopUp = async () => {
    const topUpData = {
      reason: 'topup',
      gstin: gstin.replace(/ /g, '_'),
      business_name: businessName.replace(/ /g, '_'),
      amount: totalPayableAmount,
    };

    try {
      // const res = await fetch(`${API_KEY}wallettopup/`, {
      const res = await fetch(`${API_KEY}payments/online/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token.access}`,
        },
        body: JSON.stringify(topUpData),
      });
      // setLoading(false);

      const data = await res.json();
      perFormTopup(data.base64String, data.checkSum);
      makePaymentRequest(data.checkSum, data.base64String);
    } catch (error) { }
  };

  // eslint-disable-next-line consistent-return
  const makePaymentRequest = async (checkSum, base64String) => {
    const topUpData = {
      // eslint-disable-next-line object-shorthand
      checkSum: checkSum,
      // eslint-disable-next-line object-shorthand
      base64String: base64String,
    };

    try {
      const res = await fetch(`${API_KEY}payments/process/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token.access}`,
        },
        body: JSON.stringify(topUpData),
      });
      // setLoading(false);

      const data = await res.json();
      window.location.href = data.url;
    } catch (error) {
      // logger.error('Error making payment request:', error);
      return { error: 'An error occurred. Please try again later.', status: 500 };
    }
  };

  const perFormTopup = (requestBody, checksum) => {
    const options = {
      method: 'post',
      url: 'https://api-preprod.phonepe.com/apis/pg-sandbox/v4/debit',
      headers: {
        accept: 'text/plain',
        'Content-Type': 'application/json',
      },
      data: {},
    };
    axios
      .request(options)
      .then((response) => {
        // logger.log(response.data);
      })
      .catch((error) => {
        // logger.error(error);
      });
  };

  // ----------------------------------------------------------------------------

  return (
    <>
      <Dialog fullWidth maxWidth="sm" open={open} onClose={onClose} {...other}>
        <DialogTitle sx={{ p: (themes) => themes.spacing(3, 3, 2, 3) }}>
          {' '}
          {showPaymentDetails ? 'Payment Information' : `${title}`}{' '}
        </DialogTitle>

        {showPaymentDetails ? (
          <>
            <CardHeader
              title="Payment Details"
              action={
                <IconButton onClick={handleBackToMain}>
                  <Iconify icon="solar:pen-bold" />
                </IconButton>
              }
            />
            <Stack spacing={1.5} sx={{ p: 3, typography: 'body2' }}>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Box component="span" sx={{ color: 'text.secondary', width: 120, flexShrink: 0 }}>
                  Total Amount
                </Box>
                {currencySymbol}
                {selectedAmountNumber.toFixed(2)}
              </Stack>
              {country === 'India' && (
                <>
                  <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Box
                      component="span"
                      sx={{ color: 'text.secondary', width: 120, flexShrink: 0 }}
                    >
                      GST (18%)
                    </Box>
                    ₹{gstAmount.toFixed(2)}
                  </Stack>
                  {/* Coupon Code Section */}
                  {/* Coupon Code Section */}
                  <Stack spacing={1.5} sx={{ mt: 2 }}>
                    {couponResponse && (
                      <Typography>You will get {couponCode.substring(7)}% extra credits</Typography>
                    )}
                    <TextField
                      label="Coupon Code"
                      placeholder="Enter your coupon code"
                      value={couponCode}
                      onChange={(e) => {
                        // setCouponCode('');
                        setCouponResponse('');
                        setCouponError('');
                        setCouponCode(e.target.value);
                      }}
                      fullWidth
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                            <Button variant="contained" onClick={handleApplyCoupon}>
                              Apply
                            </Button>
                          </InputAdornment>
                        ),
                      }}
                    />
                    {/* Display API response */}
                    {(couponResponse || couponError) && (
                      <Typography
                        variant="body2"
                        color={couponResponse ? 'success.main' : 'error.main'}
                      >
                        {couponResponse ? couponResponse : couponError}
                      </Typography>
                    )}
                  </Stack>
                  <Stack direction="row" alignItems="center">
                    <Checkbox checked={isGSTChecked} onChange={handleGSTCheckChange} />
                    <Box component="span" sx={{ color: 'text.secondary', ml: 1 }}>
                      I have a GSTIN
                    </Box>
                  </Stack>
                  {isGSTChecked && (
                    <Stack spacing={1} sx={{ mt: 2 }}>
                      <TextField
                        label="GSTIN"
                        placeholder="Enter your GSTIN"
                        value={gstin}
                        onChange={(e) => setGstin(e.target.value)}
                        fullWidth
                      />
                      <TextField
                        label="Business Name"
                        placeholder="Enter your Business Name"
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        fullWidth
                      />
                      <Typography variant="caption" color="error">
                        Incorrect GSTIN details will lead to order cancellation.
                      </Typography>
                    </Stack>
                  )}
                </>
              )}
              <Stack direction="row" alignItems="flex-end" justifyContent="space-between">
                <Box
                  component="span"
                  sx={{ color: 'text.secondary', width: 160, flexShrink: 0, fontWeight: 'bold' }}
                >
                  Total Payable Amount
                </Box>
                {currencySymbol}
                {totalPayableAmount.toFixed(2)}
              </Stack>
            </Stack>
          </>
        ) : (
          <>
            {credit ? (
              <>
                <Typography sx={{ textAlign: 'left', pl: 3, 'color': 'grey' }}>
                  {country === 'India'
                    ? '* Minimum amount should be ₹50:'
                    : '* Minimum amount should be $5'}
                </Typography>
                <Box width="95%" margin="auto">
                  <TextField
                    variant="outlined"
                    label="Selected Amount"
                    value={selectedAmount}
                    onChange={handleAmountChange}
                    fullWidth
                    sx={{ textAlign: 'center', my: 2 }}
                  />
                </Box>
                {/* <Box pl={3} pr={3}>
                <Slider
                  size="medium"
                  marks
                  min={50}
                  step={100}
                  max={10000}
                  defaultValue={30}
                  valueLabelDisplay="auto"
                  value={parseInt(selectedAmount.replace('₹', ''), 10)}
                  onChange={handleSliderChange}
                  sx={{ [`& .${sliderClasses.mark}[data-index="10"]`]: { display: 'none' } }}
                />
              </Box> */}
                <Stack
                  sx={{
                    py: 3,
                    px: 2.5,
                    borderTop: `dashed 1px ${theme.vars.palette.divider}`,
                    borderBottom: `dashed 1px ${theme.vars.palette.divider}`,
                    display: 'grid',
                    gridTemplateColumns: {
                      xs: 'repeat(2, 1fr)', // 3 columns on mobile
                      sm: 'repeat(3, 1fr)', // 3 columns on tablets
                      lg: 'repeat(4, 1fr)', // 4 columns on laptops and larger
                    },
                    gap: '8px',
                  }}
                >
                  {(country === 'India' ? amounts : dollarAmounts).map((amount, index) => (
                    <Box
                      key={index}
                      sx={{ cursor: 'pointer' }}
                      m={'4px'}
                      onClick={() => handleChipClick(amount)}
                      overflow={'hidden'}
                      textAlign={'center'}
                      border={amount === selectedAmount ? '1px solid #1e1e1e' : '1px solid #69c7aa'}
                      borderRadius={'4px'}
                    >
                      {(country === 'India' ? amount == TopUp_Traget : amount == extraDollar) && (
                        <Typography
                          p={0.2}
                          pl={1}
                          pr={1}
                          bgcolor={'orange'}
                          borderRadius={'4px'}
                          marginLeft={'-37px'}
                          marginTop={'-8px'}
                          sx={{ position: 'absolute' }}
                          variant="caption"
                          fontSize={'10px'}
                        >
                          ★ Most Popular
                        </Typography>
                      )}
                      <Typography p={1}>
                        {currencySymbol} {amount}
                      </Typography>
                      {
                        <Typography p={0.3} fontSize={'12px'} bgcolor={'#daf5e7'} color={'#1e1e1e'}>
                          {activeSubscription && activeSubscription?.pay_per_use_discount_percent}% Extra
                        </Typography>
                      }
                    </Box>
                  ))}
                </Stack>
              </>
            ) : (
              <DialogContent dividers sx={{ pt: 1, pb: 0, border: 'none' }}>
                {(onCreate || onUpdate) && (
                  <TextField
                    fullWidth
                    label="Folder name"
                    value={folderName}
                    onChange={onChangeFolderName}
                    sx={{ mb: 3 }}
                  />
                )}
                <Upload multiple value={files} onDrop={handleDrop} onRemove={handleRemoveFile} />
              </DialogContent>
            )}
          </>
        )}

        <DialogActions>
          {showPaymentDetails ? (
            <Button fullWidth variant="contained" color="primary" onClick={handleTopUp}>
              {/* <Button fullWidth variant="contained" color="primary" onClick={() => newFolder.onFalse()}> */}
              Press To Topup
            </Button>
          ) : credit ? (
            <>
              <Button fullWidth variant="contained" color="primary" onClick={onClose}>
                Cancel
              </Button>
              <Button
                fullWidth
                variant="contained"
                color="warning"
                onClick={() => {
                  if (country === 'India') {
                    if (selectedAmount >= 50) {
                      setShowPaymentDetails(true);
                    } else {
                      toast.error('Minimum amount should be ₹50');
                    }
                  } else {
                    if (selectedAmount >= 5) {
                      setShowPaymentDetails(true);
                    } else {
                      toast.error('Minimum amount should be $5');
                    }
                  }
                }}
              >
                Next
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="contained"
                startIcon={<Iconify icon="eva:cloud-upload-fill" />}
                onClick={handleUpload}
              >
                Upload
              </Button>
              {!!files.length && (
                <Button variant="outlined" color="inherit" onClick={handleRemoveAllFiles}>
                  Remove all
                </Button>
              )}
              {(onCreate || onUpdate) && (
                <Stack direction="row" justifyContent="flex-end" flexGrow={1}>
                  <Button variant="soft" onClick={onCreate || onUpdate}>
                    {onUpdate ? 'Save' : 'Create'}
                  </Button>
                </Stack>
              )}
            </>
          )}
        </DialogActions>
      </Dialog>
      <Dialog fullWidth maxWidth="xs" open={paymentSuccessOpen}>
        <Box sx={{ justifyContent: 'center', display: 'flex', p: 1 }}>
          <Iconify icon="material-symbols:check-circle" color="#42ccb4" width={52} height={52} />
        </Box>
        <DialogTitle sx={{ textAlign: 'center', p: 3 }}>Payment Successful!</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ textAlign: 'center' }}>
            <Typography variant="body1">
              {paymentSuccessOutput?.msg ||
                "Congratulations! You've successfully recharged your wallet"}
            </Typography>
            <Typography variant="body2">
              <strong>Recharge Amount:</strong> {country === 'India' ? '₹' : '$'}{paymentSuccessOutput?.reacharge_amount || 0}
            </Typography>
            <Typography variant="body2">
              <strong>Credit Top-Up:</strong> {paymentSuccessOutput?.credit_topup || 0}
            </Typography>
            <Typography variant="body2">
              <strong>Credit Earned:</strong> {paymentSuccessOutput?.credit_earned || 0}
            </Typography>
            <Typography variant="body2">
              <strong>Transaction ID:</strong> {paymentSuccessOutput?.transaction_id || 'N/A'}
            </Typography>
            {paymentSuccessOutput?.scratch_card && (
              <Typography variant="body2" color="success.main">
                Congratulations! You received one scratch card.
              </Typography>
            )}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button
            fullWidth
            variant="contained"
            color="primary"
            onClick={() => {
              setPaymentSuccessOutput({});
              setPaymentSuccessOpen(false);
            }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
