import React, { useState } from 'react';
import styles from './CheckoutPage.module.css';
import { useLocation } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Button, Checkbox, Dialog, DialogActions, DialogContent, DialogTitle, Divider, Stack, TextField, Typography } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useRouter } from 'src/routes/hooks';
import { getActiveSubscription, walletBalance, walletTransactionHistory } from 'src/redux/authReducer/action';
const API_KEY = import.meta.env.VITE_API_BASE_URL;
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import dayjs from 'dayjs';
import { logger } from 'src/utils/logger';
const CheckoutPage = () => {
  const location = useLocation();
  const { plan } = location.state || {};
  const [isGSTChecked, setIsGSTChecked] = useState(false);
  const [gstin, setGstin] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [paymentInProgress, setPaymentInProgress] = useState(false);
  const [loading, setLoading] = useState(false);
  const amount = Math.round(parseFloat(plan.price.replace(/[^\d.]/g, '')));
  const { token, allPricing } = useSelector((store) => store.AuthReducer);
  const router = useRouter();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const planName = plan?.name;
  const baseAmount = parseFloat(plan.price.replace(/[^\d.]/g, ''));
  const gstRate = plan.planDetails?.razorpay_plan_ids?.gst; // 18
  const gstAmount = +(baseAmount * (gstRate / 100)).toFixed(2);
  const totalAmount = +(baseAmount + gstAmount).toFixed(2);
  const indian = plan?.indian;
  const symbol = indian ? '₹' : '$';

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const generateSubscriptionId = async (planId) => {
    logger.log('PPlan:', planId);
    try {
      const response = await axios.post(
        `${API_KEY}create/subscription/id/?plan_id=${planId}`,
        {}, // No request body, since plan_id is in query param
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token?.access}`, // Token in Authorization header
          },
        }
      );

      logger.log('Subscription ID response:', response.data);
      return response.data;
    } catch (error) {
      logger.error('Error generating subscription ID:', error);
      // Axios throws an error with a response property
      if (error.response) {
        logger.error('Response data:', error.response.data);
        logger.error('Response status:', error.response.status);
      }
      return null;
    }
  };

  const afterPaymentSuccess = async (response, id) => {
    setPaymentInProgress(true);
    try {
      
      logger.log('after_payment_response:', response);

      const payload = {
        business_name: businessName,
        gstin: gstin,
        gst_amount: gstAmount,
        plan_id: id,
        paid_currency: indian ? 'INR' : 'USD',
        razorpay_payment_id: response.razorpay_payment_id,
        razorpay_subscription_id: response.razorpay_subscription_id,
        razorpay_signature: response.razorpay_signature,
      };

      logger.log('razorpay_payload:', payload);

      const res = await axios.post(`${API_KEY}plan/subscribe/`, payload, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token?.access}`,
        },
      });
      dispatch(walletBalance(token));
      dispatch(walletTransactionHistory(token));
      dispatch(getActiveSubscription(token.access));
      setPaymentInProgress(false);
      await navigate('/pricing?payment=success');

      logger.log('Subscription confirmed:', res.data);
      // 🚀 Handle success (e.g., redirect or show success message)
    } catch (error) {
      setPaymentInProgress(false);
      logger.error('Error confirming subscription:', error.response?.data || error.message);
      // ❗ Handle error (e.g., show error toast or retry logic)
    }
  };

  const subscribeUser = async (planId, id) => {
    // logger.log('planId:', planId);
    const razorpayLoaded = await loadRazorpayScript();
    const subscriptionId = await generateSubscriptionId(planId);
    // logger.log('razorpayLoaded:', razorpayLoaded);
    // logger.log('subscriptionId:', subscriptionId);
    if (!razorpayLoaded) {
      alert('Razorpay SDK failed to load.');
      return;
    }

    // if (subscriptionId.short_url) {
    //   window.location.href = subscriptionId.short_url;  // 🔁 redirect to Razorpay hosted page
    // }
    const options = {
      key: 'rzp_live_qZJewwi0gGUy4Y', // 🔐 Replace with your actual Razorpay Key ID
      subscription_id: subscriptionId?.subscription_id,
      name: 'SpeedyChat',
      description: 'Subscription Payment',
      handler: function (response) {
        // You get payment confirmation here
        // logger.log(response);
        // ✅ Send to backend: response.razorpay_payment_id, etc.
        const afterPayment = afterPaymentSuccess(response, id);
        logger.log('afterPayment:', afterPayment);
      },
      prefill: {
        name: 'John Doe',
        email: 'john@example.com',
      },
      theme: {
        color: '#3399cc',
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  // Function to handle checkbox change
  const handleGSTCheckChange = (event) => {
    setIsGSTChecked(event.target.checked);
  };

  const handleSubscribe = async () => {
    setLoading(true);
    try {
      await subscribeUser(
        indian
          ? plan?.planDetails?.razorpay_plan_ids?.inr
          : plan?.planDetails?.razorpay_plan_ids?.usd,
        plan?.plan_id
      );
      // await subscribeUser(indian ? 'plan_QVAu0Um97H150L' : 'plan_QVAu0Um97H150L', plan?.plan_id);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.checkoutContainer}>
      <div className={styles.checkoutHeader} />

      <div className={styles.checkoutWrapper}>
        {/* Left Panel */}
        <div className={styles.checkoutLeft}>
          <p className={styles.checkoutLabel}>Your Subscription at</p>
          <h2 className={styles.checkoutTitle}>EHATECH SERVICES PRIVATE LIMITED</h2>

          <div className={styles.planBox}>
            <div className={styles.planDetails}>
              <div>
                <p className={styles.planTitle}>Plan name: {planName}</p>
                <p className={styles.planDesc}>{plan?.description}</p>
                <p className={styles.planDesc}>Total Credits: {plan.credits} Credits</p>
                <p className={styles.planDesc}>
                  Base Price: {symbol}
                  {amount}.00
                </p>
              </div>
              <div className={styles.planAmount}>
                <p className={styles.amount}>
                  {' '}
                  {indian ? '₹' : '$'}
                  {totalAmount}
                </p>
                <p className={styles.amountDesc}>
                  {' '}
                  {plan.billin_cycle == 'Billed monthly'
                    ? 'Total billed for this month'
                    : 'Total billed for this year'}
                </p>
              </div>
            </div>

            {indian && (
              <Stack direction="row" alignItems="center" sx={{ mx: 2 }}>
                <Checkbox checked={isGSTChecked} onChange={handleGSTCheckChange} />
                <Box component="span" sx={{ color: 'text.secondary', ml: 1 }}>
                  I have a GSTIN
                </Box>
              </Stack>
            )}
            {isGSTChecked && (
              <Stack spacing={1} sx={{ margin: 2 }}>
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

            <div className={styles.planNote}>
              For any queries, please contact <a href="mailto:info@ehatech.co">info@ehatech.co</a>.
            </div>

            <div className={styles.planFooter}>
              <span>
                Payments Powered by
                <a href="https://razorpay.com" target="_blank" rel="noreferrer">
                  {' '}
                  razorpay.com
                </a>
              </span>
              <img src="https://razorpay.com/assets/razorpay-logo.svg" alt="Razorpay" />
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className={styles.checkoutRight}>
          <div className={styles.paymentSummary}>
            <h4>Payment Details</h4>
            <div className={styles.paymentLine}>
              <span>Base Price</span>
              <span>
                {symbol}
                {amount}.00
              </span>
            </div>
            <div className={styles.paymentLine}>
              <span>
                {' '}
                {indian ? 'GST' : 'TAX'} ({gstRate}%)
              </span>
              <span>
                {symbol}
                {gstAmount}
              </span>
            </div>

            <div className={styles.paymentLine} style={{ fontWeight: 'bold' }}>
              <span>Total Amount</span>
              <span>
                {symbol}
                {totalAmount}
              </span>
            </div>
          </div>
          <LoadingButton
            loading={loading}
            variant="contained"
            onClick={handleSubscribe}
            className={styles.subscribeButton}
          >
            Start Subscription
          </LoadingButton>
        </div>
      </div>
      <Dialog open={paymentInProgress} fullWidth maxWidth="xs">
        <DialogTitle sx={{ textAlign: 'center' }}>
          Processing Payment
        </DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 4 }}>
          <CheckCircleOutlineIcon color="primary" sx={{ fontSize: 50, mb: 2 }} />
          <Typography variant="body1" align="center">
            Please wait while we confirm your payment...
          </Typography>
        </DialogContent>
      </Dialog>

    </div>
  );
};

export default CheckoutPage;
