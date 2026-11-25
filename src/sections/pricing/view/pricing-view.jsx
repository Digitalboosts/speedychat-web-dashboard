import React, { useCallback, useEffect, useState, useMemo } from 'react';
import {
  Container,
  Grid,
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Tabs,
  Tab,
  Chip,
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  useTheme,
  useMediaQuery,
  Divider,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import StarIcon from '@mui/icons-material/Star';
import CrownIcon from '@mui/icons-material/EmojiEvents';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import PixIcon from '@mui/icons-material/Pix';
import {
  getActiveSubscription,
  getAllPricing,
  walletBalance,
  walletTransactionHistory,
} from 'src/redux/authReducer/action';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import dayjs from 'dayjs';
import { useLocation, useSearchParams } from 'react-router-dom';
import { useNavigate, useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { View } from '@react-pdf/renderer';
import AuthModal from 'src/components/authModal/authModal';
import { Helmet } from 'react-helmet-async';
import { CONFIG } from 'src/config-global';
import { logger } from 'src/utils/logger';
const API_KEY = import.meta.env.VITE_API_BASE_URL;
// Update StyledCard to apply different background colors based on badge type

const StyledCard = styled(Card)(({ theme, isPopular, badge }) => {
  const isDarkMode = theme.palette.mode === 'dark';

  return {
    borderRadius: '20px',
    boxShadow: isDarkMode
      ? '0 4px 20px rgba(0, 0, 0, 0.5)'
      : '0 4px 20px rgba(0, 0, 0, 0.1)',
    border: isPopular ? `2px solid ${theme.palette.primary.main}` : 'none',
    position: 'relative',
    background: isDarkMode
      ? badge === 'Most popular'
        ? 'linear-gradient(180deg, #1a3a52 0%, #2c5f7f 100%)'
        : badge === 'Most powerful'
          ? 'linear-gradient(180deg, #3d3020 0%, #5c4a2f 100%)'
          : 'linear-gradient(180deg, #1e1e1e 0%, #2d2d2d 100%)'
      : badge === 'Most popular'
        ? 'linear-gradient(180deg, #E6F0FA 0%, #B3E5FC 100%)'
        : badge === 'Most powerful'
          ? 'linear-gradient(180deg, #FFF8E1 0%, #FFE082 100%)'
          : 'linear-gradient(180deg, #E6F0FA 0%, #FFFFFF 100%)',
    padding: theme.spacing(2),
    textAlign: 'center',
    height: '100%',
    [theme.breakpoints.down('sm')]: {
      padding: theme.spacing(1.5),
      borderRadius: '16px',
    },
  };
});

const StyledChip = styled(Chip)(({ theme, label }) => ({
  position: 'absolute',
  top: theme.spacing(2),
  right: theme.spacing(2),
  backgroundColor: label === 'Most popular' ? '#FCE4EC' : '#1e1e1e',
  color: label === 'Most popular' ? '#D81B60' : '#FFB300',
  fontWeight: 'bold',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.spacing(0.5),
  [theme.breakpoints.down('sm')]: {
    top: theme.spacing(1.5),
    right: theme.spacing(1.5),
    fontSize: '0.75rem',
    padding: theme.spacing(0.5),
  },
}));

const StyledDiscountChip = styled(Chip)(({ theme }) => ({
  ml: 1,
  background: 'linear-gradient(90deg, #FCE4EC 0%, #F8BBD0 100%)',
  color: '#D81B60',
  fontWeight: 'bold',
  fontSize: '0.85rem',
  padding: theme.spacing(0.5, 1),
  borderRadius: '16px',
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  display: 'flex',
  alignItems: 'center',
  width: '300px',
  margin: '15px auto 0 auto',
  gap: theme.spacing(0.5),
  '&:hover': {
    background: 'linear-gradient(90deg, #F8BBD0 0%, #FCE4EC 100%)',
  },
  [theme.breakpoints.down('sm')]: {
    width: '90%',
    fontSize: '0.75rem',
    padding: theme.spacing(0.4, 0.8),
  },
}));

const StyledButton = styled(Button)(({ theme }) => ({
  borderRadius: '24px',
  padding: theme.spacing(1.5, 4),
  textTransform: 'none',
  fontSize: '16px',
  fontWeight: 'bold',
  background: 'linear-gradient(90deg, #1976D2 0%, #42A5F5 100%)',
  color: '#FFFFFF',
  '&:hover': {
    background: 'linear-gradient(90deg, #1565C0 0%, #1E88E5 100%)',
  },
  width: '220px',
  [theme.breakpoints.down('sm')]: {
    width: '100%',
    fontSize: '14px',
    padding: theme.spacing(1, 2),
  },
}));

const ActiveButton = styled(Button)(({ theme }) => ({
  borderRadius: '24px',
  padding: theme.spacing(1.5, 3),
  textTransform: 'none',
  fontSize: '16px',
  fontWeight: 'bold',
  background: 'linear-gradient(90deg, #388E3C 0%, #66BB6A 100%)',
  color: '#FFFFFF',
  '&:hover': {
    background: 'linear-gradient(90deg, #2E7D32 0%, #43A047 100%)',
  },
  width: '220px',
  [theme.breakpoints.down('sm')]: {
    width: '100%',
    fontSize: '14px',
    padding: theme.spacing(1, 2),
  },
}));

const CancelButton = styled(Button)(({ theme }) => ({
  borderRadius: '24px',
  padding: theme.spacing(0.6, 3),
  textTransform: 'none',
  fontSize: '16px',
  fontWeight: 'bold',
  border: '1px solid red',
  color: 'red',
  width: '220px',
  [theme.breakpoints.down('sm')]: {
    width: '100%',
    fontSize: '14px',
    padding: theme.spacing(0.5, 2),
  },
}));

const PlanFeature = styled(Box)(({ theme }) => {
  const isDarkMode = theme.palette.mode === 'dark';

  return {
    display: 'flex',
    alignItems: 'center',
    marginBottom: theme.spacing(1),
    '& svg': {
      color: theme.palette.primary.main,
      marginRight: theme.spacing(1),
    },
    [theme.breakpoints.down('sm')]: {
      marginBottom: theme.spacing(0.8),
      '& svg': {
        fontSize: '1rem',
      },
    },
  };
});

const getFaqData = (isDark) => [
  {
    question: 'What’s included in the Starter plan?',
    answer: (
      <>
        <Typography sx={{ color: '#666' }}>The Starter plan offers basic access with:</Typography>
        <Box
          component="ul"
          sx={{ ml: 2, color: '#666', listStyleType: 'disc', listStylePosition: 'inside' }}
        >
          <li>200 monthly credits (or 2400 yearly)</li>
          <li>₹199/month or ₹1920/year</li>
          <li>5% monthly or 10% yearly wallet top-up discount</li>
          <li>Ideal for light users</li>
        </Box>
      </>
    ),
  },
  {
    question: 'What do I get in the Pro plan?',
    answer: (
      <>
        <Typography sx={{ color: '#666' }}>
          The Pro plan is our most popular tier, providing:
        </Typography>
        <Box
          component="ul"
          sx={{ ml: 2, color: '#666', listStyleType: 'disc', listStylePosition: 'inside' }}
        >
          <li>440 monthly credits (or 4800 yearly)</li>
          <li>₹399/month or ₹3831/year</li>
          <li>10% monthly or 20% yearly wallet top-up discount</li>
          <li>Best value for moderate to high usage</li>
        </Box>
      </>
    ),
  },
  {
    question: 'What’s special about the Team plan?',
    answer: (
      <>
        <Typography sx={{ color: '#666' }}>
          The Team plan is the most powerful plan with:
        </Typography>
        <Box
          component="ul"
          sx={{ ml: 2, color: '#666', listStyleType: 'disc', listStylePosition: 'inside' }}
        >
          <li>1150 monthly credits or 12000 yearly</li>
          <li>₹999/month or ₹9600/year</li>
          <li>15% monthly or 25% yearly wallet top-up discount</li>
          <li>Best for teams and power users needing high volume access</li>
        </Box>
      </>
    ),
  },
  {
    question: 'What is the benefit of choosing a yearly plan over a monthly plan?',
    answer: (
      <>
        <Typography sx={{ color: '#666' }}>Yearly plans offer better value:</Typography>
        <Box
          component="ul"
          sx={{ ml: 2, color: '#666', listStyleType: 'disc', listStylePosition: 'inside' }}
        >
          <li>Up to 25% extra discount on wallet top-ups</li>
          <li>Better cost per credit ratio</li>
          <li>One-time annual billing avoids monthly renewal hassle</li>
        </Box>
      </>
    ),
  },
  {
    question: 'Do unused credits roll over to the next month?',
    answer: (
      <>
        <Typography sx={{ color: '#666' }}>
          No, credits do not roll over. Each month or year, your credit quota resets based on your
          plan.
        </Typography>
      </>
    ),
  },
  {
    question: 'What happens when I run out of credits?',
    answer: (
      <>
        <Typography sx={{ color: '#666' }}>When your credits are exhausted, you can:</Typography>
        <Box
          component="ul"
          sx={{ ml: 2, color: '#666', listStyleType: 'disc', listStylePosition: 'inside' }}
        >
          <li>Top-up your wallet with additional credits</li>
          <li>Get a discount based on your current plan (5% to 25%)</li>
        </Box>
      </>
    ),
  },
  {
    question: 'How do I upgrade or switch my plan?',
    answer: 'You can switch or upgrade plans at any time from your account’s billing settings.',
  },
  {
    question: 'Are taxes included in the price?',
    answer: (
      <>
        <Typography sx={{ color: '#666' }}>
          No, taxes like GST or VAT are calculated at checkout based on your region.
        </Typography>
      </>
    ),
  },
  {
    question: 'Can I cancel my subscription?',
    answer: (
      <>
        <Typography sx={{ color: '#666' }}>
          Yes, you can cancel anytime. Your access continues until the end of the billing cycle.
        </Typography>
      </>
    ),
  },
  {
    question: 'Is there a free trial?',
    answer: (
      <>
        <Typography sx={{ color: '#666' }}>
          We do not offer a free trial, but new users receive 25 free credits as a signup bonus.
        </Typography>
      </>
    ),
  },
  {
    question: 'How are credits calculated or charged per action?',
    answer: (
      <>
        <Typography sx={{ color: '#666' }}>Credits are based on currency:</Typography>
        <Box
          component="ul"
          sx={{ ml: 2, color: '#666', listStyleType: 'disc', listStylePosition: 'inside' }}
        >
          <li>1 INR = 1 Credit</li>
          <li>$1 (USD) = 50 Credits</li>
        </Box>
        <Typography sx={{ color: '#666' }}>
          The number of credits required for each feature depends on the complexity of the task or
          generation.
        </Typography>
      </>
    ),
  },
  {
    question: 'Do plans auto-renew?',
    answer: (
      <>
        <Typography sx={{ color: '#666' }}>
          Yes, all plans auto-renew based on their billing cycle:
        </Typography>
        <Box
          component="ul"
          sx={{ ml: 2, color: '#666', listStyleType: 'disc', listStylePosition: 'inside' }}
        >
          <li>Monthly plans renew every month</li>
          <li>Annual plans renew yearly</li>
        </Box>
      </>
    ),
  },
  {
    question: 'What happens if my payment fails?',
    answer: (
      <>
        <Box
          component="ul"
          sx={{ ml: 2, color: '#666', listStyleType: 'disc', listStylePosition: 'inside' }}
        >
          <li>
            <strong>For a new subscription:</strong> If the payment fails but the money is deducted
            from your account, please contact us at{' '}
            <a href="mailto:info@speedychat.io">info@speedychat.io</a> for assistance.
          </li>
          <li>
            <strong>For an active subscription (on renewal):</strong> If your payment fails during
            renewal, your subscription will be cancelled for that billing period. You can reactivate
            it anytime from your billing settings.
          </li>
        </Box>
      </>
    ),
  },
  {
    question: 'What happens if I cancel my subscription?',
    answer: (
      <>
        <Typography sx={{ color: '#666' }}>
          You can cancel your subscription at any time, but no refunds will be issued for the
          remaining period.
        </Typography>
      </>
    ),
  },
];

export function PricingView() {
  const [billing, setBilling] = useState('monthly');
  const [expanded, setExpanded] = useState('panel0');
  const [isIndia, setIsIndia] = useState(null);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [authModalVisible, setAuthModalVisible] = useState(false);
  const dispatch = useDispatch();
  const { token, freeToken, isAuth, allPricing, activeSubscription } = useSelector(
    (store) => store.AuthReducer
  );
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const parms = useParams();
  logger.log("parms", parms);
  const metadata = { title: `Payment - ${CONFIG.site.name}` };

  const location = useLocation();
  const paymentResponse = location.state?.paymentResponse;
  const [searchParams, setSearchParams] = useSearchParams();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  // logger.log('activeSubscription:', activeSubscription);
  const activePlanName =
    activeSubscription && activeSubscription?.plan_details?.name?.toLowerCase();
  const activeBillingCycle = activeSubscription && activeSubscription?.plan_details?.billing_cycle;
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  // logger.log('xxxxL:', allPricing);
  logger.log('isSubscriptionModalOpen', isSubscriptionModalOpen);
  logger.log('activeSubscription', activeSubscription);
  const navigate = useNavigate();

  const faqData = useMemo(() => getFaqData(isDark), [isDark]);
  useEffect(() => {
    dispatch(getActiveSubscription(token.access));
    dispatch(getAllPricing(isAuth ? token.access : freeToken));
  }, [dispatch]);
  logger.log('Payment Response:', paymentResponse);

  useEffect(() => {
    // Mock location detection for demo
    setIsIndia(true);
  }, []);

  const { allMessage } = useSelector((store) => store.AuthReducer);
  // logger.log("ssssallMessage", allMessage)
  const chatPrice = allMessage
    .filter((tool) => tool.tool_name === 'Chat')
    .map((tool) => tool.price)[0];
  const fileChatPrice = allMessage
    .filter((tool) => tool.tool_name === 'Chat File Upload')
    .map((tool) => tool.price)[0];

  const DAILY_FREE_MESSAGES = allMessage
    .filter((tool) => tool.tool_name === 'DAILY_FREE_MESSAGES')
    .map((tool) => tool.price)[0];
  const PAID_MESSAGES_LIMIT = allMessage
    .filter((tool) => tool.tool_name === 'PAID_MESSAGES_LIMIT')
    .map((tool) => tool.price)[0];
  const DAILY_FREE_AI_ASSISTANT_LIMIT = allMessage
    .filter((tool) => tool.tool_name === 'DAILY_FREE_AI_ASSISTANT_LIMIT')
    .map((tool) => tool.price)[0];

  const aiAssistantPrice = allMessage
    .filter((tool) => tool.tool_name === 'AiAssistance')
    .map((tool) => tool.price)[0];
  const summrizerPrice = allMessage
    .filter((tool) => tool.tool_name === 'Summarizer')
    .map((tool) => tool.price)[0];
  const imageToTextPrice = allMessage
    .filter((tool) => tool.tool_name === 'Image to Text')
    .map((tool) => tool.price)[0];
  const scanToNativePrice = allMessage
    .filter((tool) => tool.tool_name === 'Scanned to Native PDF')
    .map((tool) => tool.price)[0];
  const pptGeneratorPrice = allMessage
    .filter((tool) => tool.tool_name === 'PPT Generator')
    .map((tool) => tool.price)[0];
  const humanizeContentPrice = allMessage
    .filter((tool) => tool.tool_name === 'Humanize Content')
    .map((tool) => tool.price)[0];
  const assuredSeoPrice = allMessage
    .filter((tool) => tool.tool_name === 'Assured SEO')
    .map((tool) => tool.price)[0];
  const resumePrice = allMessage
    .filter((tool) => tool.tool_name === 'Resume Builder')
    .map((tool) => tool.price)[0];
  const magicWritePrice = allMessage
    .filter((tool) => tool.tool_name === 'Magic Write paid 100 credits')
    .map((tool) => tool.price)[0];

  logger.log('AllMessage', allMessage);

  const toolsPricing = [
    // { name: 'Assured SEO', price: `${assuredSeoPrice} credits/response` },
    { name: 'Humanize Content', price: `${humanizeContentPrice} credits/100 words` },
    { name: 'PPT Generator', price: `${pptGeneratorPrice} credits/slides` },
    {
      name: 'Summarizer',
      price: `${summrizerPrice} credits/200 words or ${summrizerPrice} credits/page`,
    },
    { name: 'Image to Text', price: `${imageToTextPrice} credit/response` },
    { name: 'Scanned to Native PDF', price: `${scanToNativePrice} credits/page` },
    {
      name: 'AI Assistant',
      price: `${aiAssistantPrice} credits/response after ${DAILY_FREE_AI_ASSISTANT_LIMIT} free daily limit`,
    },
    {
      name: 'AI Chat',
      price: `${chatPrice} credits/${PAID_MESSAGES_LIMIT} responses after the free daily ${DAILY_FREE_MESSAGES} responses`,
    },
    { name: 'AI File Chat', price: `${fileChatPrice} credits/page` },
    { name: 'Resume Builder', price: `${resumePrice} credits/resume` },
    { name: 'Magic Write', price: `${magicWritePrice} credit/100 limits` },
  ];

  const handleCancelSubscription = async () => {
    const subscriptionId =
      activeSubscription && activeSubscription?.razorpay_details?.razorpay_subscription_id;
    try {
      const response = await axios.post(
        `${API_KEY}cancel/subscription/`,
        {
          razorpay_subscription_id: subscriptionId,
          cancel_at_cycle_end: true,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token.access}`, // Replace with your actual token
          },
        }
      );
      logger.log('Subscription cancelled:', response.data);
      dispatch(getActiveSubscription(token.access));
      dispatch(walletBalance(token));
      dispatch(walletTransactionHistory(token));
    } catch (error) {
      logger.error('Error cancelling subscription:', error);
    } finally {
      setIsCancelModalOpen(false);
    }
  };

  const handleBillingChange = useCallback((event, newValue) => {
    setBilling(newValue);
  }, []);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  const planOrder = ['starter', 'pro', 'team'];
  const baseMonthlyStarterINR = 200 / 199;
  const baseMonthlyStarterUSD = 200 / 4;

  const pricingPlan = allPricing
    .filter((plan) => plan.billing_cycle === billing)
    .sort(
      (a, b) => planOrder.indexOf(a.name.toLowerCase()) - planOrder.indexOf(b.name.toLowerCase())
    )
    .map((plan) => {
      const creditsPerINR = plan.credits_included / parseFloat(plan.price_inr);
      const creditsPerUSD = plan.credits_included / parseFloat(plan.price_usd);

      const creditEfficiencyINR =
        ((creditsPerINR - baseMonthlyStarterINR) / baseMonthlyStarterINR) * 100;
      const creditEfficiencyUSD =
        ((creditsPerUSD - baseMonthlyStarterUSD) / baseMonthlyStarterUSD) * 100;

      return {
        name: plan.name.charAt(0).toUpperCase() + plan.name.slice(1),
        description: plan.plan_details.details1[2],
        price: isIndia ? `₹${Math.round(plan.price_inr)}` : `$${Math.round(plan.price_usd)}`,
        billingCycle: plan.billing_cycle === 'yearly' ? 'Billed annually' : 'Billed monthly',
        badge: plan.name === 'pro' ? 'Most popular' : plan.name === 'team' ? 'Most powerful' : null,
        isPopular: plan.name === 'pro',
        features: [...plan.plan_details.details1],
        includes: [],
        razorpay_planId: plan?.plan_details?.razorpay_plan_ids?.inr,
        plan_id: plan?.id,
        planDetails: plan?.plan_details,
        indian: true,
        credits: plan.credits_included,
        topUp_cashback: plan.pay_per_use_discount_percent,
        extra_credit: Math.floor(
          ((plan.credits_included - parseFloat(plan?.price_inr)) / parseFloat(plan?.price_inr)) *
          100
        ),
      };
    });

  //   const price = parseFloat(selectedPlan?.price_inr);
  // const credits = selectedPlan?.credits_included;
  // const extraPercent = Math.floor(((credits - price) / price) * 100);

  // logger.log('pricingPlan:', pricingPlan);

  const handleClick = (plan) => {
    // logger.log('plan:', plan);
    const selectedPlanName = plan?.name;
    const selectedAmount = plan?.price;
    const selectedPlanId = plan?.razorpay_planId;
    isAuth
      ? navigate('/checkout', {
        state: {
          plan: plan,
        },
      })
      : setAuthModalVisible(true);
  };
  const handleGoToPricing = () => {
    navigate('/pricing');
    setIsSubscriptionModalOpen(false);
  };
  useEffect(() => {
    const paymentStatus = searchParams.get('payment');
    if (paymentStatus === 'success') {
      setIsSubscriptionModalOpen(true);

      // Clear param from URL without reload
      searchParams.delete('payment');
      setSearchParams(searchParams, { replace: true }); // updates URL silently
    }
  }, []);
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>
      <Container maxWidth="lg" sx={{ py: { xs: 2, sm: 4, md: 6 } }}>
        <Stack sx={{ width: '100%', margin: 'auto' }}>
          <Box sx={{ textAlign: 'center', mb: { xs: 3, sm: 4, md: 5 } }}>
            <Typography variant={isMobile ? 'h4' : 'h2'} sx={{ fontWeight: '400', mb: 2 }}>
              Choose the plan that’s right for you.
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
              <Tabs
                value={billing}
                onChange={handleBillingChange}
                TabIndicatorProps={{ style: { display: 'none' } }}
                sx={{
                  backgroundColor: isDark ? '#2d2d2d' : '#E3F2FD',
                  borderRadius: '50px',
                  padding: { xs: '4px', sm: '6px' },
                  minWidth: { xs: 'auto', sm: '300px' },
                }}
              >
                <Tab
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', color: isDark ? '#ffffff' : '#1e1e1e' }}>
                      Pay monthly
                    </Box>
                  }
                  value="monthly"
                  sx={{
                    textTransform: 'none',
                    fontWeight: 'bold',
                    color: billing === 'monthly'
                      ? (isDark ? '#90CAF9' : '#0D47A1')
                      : (isDark ? '#546E7A' : '#90CAF9'),
                    backgroundColor: billing === 'monthly'
                      ? (isDark ? '#1a1a1a' : '#FFFFFF')
                      : 'transparent',
                    borderRadius: '50px',
                    padding: { xs: '6px 20px', sm: '8px 35px' },
                    fontSize: { xs: '0.9rem', sm: '1rem' },
                  }}
                />
                <Tab
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', color: isDark ? '#ffffff' : '#1e1e1e' }}>
                      Pay yearly
                    </Box>
                  }
                  value="yearly"
                  sx={{
                    textTransform: 'none',
                    fontWeight: 'bold',
                    color: billing === 'yearly'
                      ? (isDark ? '#90CAF9' : '#0D47A1')
                      : (isDark ? '#546E7A' : '#90CAF9'),
                    backgroundColor: billing === 'yearly'
                      ? (isDark ? '#1a1a1a' : '#FFFFFF')
                      : 'transparent',
                    borderRadius: '50px',
                    padding: { xs: '6px 20px', sm: '8px 35px' },
                    fontSize: { xs: '0.9rem', sm: '1rem' },
                  }}
                />
              </Tabs>
            </Box>
            <StyledDiscountChip
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <StarIcon fontSize="small" />
                  <Typography variant="body2">Save up to 25% with a yearly plan</Typography>
                </Box>
              }
              size="small"
            />
          </Box>

          <Grid container spacing={{ xs: 2, sm: 3, md: 0 }} justifyContent="center">
            {pricingPlan.map((plan, index) => {
              {
                logger.log('Sourav:', plan);

              }
              const isActive = activeSubscription?.is_active === true &&
                plan.name.toLowerCase() === activePlanName &&
                plan?.billingCycle.includes(activeBillingCycle.slice(0, 4));

              return (
                <Grid
                  item
                  xs={12}
                  sm={6}
                  md={4}
                  key={index}
                  sx={{
                    mt: { xs: 0, md: index === 0 || index === 2 ? 4 : 0 },
                  }}
                >
                  <StyledCard
                    isPopular={plan.isPopular}
                    badge={plan.badge}
                    sx={{
                      textAlign: 'left',
                      ...(isMobile
                        ? {} // Mobile: Use default borderRadius from StyledCard (20px)
                        : isTablet
                          ? {
                            borderRadius: '20px', // Tablet: Force all corners to 20px
                          }
                          : {
                            // Desktop: Apply existing border radius and middle card enhancements
                            borderTopRightRadius: index === 0 ? 0 : '20px',
                            borderTopLeftRadius: index === 2 ? 0 : '20px',
                            borderBottomRightRadius: index === 0 ? 0 : '20px',
                            borderBottomLeftRadius: index === 2 ? 0 : '20px',
                            ...(index === 1 && {
                              transform: 'scale(1.05)', // Slightly scale up the middle card
                              zIndex: 2, // Ensure it overlaps if needed
                              paddingTop: theme.spacing(3), // Increase top padding
                              paddingBottom: theme.spacing(3), // Increase bottom padding
                              marginBottom: theme.spacing(-2), // Shift down to extend bottom
                            }),
                          }),
                    }}
                  >
                    {plan.badge && (
                      <StyledChip
                        label={
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            {plan.badge === 'Most popular' && <StarIcon fontSize="small" />}
                            {plan.badge === 'Most powerful' && <CrownIcon fontSize="small" />}
                            {plan.badge}
                          </Box>
                        }
                        sx={{
                          backgroundColor: isDark && '#fff',
                          color: isDark && '#0D47A1',
                          fontWeight: 'bold',
                        }}
                      />
                    )}
                    <CardContent>
                      <Typography
                        variant={isMobile ? 'h5' : 'h3'}
                        sx={{ fontWeight: 'bold', color: isDark ? '#ffffff' : '#002253' }}
                      >
                        {plan.name}
                      </Typography>
                      <Typography variant="body2" sx={{ color: isDark ? '#b0b0b0' : '#546E7A', mt: 1, mb: 2 }}>
                        {plan.description}
                      </Typography>
                      <Box
                        sx={{
                          display: 'flex',
                          flexDirection: 'row',
                          alignItems: 'center',
                          gap: '7px',
                        }}
                      >
                        <Typography
                          variant={isMobile ? 'h4' : 'h2'}
                          sx={{ fontWeight: 'bold', color: isDark ? '#ffffff' : '#002253' }}
                        >
                          {plan.price}
                        </Typography>
                        <Typography variant="body2" sx={{ color: isDark ? '#b0b0b0' : '#78909C' }}>
                          / {plan.billingCycle.slice(6)}
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ color: isDark ? '#b0b0b0' : '#78909C' }}>
                        {plan.billingCycle}
                      </Typography>
                      {plan.extra_credit > 0 && (
                        <Typography variant="body2" sx={{ color: isDark ? '#b0b0b0' : '#78909C' }}>
                          🎁{plan.extra_credit}% extra credits included
                        </Typography>
                      )}

                      {isActive ? (
                        <>
                          <ActiveButton sx={{ mt: 2, mb: 1 }}>Active subscription</ActiveButton>
                          <Typography
                            sx={{
                              fontSize: { xs: '12px', sm: '14px' },
                              // color: 'text.secondary',
                              mb: 1,
                              color: '#388E3C',
                              fontWeight: 'bold',
                            }}
                          >
                            Renews on{' '}
                            {new Date(
                              activeSubscription && activeSubscription?.end_date
                            ).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })}
                          </Typography>
                          <CancelButton sx={{ mb: 3 }} onClick={() => setIsCancelModalOpen(true)}>
                            Cancel Subscription
                          </CancelButton>
                        </>
                      ) : (
                        <StyledButton
                          onClick={() => {
                            handleClick(pricingPlan[index]);
                          }}
                          sx={{ mt: 2, mb: 3 }}
                        >
                          Get Started
                        </StyledButton>
                      )}

                      <Typography
                        variant="subtitle2"
                        sx={{ fontWeight: 'bold', color: isDark ? '#90CAF9' : '#0D47A1', marginBottom: '10px' }}
                      >
                        KEY FEATURES
                      </Typography>

                      <PlanFeature>
                        <CheckCircleIcon fontSize="small" />
                        <Typography
                          variant="body2"
                          sx={{ color: isDark ? '#b0b0b0' : '#546E7A', fontSize: { xs: '0.85rem', sm: '0.9rem' } }}
                        >
                          <b> Credits included: </b>
                          {plan.credits} Credits
                        </Typography>
                      </PlanFeature>
                      <PlanFeature>
                        <CheckCircleIcon fontSize="small" />
                        <Typography
                          variant="body2"
                          sx={{ color: isDark ? '#b0b0b0' : '#546E7A', fontSize: { xs: '0.85rem', sm: '0.9rem' } }}
                        >
                          <b> Topup cashback: </b> {plan.topUp_cashback}%
                        </Typography>
                      </PlanFeature>
                      <PlanFeature>
                        <CheckCircleIcon fontSize="small" />
                        <Typography
                          variant="body2"
                          sx={{ color: isDark ? '#b0b0b0' : '#546E7A', fontSize: { xs: '0.85rem', sm: '0.9rem' } }}
                        >
                          <b>Chat:</b> 30 messages per day (FREE)
                        </Typography>
                      </PlanFeature>
                      <PlanFeature>
                        <CheckCircleIcon fontSize="small" />
                        <Typography
                          variant="body2"
                          sx={{ color: isDark ? '#b0b0b0' : '#546E7A', fontSize: { xs: '0.85rem', sm: '0.9rem' } }}
                        >
                          <b>AI Assistant:</b> 5 interations per day (FREE)
                        </Typography>
                      </PlanFeature>
                      <PlanFeature>
                        <CheckCircleIcon fontSize="small" />
                        <Typography
                          variant="body2"
                          sx={{ color: isDark ? '#b0b0b0' : '#546E7A', fontSize: { xs: '0.85rem', sm: '0.9rem' } }}
                        >
                          <b>Utility Tools:</b> 10+ Utility tools (FREE)
                        </Typography>
                      </PlanFeature>
                      <PlanFeature>
                        {' '}
                        {/* Use idx + 1 to keep keys unique */}
                        <CheckCircleIcon fontSize="small" />
                        <Typography
                          variant="body2"
                          sx={{ color: isDark ? '#b0b0b0' : '#546E7A', fontSize: { xs: '0.85rem', sm: '0.9rem' } }}
                        >
                          {plan.features[1]}
                        </Typography>
                      </PlanFeature>

                      {plan.includes.length > 0 && (
                        <>
                          <Typography
                            variant="subtitle2"
                            sx={{ fontWeight: 'bold', color: isDark ? '#90CAF9' : '#0D47A1', mt: 2 }}
                          >
                            {plan.name === 'Starter'
                              ? 'STARTER PLAN INCLUDES...'
                              : plan.name === 'Pro'
                                ? 'INCLUDES EVERYTHING IN STARTER, AND...'
                                : 'INCLUDES EVERYTHING IN PRO, AND...'}
                          </Typography>
                          {plan.includes.map((item, idx) => (
                            <PlanFeature key={idx}>
                              <CheckCircleIcon fontSize="small" />
                              <Typography
                                variant="body2"
                                sx={{ color: isDark ? '#b0b0b0' : '#546E7A', fontSize: { xs: '0.85rem', sm: '0.9rem' } }}
                              >
                                {item}
                              </Typography>
                            </PlanFeature>
                          ))}
                        </>
                      )}
                    </CardContent>
                  </StyledCard>
                </Grid>
              );
            })}
          </Grid>

          <Box sx={{ mt: { xs: 3, sm: 4, md: 6 } }}>
            <Typography
              variant={isMobile ? 'h5' : 'h4'}
              sx={{
                fontWeight: 600,
                textAlign: 'center',
                color: isDark ? '#ffffff' : '#002253',
                mb: 4,
              }}
            >
              All Tools Pricing
            </Typography>
            <Grid container spacing={{ xs: 2, sm: 3, md: 3 }} justifyContent="center">
              {toolsPricing.map((tool, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <StyledCard
                    sx={{
                      background: isDark
                        ? 'linear-gradient(180deg, #1a3a52 0%, #2d2d2d 100%)'
                        : 'linear-gradient(180deg, #E6F0FA 0%, #FFFFFF 100%)',
                      textAlign: 'left',
                    }}
                  >
                    <CardContent>
                      <Typography
                        variant={isMobile ? 'h6' : 'h5'}
                        sx={{ fontWeight: 'bold', color: isDark ? '#ffffff' : '#002253' }}
                      >
                        {tool.name}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: isDark ? '#b0b0b0' : '#546E7A',
                          mt: 1,
                          mb: 2,
                          fontSize: { xs: '0.85rem', sm: '0.9rem' },
                        }}
                      >
                        {tool.price}
                      </Typography>
                      <PlanFeature>
                        <CheckCircleIcon fontSize="small" />
                        <Typography
                          variant="body2"
                          sx={{ color: isDark ? '#b0b0b0' : '#546E7A', fontSize: { xs: '0.85rem', sm: '0.9rem' } }}
                        >
                          {isIndia ? '1 Credit = 1 INR' : '50 Credits = 1 USD'}
                        </Typography>
                      </PlanFeature>
                    </CardContent>
                  </StyledCard>
                </Grid>
              ))}
            </Grid>
          </Box>

          <Box maxWidth="md" sx={{ mt: { xs: 3, sm: 4 }, mb: 4, mx: 'auto', px: { xs: 1, sm: 2 } }}>
            <Typography
              variant={isMobile ? 'h5' : 'h4'}
              gutterBottom
              sx={{
                color: theme.palette.primary.dark,
                fontWeight: 600,
                textAlign: 'center',
                mb: 4,
              }}
            >
              Frequently Asked Questions
            </Typography>

            {faqData.map((faq, index) => (
              <Accordion
                key={index}
                expanded={expanded === `panel${index}`}
                onChange={handleChange(`panel${index}`)}
                sx={{
                  borderTop: '1px solid #e0e0e0',
                  overflow: 'hidden',
                  boxShadow: 'none',
                  '&:before': { display: 'none' },
                  mb: 1,
                }}
              >
                <AccordionSummary
                  expandIcon={
                    expanded === `panel${index}` ? (
                      <ExpandLessIcon color="primary" />
                    ) : (
                      <ExpandMoreIcon color="primary" />
                    )
                  }
                  aria-controls={`panel${index}bh-content`}
                  id={`panel${index}bh-header`}
                  sx={{
                    backgroundColor: isDark ? '#2d2d2d' : '#f9f9f9',
                    '&:hover': {
                      backgroundColor: isDark ? '#3d3d3d' : '#f1f1f1',
                    },
                    px: { xs: 1.5, sm: 2 },
                    py: 1.5,
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: { xs: '1rem', sm: '1.1rem' },
                      color: isDark ? '#ffffff' : '#333',
                      fontWeight: 500,
                    }}
                  >
                    {faq.question}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ px: { xs: 1.5, sm: 2 }, py: 1 }}>
                  {faq.answer}
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>

          <Dialog
            fullWidth
            maxWidth={isMobile ? 'xs' : 'xs'}
            open={isCancelModalOpen}
            onClose={() => setIsCancelModalOpen(false)}
          >
            <DialogTitle
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                fontWeight: 600,
                fontSize: { xs: '1.1rem', sm: '1.25rem' },
              }}
            >
              <InfoOutlinedIcon color="warning" />
              Confirm Cancellation
            </DialogTitle>

            <DialogContent>
              <Box display="flex" alignItems="center" gap={1} mb={1}>
                <ChatBubbleOutlineIcon color="primary" />
                <Typography
                  variant="body1"
                  fontWeight={500}
                  sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }}
                >
                  Are you sure you want to cancel your subscription?
                </Typography>
              </Box>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ fontSize: { xs: '0.8rem', sm: '0.9rem' } }}
              >
                This action is irreversible and you may lose premium access.
              </Typography>
            </DialogContent>

            <DialogActions sx={{ px: { xs: 1.5, sm: 2 }, py: 3 }}>
              <Button
                onClick={() => setIsCancelModalOpen(false)}
                startIcon={<CancelOutlinedIcon />}
                sx={{ color: '#888', fontSize: { xs: '0.8rem', sm: '0.8rem' } }}
              >
                No, Keep Subscription
              </Button>
              <Button
                variant="contained"
                color="error"
                onClick={handleCancelSubscription}
                autoFocus
                sx={{ fontSize: { xs: '0.8rem', sm: '0.8rem' } }}
              >
                Yes, Cancel Subscription
              </Button>
            </DialogActions>
          </Dialog>
        </Stack>
        {/* 👉 Success Modal */}
        <Dialog open={isSubscriptionModalOpen} maxWidth="xs" fullWidth>
          <Stack alignItems="center" spacing={2} sx={{ py: 4, px: 3 }}>
            <CheckCircleOutlineIcon color="success" sx={{ fontSize: 60 }} />

            <DialogTitle sx={{ textAlign: 'center', p: 0 }}>Subscription Successful</DialogTitle>

            <DialogContent sx={{ textAlign: 'center' }}>
              <Typography variant="body1" fontWeight={500}>
                {`You've successfully subscribed to the ${activeSubscription?.plan_details?.name} plan.`}
              </Typography>

              <Divider sx={{ my: 2 }} />

              <Stack spacing={1} alignItems="flex-start" sx={{ textAlign: 'left' }}>
                <Typography variant="body2">
                  <strong>Plan:</strong> {activeSubscription?.plan_details?.name?.toUpperCase()} (
                  {activeSubscription?.plan_details?.billing_cycle})
                </Typography>
                <Typography variant="body2">
                  <strong>Subscription Amount:</strong> ₹{activeSubscription?.plan_details?.price_inr}{' '}
                  (excl. GST)
                </Typography>
                <Typography variant="body2">
                  <strong>Total Credits:</strong> {activeSubscription?.plan_details?.credits_included}
                </Typography>
                <Typography variant="body2">
                  <strong>Discount on Top-ups:</strong>{' '}
                  {activeSubscription?.pay_per_use_discount_percent}%
                </Typography>
                <Typography variant="body2">
                  <strong>Start Date:</strong>{' '}
                  {dayjs(activeSubscription?.start_date).format('D MMM YYYY')}
                </Typography>
                <Typography variant="body2">
                  <strong>Renewal Date:</strong>{' '}
                  {dayjs(activeSubscription?.end_date).format('D MMM YYYY')}
                </Typography>
                {activeSubscription?.subscription_terminate && (
                  <Typography variant="body2" color="error">
                    <strong>Terminated On:</strong>{' '}
                    {dayjs(activeSubscription?.subscription_terminate).format('D MMM YYYY')}
                  </Typography>
                )}
              </Stack>
            </DialogContent>

            <DialogActions
              sx={{ justifyContent: 'center', pb: 2, width: '100%' }}
              onClick={handleGoToPricing}
            >
              <Button variant="contained" sx={{ width: '100%' }}>
                Go to Pricing
              </Button>
            </DialogActions>
          </Stack>
        </Dialog>
        <AuthModal
          heading="Login to continue"
          description="Log in or sign up to access premium tools, file chat, AI Assistant, and more"
          isAuth={isAuth}
          visible={authModalVisible}
          onClose={() => setAuthModalVisible(false)}
          setAuthModalVisible={setAuthModalVisible} // Explicitly pass it here
        />
      </Container>
    </>
  );
}
