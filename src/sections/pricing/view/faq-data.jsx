import { Typography, Box } from '@mui/material';

export const getFaqData = (isDark) => [
    {
        question: 'What's included in the Starter plan?',
    answer: (
            <>
                <Typography sx={{ color: isDark ? '#b0b0b0' : '#666' }}>
                    The Starter plan offers basic access with:
                </Typography>
                <Box
                    component="ul"
                    sx={{
                        ml: 2,
                        color: isDark ? '#b0b0b0' : '#666',
                        listStyleType: 'disc',
                        listStylePosition: 'inside',
                    }}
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
                <Typography sx={{ color: isDark ? '#b0b0b0' : '#666' }}>
                    The Pro plan is our most popular tier, providing:
                </Typography>
                <Box
                    component="ul"
                    sx={{
                        ml: 2,
                        color: isDark ? '#b0b0b0' : '#666',
                        listStyleType: 'disc',
                        listStylePosition: 'inside',
                    }}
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
    question: 'What's special about the Team plan ? ',
    answer: (
        <>
            <Typography sx={{ color: isDark ? '#b0b0b0' : '#666' }}>
                The Team plan is the most powerful plan with:
            </Typography>
            <Box
                component="ul"
                sx={{
                    ml: 2,
                    color: isDark ? '#b0b0b0' : '#666',
                    listStyleType: 'disc',
                    listStylePosition: 'inside',
                }}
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
                <Typography sx={{ color: isDark ? '#b0b0b0' : '#666' }}>
                    Yearly plans offer better value:
                </Typography>
                <Box
                    component="ul"
                    sx={{
                        ml: 2,
                        color: isDark ? '#b0b0b0' : '#666',
                        listStyleType: 'disc',
                        listStylePosition: 'inside',
                    }}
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
                <Typography sx={{ color: isDark ? '#b0b0b0' : '#666' }}>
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
                <Typography sx={{ color: isDark ? '#b0b0b0' : '#666' }}>
                    When your credits are exhausted, you can:
                </Typography>
                <Box
                    component="ul"
                    sx={{
                        ml: 2,
                        color: isDark ? '#b0b0b0' : '#666',
                        listStyleType: 'disc',
                        listStylePosition: 'inside',
                    }}
                >
                    <li>Top-up your wallet with additional credits</li>
                    <li>Get a discount based on your current plan (5% to 25%)</li>
                </Box>
            </>
        ),
  },
{
    question: 'How do I upgrade or switch my plan?',
        answer: 'You can switch or upgrade plans at any time from your account's billing settings.',
},
{
    question: 'Are taxes included in the price?',
        answer: (
            <>
                <Typography sx={{ color: isDark ? '#b0b0b0' : '#666' }}>
                    No, taxes like GST or VAT are calculated at checkout based on your region.
                </Typography>
            </>
        ),
  },
{
    question: 'Can I cancel my subscription?',
        answer: (
            <>
                <Typography sx={{ color: isDark ? '#b0b0b0' : '#666' }}>
                    Yes, you can cancel anytime. Your access continues until the end of the billing cycle.
                </Typography>
            </>
        ),
  },
{
    question: 'Is there a free trial?',
        answer: (
            <>
                <Typography sx={{ color: isDark ? '#b0b0b0' : '#666' }}>
                    We do not offer a free trial, but new users receive 25 free credits as a signup bonus.
                </Typography>
            </>
        ),
  },
{
    question: 'How are credits calculated or charged per action?',
        answer: (
            <>
                <Typography sx={{ color: isDark ? '#b0b0b0' : '#666' }}>
                    Credits are based on currency:
                </Typography>
                <Box
                    component="ul"
                    sx={{
                        ml: 2,
                        color: isDark ? '#b0b0b0' : '#666',
                        listStyleType: 'disc',
                        listStylePosition: 'inside',
                    }}
                >
                    <li>1 INR = 1 Credit</li>
                    <li>$1 (USD) = 50 Credits</li>
                </Box>
                <Typography sx={{ color: isDark ? '#b0b0b0' : '#666' }}>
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
                <Typography sx={{ color: isDark ? '#b0b0b0' : '#666' }}>
                    Yes, all plans auto-renew based on their billing cycle:
                </Typography>
                <Box
                    component="ul"
                    sx={{
                        ml: 2,
                        color: isDark ? '#b0b0b0' : '#666',
                        listStyleType: 'disc',
                        listStylePosition: 'inside',
                    }}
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
                    sx={{
                        ml: 2,
                        color: isDark ? '#b0b0b0' : '#666',
                        listStyleType: 'disc',
                        listStylePosition: 'inside',
                    }}
                >
                    <li>
                        <strong>For a new subscription:</strong> If the payment fails but the money is deducted
                        from your account, please contact us at{' '}
                        <a href="mailto:info@speedychat.io" style={{ color: isDark ? '#90CAF9' : 'inherit' }}>
                            info@speedychat.io
                        </a>{' '}
                        for assistance.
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
                <Typography sx={{ color: isDark ? '#b0b0b0' : '#666' }}>
                    You can cancel your subscription at any time, but no refunds will be issued for the
                    remaining period.
                </Typography>
            </>
        ),
  },
];
