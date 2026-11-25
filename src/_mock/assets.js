// ----------------------------------------------------------------------
import pdfToJpg from "../assets/image/pdfToJpg.webp";
import imageToPdf from "../assets/image/img-to-pdf.webp";
import wordCount from "../assets/image/wordCount.webp";
import mmergePdf from "../assets/image/merge.webp";
import textToPdf from "../assets/image/textToPdf.webp";
import compressPdf from "../assets/image/compress.webp";
import docsToPdf from "../assets/image/docFile.webp";
import pdfSplitter from "../assets/image/splitter.webp";
import barcodeScanner from "../assets/image/barcode.webp";
import base64ToPdf from "../assets/image/base64-to-pdf.webp";
import pdfToBase64 from "../assets/image/pdf-to-base64.webp";
import zipExtractor from "../assets/image/zip-extractor.webp";
import assuredSeo from "../assets/image/assuredSeo.webp";
import humanizer from "../assets/image/humanizer.webp";
import pptGenerator from "../assets/image/ppt-generator.webp";
import summarizer from "../assets/image/summarizer_icon.webp";
import scanToText from "../assets/image/scan-to-text.webp";
import scanToNative from "../assets/image/pdf-to-native-pdf.webp";
import magicWrite from "../assets/image/magic-write.webp";
import resumeBuilder from "../assets/image/resume_builder.jpeg";


import unlockPdf from "../assets/image/unlock-pdf.webp";
export const _id = [...Array(40)].map(
  (_, index) => `e99f09a7-dd88-49d5-b1c8-1daf80c2d7b${index + 1}`
);
export const _slug = ['blog-outlines', 'blog-content', 'blog-topic-ideas'];
const addTargetBlank = (slug) => {
  return `<a href="${slug}" target="_blank">${slug}</a>`;
};

export const aiAssistant = [
  {
    id: 1,
    name: 'E-mail Tools',
    list: [
      {
        id: 1,
        icon: '📩',
        name: 'Generate Email',
        slug: 'generate-email',
        desc: 'Create your customized emails with our versatile tool, tailored to your needs in just a few clicks.',
      },
      {
        id: 2,
        icon: '✍️',
        name: 'Rewrite Email',
        slug: 'rewrite-email',
        desc: 'Upgrade your email clarity and add highlighted key points with our versatile tool.',
      },
      {
        id: 3,
        icon: '📤',
        name: 'Reply To Email',
        slug: 'reply-to-email',
        desc: 'Manage email responses with this tool to make clear communication!',
      },
      {
        id: 4,
        icon: '👥',
        name: 'Sales Email V1',
        slug: 'sales-email-v1',
        desc: 'Craft your sales emails that connect with your targeted audience, driving higher conversions effectively.',
      },
      {
        id: 5,
        icon: '🗣️',
        name: 'Sales Email V2',
        slug: 'sales-email-v2',
        desc: 'Generate effective sales email for your product to customize your brand and language.',
      },
      {
        id: 6,
        icon: '💰',
        name: 'Promotion Email',
        slug: 'promotion-email',
        desc: ' Boost your engagement to drive conversions and reach your audience effectively.',
      },
      {
        id: 7,
        icon: '〰',
        name: 'Email Subject Lines',
        slug: 'email-subject-lines',
        desc: 'Create interactive subject lines for higher open rates and engagement.',
      },
      {
        id: 8,
        icon: '😣',
        name: 'Abandoned Cart Emails',
        slug: 'abandoned-cart-emails',
        desc: 'Recapture your lost sales for restarting conversions by reminding users.',
      },
      {
        id: 9,
        icon: '🧲',
        name: 'Lead Magnet Ideas',
        slug: 'lead-magnet-ideas',
        desc: ' Attract leads effortlessly with creative, high-converting strategies for growth.',
      },
      {
        id: 10,
        icon: '📰',
        name: 'Newsletter Email',
        slug: 'newsletter-email',
        desc: 'Build your communications, engage subscribers, and amplify your reach with our powerful tool.',
      },
      {
        id: 11,
        icon: '📧',
        name: 'Cold Email',
        slug: 'cold-email',
        desc: 'An efficient tool for boosting connections, effective communication, and encouraging business growth effortlessly.',
      },
      {
        id: 12,
        icon: '👣',
        name: 'Follow Up Cold Email',
        slug: 'follow-up-cold-email',
        desc: 'Boost your engagement with this tool for effective communication.',
      },
    ],
  },
  {
    id: 2,
    name: 'HR Tools',
    list: [
      {
        id: 1,
        icon: '📇',
        name: 'Job Description Generator',
        slug: 'job-description-generator',
        desc: 'Instantly craft tailored job descriptions for diverse roles with ease.',
      },
      {
        id: 2,
        icon: '👨‍💻',
        name: 'Interview Scheduling Email Generator',
        slug: 'interview-scheduling-email-generator',
        desc: 'Schedule your effortless interviews for the hiring process.',
      },
      {
        id: 3,
        icon: '📧',
        name: 'Employee Confirmation Email',
        slug: 'employee-confirmation-email',
        desc: 'Rationalize HR processes for well-organized staff onboarding and communication.',
      },
      {
        id: 4,
        icon: '📩',
        name: 'On Boarding Process Email',
        slug: 'on-boarding-process-email',
        desc: 'Follow this tool for employee onboarding to simplify the process for flawless integration.',
      },
      {
        id: 5,
        icon: '📨',
        name: 'Job Rejection Email Generator',
        slug: 'job-rejection-email-generator',
        desc: 'Automate well-planned and professional job rejection emails with ease using this tool.',
      },
      {
        id: 6,
        icon: '👥',
        name: 'Employee Survey Questionnaire Generator',
        slug: 'employee-survey-questionnaire-generator',
        desc: 'Create tailored surveys for employees to gather insights and enhance workplace peace and productivity.',
      },
      {
        id: 7,
        icon: '🫂',
        name: 'Employee Referral Email Generator',
        slug: 'employee-referral-email-generator',
        desc: 'Boost hiring with ease. Generate employee referral emails for the recruitment process.',
      },
      {
        id: 8,
        icon: '❔',
        name: 'Exit Interview Questionnaire Generator',
        slug: 'exit-interview-questionnaire-generator',
        desc: 'Organize departures to gain insights and to improve retention.',
      },
      {
        id: 9,
        icon: '🧑',
        name: 'Interview Assessment Questionnaire Generator',
        slug: 'interview-assessment-questionnaire-generator',
        desc: 'Manage hiring with precision. Create interview questionnaires for deserving candidate assessments with ease.',
      },
      {
        id: 10,
        icon: '💬',
        name: 'Interview Feedback Or Ai Assesment Feedback',
        slug: 'interview-feedback-or-ai-assesment-feedback',
        desc: 'Enhance hiring decisions with insightful AI-driven feedback for success.',
      },
      {
        id: 11,
        icon: '🎈',
        name: 'Fun Friday Ideas',
        slug: 'fun-friday-ideas',
        desc: 'Get ideas of creativity and boost team morale with exciting and engaging activities.',
      },
      {
        id: 12,
        icon: '🎗️',
        name: 'Potential Candidate Reach Out Email Generator',
        slug: 'potential-candidate-reach-out-email-generator',
        desc: 'Automate your recruitment process with personalized emails to engage potential candidates.',
      },
    ],
  },
  {
    id: 3,
    name: 'Writing Assistant',
    list: [
      {
        id: 1,
        icon: '🤭',
        name: 'Add Emojis To Text',
        slug: 'add-emojis-to-text',
        desc: 'Play the power of expression perfect for creators, advertisers, and communicators. and get a companion for your text!',
      },
      {
        id: 2,
        icon: '✍️',
        name: 'Text Improver',
        slug: 'text-improver',
        desc: 'Improve your writing with a linguistic expert to enhance tone, precision, and diction.',
      },
      {
        id: 3,
        icon: '📂',
        name: 'Summarize Pro',
        slug: 'summarize-pro',
        desc: 'Summarize your lengthy content instantly and effortlessly to maximize productivity and comprehension.',
      },
      {
        id: 4,
        icon: '🆓',
        name: 'Rewrite Article Plagiarism Free And Ai Detector Bypass',
        slug: 'rewrite-article-plagiarism-free-and-ai-detector-bypass',
        desc: 'Renovate your content, ensuring you plagiarism-free results while cleverly evading AI detectors.',
      },
      {
        id: 5,
        icon: '✏️',
        name: 'Rewrite Article Extreme Ai Bypass',
        slug: 'rewrite-article-extreme-ai-bypass',
        desc: 'Improve your content creativity for better reach, ensuring unique and engaging results.',
      },
    ],
  },
  {
    id: 4,
    name: 'Blog Tools',
    list: [
      {
        id: 1,
        icon: '📝',
        name: 'Blog Topic Ideas',
        slug: 'blog-topic-ideas',
        desc: 'Explore infinite blog ideas effortlessly by using keywords for multiple and engaging content.',
      },
      {
        id: 2,
        icon: '📑',
        name: 'Blog Outlines',
        slug: 'blog-outlines',
        desc: ' Generate diverse outlines for your blog instantly on any topic and streamline your writing process.',
      },
      {
        id: 3,
        icon: '📋',
        name: 'Blog Content',
        slug: 'blog-content',
        desc: 'Get a perfect amazing content pen down for your topic efficiently.',
      },
      {
        id: 4,
        icon: '🗽',
        name: 'Image Brief For Blog',
        slug: 'image-brief-for-blog',
        desc: 'Explore image related to your blog, tailor-made for your outline.',
      },
      {
        id: 5,
        icon: '🗳️',
        name: 'Blog Title Generator',
        slug: 'blog-title-generator',
        desc: 'Empower your content with creativity of our headlines.',
      },
      {
        id: 6,
        icon: '🗓️',
        name: 'Blog Content Calendar',
        slug: 'blog-content-calendar',
        desc: 'Effortlessly organize your blog for days with instinctive tool.',
      },
      {
        id: 7,
        icon: '🖱️',
        name: 'Quick 1 Click Blog Post',
        slug: 'quick-1-click-blog-post',
        desc: 'Feature your posts instantly from your title.',
      },
      {
        id: 8,
        icon: '📝',
        name: 'Rewrite Article With Keywords',
        slug: 'rewrite-article-with-keywords',
        desc: 'Revitalize your content with keywords for enhanced visibility and engagement.',
      },
      {
        id: 9,
        icon: '🆎',
        name: 'Advanced Blog Post',
        slug: 'advanced-blog-post',
        desc: 'Explore your insights to achieve your target for expert perspectives.',
      },
      {
        id: 10,
        icon: '🚀',
        name: 'Seo Optimized Blog Post',
        slug: 'seo-optimized-blog-post',
        desc: 'Craft your content with keywords to enhance online visibility and engagement.',
      },
      {
        id: 11,
        icon: '👤',
        name: 'Human Written Blog Post',
        slug: 'human-written-blog-post',
        desc: 'Get a human written content instantly in order to increase the rank of your blog.',
      },
    ],
  },
  {
    id: 5,
    name: 'Social Media Tools',
    list: [
      {
        id: 1,
        icon: '🤳🏻',
        name: 'All In One Social Post',
        slug: 'all-in-one-social-post',
        desc: 'Craft all-in-one social posts for your audience across platforms with dynamic content and reach.',
      },
      {
        id: 2,
        icon: '🔍',
        name: 'Hidden Fact Finder',
        slug: 'hidden-fact-finder',
        desc: 'Enter keywords, reveal interesting truths! Specify your desired number of facts and disclose mysteries effortlessly.',
      },
      {
        id: 3,
        icon: '🗓️',
        name: 'Social Media Calendar',
        slug: 'social-media-calendar',
        desc: 'Stay trendy and get an organized contents for your social media.',
      },
      {
        id: 4,
        icon: '🏞️',
        name: 'Facebook Post',
        slug: 'facebook-post',
        desc: ' Get Your smart companion for instant and efficient communication.',
      },
      {
        id: 5,
        icon: '🧮',
        name: 'Instagram Carousel',
        slug: 'instagram-carousel',
        desc: 'Get an engaging content for your specific post in vibrant slides.',
      },
      {
        id: 6,
        icon: '✨',
        name: 'Instagram Caption',
        slug: 'instagram-caption',
        desc: 'Get perfect highlighted lines for your captured  moments.',
      },
      {
        id: 7,
        icon: '☑️',
        name: 'Linkedin Post',
        slug: 'linkedin-post',
        desc: 'Craft your post to boost professional visibility and connections.',
      },
      {
        id: 8,
        icon: '📌',
        name: 'Pinterest Pin',
        slug: 'pinterest-pin',
        desc: 'Describe a collection of  your creativity through your content.',
      },
      {
        id: 9,
        icon: '#️⃣',
        name: 'Instagram Hashtag Generator',
        slug: 'instagram-hashtag-generator',
        desc: 'Increase your virtual reach for your post with the trendy hashtags.',
      },
      {
        id: 10,
        icon: '📽️',
        name: 'Script For Youtube Video',
        slug: 'script-for-youtube-video',
        desc: 'This tool will help you generate a captivating and engaging YouTube video script based on a given title and provided key talking points.',
      },
      {
        id: 11,
        icon: '📱',
        name: 'Script For Tiktok Video',
        slug: 'script-for-tiktok-video',
        desc: ' Get an engaging script to be on the trends for viral content.',
      },
      {
        id: 12,
        icon: '🎞️',
        name: 'Script For Instagram Reel',
        slug: 'script-for-instagram-reel',
        desc: 'Film yourself to show your creativity and skills through an amazing trendy script.',
      },
      {
        id: 13,
        icon: '👍',
        name: 'Twitter Post',
        slug: 'twitter-post',
        desc: 'Unleash your thoughts and feature your words instantly with the help of this tool.',
      },
      {
        id: 14,
        icon: '⛓️',
        name: 'Hook Generator',
        slug: 'hook-generator',
        desc: 'Create unique, eye-catching hooks to grab the attention of the audience for your content.',
      },
      {
        id: 15,
        icon: '🛐',
        name: 'Motivational Posts',
        slug: 'motivational-posts',
        desc: 'Uplift yourself with the help of this tool to achieve spirituality.',
      },
      {
        id: 16,
        icon: '*️⃣',
        name: 'Tiktok Caption',
        slug: 'tiktok-caption',
        desc: "Get catchy captions to elevate your video's charm and engagement.",
      },
      {
        id: 17,
        icon: '😵‍',
        name: 'Instagram Threads Generator',
        slug: 'instagram-threads-generator',
        desc: 'Automate your threads creation for efficient and engaging links with followers.',
      },
      {
        id: 18,
        icon: '💟',
        name: 'Replies For Instagram',
        slug: 'replies-for-instagram',
        desc: 'Generate interesting replies, strengthening meaningful connections effortlessly.',
      },
      {
        id: 19,
        icon: '🤝',
        name: 'Replies For Linkedin',
        slug: 'replies-for-linkedin',
        desc: ' Generate interesting replies, strengthening meaningful connections effortlessly.',
      },
      {
        id: 20,
        icon: '👍',
        name: 'Replies For Twitter',
        slug: 'replies-for-twitter',
        desc: 'Generate interesting replies, strengthening meaningful connections effortlessly.',
      },
      {
        id: 21,
        icon: '✅',
        name: 'Replies For Facebook',
        slug: 'replies-for-facebook',
        desc: 'Generate interesting replies, strengthening meaningful connections effortlessly.',
      },
    ],
  },
  {
    id: 6,
    name: 'Youtube Tools',
    list: [
      {
        id: 1,
        icon: '🎬',
        name: 'Yt Idea And Content Planner',
        slug: 'yt-idea-and-content-planner',
        desc: 'Get an interesting content for consistency and engaging uploads.',
      },
      {
        id: 2,
        icon: '🪄',
        name: 'Title And Thumbnail Ideas',
        slug: 'title-and-thumbnail-ideas',
        desc: 'Acquire an interesting thumbnail after entering the message or comment to get the highest reach.',
      },
      {
        id: 3,
        icon: '📖',
        name: 'Yt Script Creator',
        slug: 'yt-script-creator',
        desc: 'Frame your words in videos effortlessly with tailored scripts and engaging content.',
      },
      {
        id: 4,
        icon: '🏷️',
        name: 'Description And Tags',
        slug: 'description-and-tags',
        desc: ' Create compelling descriptions and relevant tags for optimal content visibility.',
      },
      {
        id: 5,
        icon: '🕰️',
        name: 'Timestamps',
        slug: 'timestamps',
        desc: 'Easily turn your video script into human-readable dates for seamless time handling.',
      },
      {
        id: 6,
        icon: '🎧',
        name: 'Shorts And Reels Creator',
        slug: 'shorts-and-reels-creator',
        desc: 'Create your own perfect, trendy, picky short cinematic stories in brief brilliance.',
      },
      {
        id: 7,
        icon: '🔣',
        name: 'Explainer Video Script',
        slug: 'explainer-video-script',
        desc: 'Get a concise script for engaging visuals by highlighting important points of your products.',
      },
      {
        id: 8,
        icon: '🎞️',
        name: 'Youtube Tag Generator',
        slug: 'youtube-tag-generator',
        desc: 'Instantly generate a list of optimized keywords for your video script.',
      },
    ],
  },
  {
    id: 7,
    name: 'SEO Tools',
    list: [
      {
        id: 1,
        icon: '📃',
        name: 'Meta Title And Description',
        slug: 'meta-title-and-description',
        desc: 'Craft strategic keywords to enhance online visibility and boost your search engine rankings.',
      },
      {
        id: 2,
        icon: '🌐',
        name: 'Create Topical Map',
        slug: 'create-topical-map',
        desc: 'Get an enhanced site structure, and content and boost semantic SEO for improved rankings.',
      },
      {
        id: 3,
        icon: '⚠️',
        name: 'Clickbait Title Generator',
        slug: 'clickbait-title-generator',
        desc: 'Generate a list of titles with optimized keywords to boost your reach.',
      },
      {
        id: 4,
        icon: '🎯',
        name: 'Quora Answer',
        slug: 'quora-answer',
        desc: 'Automate your answer to generate insightful responses effortlessly for distinct queries.',
      },
      {
        id: 5,
        icon: '💯',
        name: 'Long Tail Keyword Generator',
        slug: 'long-tail-keyword-generator',
        desc: 'Efficiently create phrases for targeted content optimization.',
      },
      {
        id: 6,
        icon: '🚀',
        name: 'Related Keyword And On Page Seo Guide',
        slug: 'related-keyword-and-on-page-seo-guide',
        desc: 'Get related keywords and optimized content to enhance on-page performance.',
      },
    ],
  },
  {
    id: 8,
    name: 'Advertising Tools',
    list: [
      {
        id: 1,
        icon: '📺',
        name: 'Ad Copy',
        slug: 'ad-copy',
        desc: 'Empower individual copywriters or teams to create quality, engagement-worthy content.',
      },
      {
        id: 2,
        icon: '🎥',
        name: 'Google Ad Copy',
        slug: 'google-ad-copy',
        desc: 'Create unlimited possibilities and boost the visibility to drive online web conversions.',
      },
      {
        id: 3,
        icon: '🔗',
        name: 'Ad Hook Creator',
        slug: 'ad-hook-creator',
        desc: 'Create interacting ads effortlessly for impactful marketing.',
      },
      {
        id: 4,
        icon: '📷',
        name: 'Facebook Ad Copy',
        slug: 'facebook-ad-copy',
        desc: 'Obtain and optimize ads effortlessly for compelling and high-converting advertisements.',
      },
      {
        id: 5,
        icon: '📎',
        name: 'Ad Targeting Helper',
        slug: 'ad-targeting-helper',
        desc: 'Get precise campaigns for boosting audience engagement and conversion rates.',
      },
      {
        id: 6,
        icon: '👀',
        name: 'Find User Pain Point',
        slug: 'find-user-pain-point',
        desc: 'Get streamlined solutions to enhance user experience through targeted insights.',
      },
      {
        id: 7,
        icon: '🎞️',
        name: 'Linkedin Ad',
        slug: 'linkedin-ad',
        desc: 'Obtain your brand’s reach with targeted advertising, connecting you to professionals and opportunities.',
      },
      {
        id: 8,
        icon: '🎑',
        name: 'Tiktok Ads',
        slug: 'tiktok-ads',
        desc: 'Get yourself trendy and eye-catching ads for your specific content.',
      },
    ],
  },
  {
    id: 9,
    name: 'Website Content',
    list: [
      {
        id: 1,
        icon: '💡',
        name: 'Domain Name Ideas',
        slug: 'domain-name-ideas',
        desc: "Create your website's unforgettable & unique digital identity.",
      },
      {
        id: 2,
        icon: '🖼',
        name: 'Creative Home Page',
        slug: 'creative-home-page',
        desc: 'Create an attractive homepage, blending style and functionality for a catchy online presence.',
      },
      {
        id: 3,
        icon: '📋',
        name: 'Service Page Content',
        slug: 'service-page-content',
        desc: 'Create service pages instantly to enhance your online presence and attract clients with ease.',
      },
      {
        id: 4,
        icon: '📑',
        name: 'About Us Page',
        slug: 'about-us-page',
        desc: "Create your content in the context of a brand's story to build trust with authenticity.",
      },
      {
        id: 5,
        icon: '📃',
        name: 'Get Service Descriptions',
        slug: 'get-service-descriptions',
        desc: 'Obtain concise service details for informed decision-making with the help of this tool.',
      },
      {
        id: 6,
        icon: '📙',
        name: 'Individual Service Full Page',
        slug: 'individual-service-full-page',
        desc: 'Empower users with comprehensive service details to enhance efficiency and deliver customized solutions.',
      },
      {
        id: 7,
        icon: '🛬',
        name: 'Image Content Of The Landing Page',
        slug: 'image-content-of-the-landing-page',
        desc: 'Enhance your engagement with captivating visuals using this tool effortlessly.',
      },
    ],
  },
  {
    id: 10,
    name: 'Aplication Tools',
    list: [
      {
        id: 1,
        icon: '📝',
        name: 'Application Writing',
        slug: 'application-writing',
        desc: 'Create a stand-out application with polished and professional content.',
      },
    ],
  },
  {
    id: 11,
    name: 'E-Commerce Tools',
    list: [
      {
        id: 1,
        icon: '📃',
        name: 'Product Description',
        slug: 'product-description',
        desc: 'Enhance your description for the product just after entering the product name.',
      },
      {
        id: 2,
        icon: '🏷',
        name: 'Tagline Generator',
        slug: 'tagline-generator',
        desc: 'Elevate your brand with the perfect slogan. Just enter your name, and let the creativity flow.',
      },
      {
        id: 3,
        icon: '✅',
        name: 'Optimize Ebay Listing',
        slug: 'optimize-ebay-listing',
        desc: 'Enhance eBay sales with our Optimize tool to enhance visibility, attract buyers and maximize profits.',
      },
      {
        id: 4,
        icon: '🗞️',
        name: 'Amazon Product Description',
        slug: 'amazon-product-description',
        desc: 'Craft amazing descriptions effortlessly to boost your sales with a higher chance of visibility.',
      },
    ],
  },
  {
    id: 12,
    name: 'Idea Generation',
    list: [
      {
        id: 1,
        icon: '🗳',
        name: 'Niche Idea Generator',
        slug: 'niche-idea-generator',
        desc: 'Input your interests, and spark unique ideas tailored to your passion projects.',
      },
    ],
  },
  {
    id: 13,
    name: 'Image Prompts',
    list: [
      {
        id: 1,
        icon: '💠',
        name: 'Logo Design Ideas',
        slug: 'logo-design-ideas',
        desc: 'Craft your unique logos here, and let your brand transform into visual excellence.',
      },
      {
        id: 2,
        icon: '👽',
        name: 'Ai Art',
        slug: 'ai-art',
        desc: 'Infuse your creativity by specifying the subject, and action by setting the scene to witness an amazing output.',
      },
    ],
  },
  {
    id: 14,
    name: 'Re-Purpose Content',
    list: [
      {
        id: 1,
        icon: '🎥',
        name: 'Video To Article Converter',
        slug: 'video-to-article-converter',
        desc: 'Transform spoken words into written wonders effortlessly with this Video-to-Article Converter.',
      },
      {
        id: 2,
        icon: '📜',
        name: 'Article To Video Script Convertor',
        slug: 'article-to-video-script-convertor',
        desc: 'Transform articles into captivating videos effortlessly with this innovative script converter.',
      },
      {
        id: 3,
        icon: '📲',
        name: 'Blog To Reels Script',
        slug: 'blog-to-reels-script',
        desc: 'Transform your blog content into engaging Reels with this time-saving and creative script tool.',
      },
      {
        id: 4,
        icon: '🎦',
        name: 'Youtube Video To Blog Post',
        slug: 'youtube-video-to-blog-post',
        desc: 'Convert shareable written insights effortlessly from your YouTube video.',
      },
    ],
  },
  {
    id: 15,
    name: 'Music Tools',
    list: [
      {
        id: 1,
        icon: '🎤',
        name: 'Song Lyrics Designer',
        slug: 'song-lyrics-designer',
        desc: 'Craft lyrical magic and let this tool weave your musical masterpiece.',
      },
    ],
  },
  {
    id: 16,
    name: 'Web Story',
    list: [
      {
        id: 1,
        icon: '🔍',
        name: 'Generate Web Story',
        slug: 'generate-web-story',
        desc: 'Get a captivating glitch-free web stories in superior quality.',
      },
    ],
  },
];
export const aiToolsData = [
  // {
  //   id: 1,
  //   icon: assuredSeo,
  //   name: "Assured SEO",
  //   slug: '/ai-tools/assured-seo',
  //   des: 'Boost your ranking with SEO-based keyword content, designed to dominate search engine results.'
  // },
  {
    id: 2,
    icon: humanizer,
    name: "Humanize Content",
    slug: '/ai-tools/humanize-content',
    des: 'Turn AI-generated content into natural, human-like text that captivates and connects instantly.'
  },
  {
    id: 3,
    icon: pptGenerator,
    name: "PPT Generator",
    slug: '/ai-tools/ppt-generator',
    des: 'Create a unique presentation with impressive content & graphics'
  },
  {
    id: 4,
    icon: summarizer,
    name: "Summarizer",
    slug: '/ai-tools/summarizer',
    des: 'Convert your lengthy paragraphs into relevant information.    '
  },
  {
    id: 5,
    icon: scanToText,
    name: "Image To Text",
    slug: '/ai-tools/image-to-text',
    des: 'Extract text from PDF/Images to eliminate manual transcription. '
  },
  {
    id: 6,
    icon: scanToNative,
    name: "Scanned To Native PDF",
    slug: '/ai-tools/scanned-to-native-pdf',
    des: 'Conerts PDF documents into editable native PDFs while preserving actual formats.'
  },
    {
    id: 7,
    icon: magicWrite,
    name: "Magic Write",
    slug: '/ai-tools/magic-write',
    des: 'Checks grammar, spelling, and style to enhance writing clarity and correctness.'
  },
      {
    id: 8,
    icon: resumeBuilder,
    name: "Resume Builder",
    slug: '/ai-tools/resume-builder',
    des: 'Create professional resumes quickly with tailored templates and expert content suggestions.'
  },
];

export const freeToolsData = [
  {
    id: 1,
    icon: pdfToJpg,
    name: "PDF To JPG",
    slug: '/ai-tools/pdf-to-jpg',
    des: 'Transform PDFs into high-quality JPG images instantly with this reliable tool.'
  },
  {
    id: 2,
    icon: imageToPdf,
    name: "Image To PDF",
    slug: '/ai-tools/image-to-pdf',
    des: 'Convert your image files into high-quality universally accessible PDF documents.'
  },
  {
    id: 3,
    icon: wordCount,
    name: "Word Count",
    slug: '/ai-tools/word-count',
    des: 'Effortlessly track your words and be relaxed from manual counting burdens simplify your task with ease'
  },
  {
    id: 4,
    icon: mmergePdf,
    name: "Merge PDF",
    slug: '/ai-tools/merge-pdf',
    des: 'Combine multiple PDF files into one file effciently and arrange them to your'
  },
  {
    id: 5,
    icon: textToPdf,
    name: "Text to PDF",
    slug: '/ai-tools/text-to-pdf',
    des: 'Instantly convert and save your editable text files into a PDF file format.'
  },
  {
    id: 6,
    icon: compressPdf,
    name: "Compress PDF",
    slug: '/ai-tools/compress-pdf',
    des: 'Instantly reduce the file size by compressing PDF files while maintaining'
  },
  {
    id: 7,
    icon: docsToPdf,
    name: "Docs To PDF",
    slug: '/ai-tools/docs-to-pdf',
    des: 'Separate one page or a whole set for easy conversion into independent PDF files.'
  },
  {
    id: 8,
    icon: pdfSplitter,
    name: "PDF Splitter",
    slug: '/ai-tools/split-pdf',
    des: 'Split and organize your PDFs, and create a new document from specific pages.'
  },
  {
    id: 9,
    icon: barcodeScanner,
    name: "Barcode Scanner",
    slug: '/ai-tools/barcode-scanner',
    des: 'Efficiently scan and barcode for instant information retrieval.'
  },
  {
    id: 10,
    icon: base64ToPdf,
    name: "Base64 to PDF",
    slug: '/ai-tools/base64-to-pdf',
    des: 'Convert your Base64 encoded files into PDF format with the help of this tool.'
  },
  {
    id: 11,
    icon: pdfToBase64,
    name: "PDF to Base64",
    slug: '/ai-tools/pdf-to-base64',
    des: 'Convert your PDF files into Base64 encoding for easy integration and efficient.'
  },
  {
    id: 12,
    icon: zipExtractor,
    name: "ZIP Extractor",
    slug: '/ai-tools/zip-extractor',
    des: 'Effortlessly extract files with a user-friendly interface, supporting multiple formats for unzipping.'
  }, 
  // {
  //   id: 13,
  //   icon: unlockPdf,
  //   name: "Unlock Pdf",
  //   slug: '/ai-tools/unlock-pdf',
  //   des: 'Unlock PDF tool removes passwords and restrictions from secured PDFs, allowing easy access and editing.'
  // },
];
// ----------------------------------------------------------------------

export const _booleans = [
  true,
  true,
  true,
  false,
  false,
  true,
  false,
  false,
  false,
  false,
  true,
  true,
  true,
  false,
  false,
  false,
  true,
  false,
  false,
  false,
  true,
  false,
  false,
  true,
];

// ----------------------------------------------------------------------

export const _prices = [
  83.74, 97.14, 68.71, 85.21, 52.17, 25.18, 43.84, 60.98, 98.42, 53.37, 72.75, 56.61, 64.55, 77.32,
  60.62, 79.81, 93.68, 47.44, 76.24, 92.87, 72.91, 20.54, 94.25, 37.51,
];

export const _ratings = [
  4.2, 3.7, 4.5, 3.5, 0.5, 3.0, 2.5, 2.8, 4.9, 3.6, 2.5, 1.7, 3.9, 2.8, 4.1, 4.5, 2.2, 3.2, 0.6,
  1.3, 3.8, 3.8, 3.8, 2.0,
];

export const _ages = [
  30, 26, 59, 47, 29, 46, 18, 56, 39, 19, 45, 18, 46, 56, 38, 41, 44, 48, 32, 45, 42, 60, 33, 57,
];

export const _percents = [
  10.1, 13.6, 28.2, 42.1, 37.2, 18.5, 40.1, 94.8, 91.4, 53.0, 25.4, 62.9, 86.6, 62.4, 35.4, 17.6,
  52.0, 6.8, 95.3, 26.6, 69.9, 92.1, 46.2, 85.6,
];

export const _nativeS = [
  11, 10, 7, 10, 12, 5, 10, 1, 8, 8, 10, 11, 12, 8, 4, 11, 8, 9, 4, 9, 2, 6, 3, 7,
];

export const _nativeM = [
  497, 763, 684, 451, 433, 463, 951, 194, 425, 435, 807, 521, 538, 839, 394, 269, 453, 821, 364,
  849, 804, 776, 263, 239,
];

export const _nativeL = [
  9911, 1947, 9124, 6984, 8488, 2034, 3364, 8401, 8996, 5271, 8478, 1139, 8061, 3035, 6733, 3952,
  2405, 3127, 6843, 4672, 6995, 6053, 5192, 9686,
];

export const _fullAddress = [
  `19034 Verna Unions Apt. 164 - Honolulu, RI / 87535`,
  `1147 Rohan Drive Suite 819 - Burlington, VT / 82021`,
  `18605 Thompson Circle Apt. 086 - Idaho Falls, WV / 50337`,
  `110 Lamar Station Apt. 730 - Hagerstown, OK / 49808`,
  `36901 Elmer Spurs Apt. 762 - Miramar, DE / 92836`,
  `2089 Runolfsson Harbors Suite 886 - Chapel Hill, TX / 32827`,
  `279 Karolann Ports Apt. 774 - Prescott Valley, WV / 53905`,
  `96607 Claire Square Suite 591 - St. Louis Park, HI / 40802`,
  `9388 Auer Station Suite 573 - Honolulu, AK / 98024`,
  `47665 Adaline Squares Suite 510 - Blacksburg, NE / 53515`,
  `989 Vernice Flats Apt. 183 - Billings, NV / 04147`,
  `91020 Wehner Locks Apt. 673 - Albany, WY / 68763`,
  `585 Candelario Pass Suite 090 - Columbus, LA / 25376`,
  `80988 Renner Crest Apt. 000 - Fargo, VA / 24266`,
  `28307 Shayne Pike Suite 523 - North Las Vegas, AZ / 28550`,
  `205 Farrell Highway Suite 333 - Rock Hill, OK / 63421`,
  `253 Kara Motorway Suite 821 - Manchester, SD / 09331`,
  `13663 Kiara Oval Suite 606 - Missoula, AR / 44478`,
  `8110 Claire Port Apt. 703 - Anchorage, TN / 01753`,
  `4642 Demetris Lane Suite 407 - Edmond, AZ / 60888`,
  `74794 Asha Flat Suite 890 - Lancaster, OR / 13466`,
  `8135 Keeling Pines Apt. 326 - Alexandria, MA / 89442`,
  `441 Gibson Shores Suite 247 - Pasco, NM / 60678`,
  `4373 Emelia Valley Suite 596 - Columbia, NM / 42586`,
];

// ----------------------------------------------------------------------

export const _emails = [
  `nannie.abernathy70@yahoo.com`,
  `ashlynn.ohara62@gmail.com`,
  `milo.farrell@hotmail.com`,
  `violet.ratke86@yahoo.com`,
  `letha.lubowitz24@yahoo.com`,
  `aditya.greenfelder31@gmail.com`,
  `lenna.bergnaum27@hotmail.com`,
  `luella.ryan33@gmail.com`,
  `joana.simonis84@gmail.com`,
  `marjolaine.white94@gmail.com`,
  `vergie.block82@hotmail.com`,
  `vito.hudson@hotmail.com`,
  `tyrel.greenholt@gmail.com`,
  `dwight.block85@yahoo.com`,
  `mireya13@hotmail.com`,
  `dasia.jenkins@hotmail.com`,
  `benny89@yahoo.com`,
  `dawn.goyette@gmail.com`,
  `zella.hickle4@yahoo.com`,
  `avery43@hotmail.com`,
  `olen.legros@gmail.com`,
  `jimmie.gerhold73@hotmail.com`,
  `genevieve.powlowski@hotmail.com`,
  `louie.kuphal39@gmail.com`,
];

// ----------------------------------------------------------------------

export const _fullNames = [
  `Jayvion Simon`,
  `Lucian Obrien`,
  `Deja Brady`,
  `Harrison Stein`,
  `Reece Chung`,
  `Lainey Davidson`,
  `Cristopher Cardenas`,
  `Melanie Noble`,
  `Chase Day`,
  `Shawn Manning`,
  `Soren Durham`,
  `Cortez Herring`,
  `Brycen Jimenez`,
  `Giana Brandt`,
  `Aspen Schmitt`,
  `Colten Aguilar`,
  `Angelique Morse`,
  `Selina Boyer`,
  `Lawson Bass`,
  `Ariana Lang`,
  `Amiah Pruitt`,
  `Harold Mcgrath`,
  `Esperanza Mcintyre`,
  `Mireya Conner`,
];

export const _firstNames = [
  `Mossie`,
  `David`,
  `Ebba`,
  `Chester`,
  `Eula`,
  `Jaren`,
  `Boyd`,
  `Brady`,
  `Aida`,
  `Anastasia`,
  `Gregoria`,
  `Julianne`,
  `Ila`,
  `Elyssa`,
  `Lucio`,
  `Lewis`,
  `Jacinthe`,
  `Molly`,
  `Brown`,
  `Fritz`,
  `Keon`,
  `Ella`,
  `Ken`,
  `Whitney`,
];

export const _lastNames = [
  `Carroll`,
  `Simonis`,
  `Yost`,
  `Hand`,
  `Emmerich`,
  `Wilderman`,
  `Howell`,
  `Sporer`,
  `Boehm`,
  `Morar`,
  `Koch`,
  `Reynolds`,
  `Padberg`,
  `Watsica`,
  `Upton`,
  `Yundt`,
  `Pfeffer`,
  `Parker`,
  `Zulauf`,
  `Treutel`,
  `McDermott`,
  `McDermott`,
  `Cruickshank`,
  `Parisian`,
];

// ----------------------------------------------------------------------

export const _phoneNumbers = [
  '+1 202-555-0143',
  '+1 416-555-0198',
  '+44 20 7946 0958',
  '+61 2 9876 5432',
  '+91 22 1234 5678',
  '+49 30 123456',
  '+33 1 23456789',
  '+81 3 1234 5678',
  '+86 10 1234 5678',
  '+55 11 2345-6789',
  '+27 11 123 4567',
  '+7 495 123-4567',
  '+52 55 1234 5678',
  '+39 06 123 4567',
  '+34 91 123 4567',
  '+31 20 123 4567',
  '+46 8 123 456',
  '+41 22 123 45 67',
  '+82 2 123 4567',
  '+54 11 1234-5678',
  '+64 9 123 4567',
  '+65 1234 5678',
  '+60 3-1234 5678',
  '+66 2 123 4567',
  '+62 21 123 4567',
  '+63 2 123 4567',
  '+90 212 123 45 67',
  '+966 11 123 4567',
  '+971 2 123 4567',
  '+20 2 12345678',
  '+234 1 123 4567',
  '+254 20 123 4567',
  '+972 3-123-4567',
  '+30 21 1234 5678',
  '+353 1 123 4567',
  '+351 21 123 4567',
  '+47 21 23 45 67',
  '+45 32 12 34 56',
  '+358 9 123 4567',
  '+48 22 123 45 67',
];

// ----------------------------------------------------------------------

export const _countryNames = [
  'United States',
  'Canada',
  'United Kingdom',
  'Australia',
  'India',
  'Germany',
  'France',
  'Japan',
  'China',
  'Brazil',
  'South Africa',
  'Russia',
  'Mexico',
  'Italy',
  'Spain',
  'Netherlands',
  'Sweden',
  'Switzerland',
  'South Korea',
  'Argentina',
  'New Zealand',
  'Singapore',
  'Malaysia',
  'Thailand',
  'Indonesia',
  'Philippines',
  'Turkey',
  'Saudi Arabia',
  'United Arab Emirates',
  'Egypt',
  'Nigeria',
  'Kenya',
  'Israel',
  'Greece',
  'Ireland',
  'Portugal',
  'Norway',
  'Denmark',
  'Finland',
  'Poland',
];

// ----------------------------------------------------------------------

export const _roles = [
  `CEO`,
  `CTO`,
  `Project Coordinator`,
  `Team Leader`,
  `Software Developer`,
  `Marketing Strategist`,
  `Data Analyst`,
  `Product Owner`,
  `Graphic Designer`,
  `Operations Manager`,
  `Customer Support Specialist`,
  `Sales Manager`,
  `HR Recruiter`,
  `Business Consultant`,
  `Financial Planner`,
  `Network Engineer`,
  `Content Creator`,
  `Quality Assurance Tester`,
  `Public Relations Officer`,
  `IT Administrator`,
  `Compliance Officer`,
  `Event Planner`,
  `Legal Counsel`,
  `Training Coordinator`,
];

// ----------------------------------------------------------------------

export const _postTitles = [
  `The Future of Renewable Energy: Innovations and Challenges Ahead`,
  `Exploring the Impact of Artificial Intelligence on Modern Healthcare`,
  `Climate Change and Its Effects on Global Food Security`,
  `The Rise of Remote Work: Benefits, Challenges, and Future Trends`,
  `Understanding Blockchain Technology: Beyond Cryptocurrency`,
  `Mental Health in the Digital Age: Navigating Social Media and Well-being`,
  `Sustainable Fashion: How the Industry is Going Green`,
  `Space Exploration: New Frontiers and the Quest for Extraterrestrial Life`,
  `The Evolution of E-Commerce: Trends Shaping the Online Retail Landscape`,
  `Cybersecurity in the 21st Century: Protecting Data in a Digital World`,
  `The Role of Big Data in Transforming Business Strategies`,
  `Genetic Engineering: Ethical Considerations and Future Prospects`,
  `Urban Farming: A Solution to Food Deserts and Urban Sustainability`,
  `The Psychology of Consumer Behavior: What Drives Our Purchasing Decisions?`,
  `Renewable Energy vs. Fossil Fuels: Which is the Future?`,
  `Artificial Intelligence in Education: Enhancing Learning Experiences`,
  `The Impact of Climate Change on Global Migration Patterns`,
  `5G Technology: Revolutionizing Connectivity and Communication`,
  `The Gig Economy: Opportunities, Risks, and the Future of Work`,
  `Smart Cities: Integrating Technology for Sustainable Urban Living`,
  `The Influence of Pop Culture on Modern Society`,
  `Innovations in Medicine: From Telehealth to Personalized Treatment`,
  `The Environmental Cost of Fast Fashion: What Can Consumers Do?`,
  `The Intersection of Art and Technology: Digital Art in the 21st Century`,
];

// ----------------------------------------------------------------------

export const _productNames = [
  `Urban Explorer Sneakers`,
  `Classic Leather Loafers`,
  `Mountain Trekking Boots`,
  `Elegance Stiletto Heels`,
  `Comfy Running Shoes`,
  `Chic Ballet Flats`,
  `Vintage Oxford Shoes`,
  `Waterproof Hiking Boots`,
  `Casual Slip-On Sneakers`,
  `Premium Dress Shoes`,
  `Sporty Trail Runners`,
  `Sophisticated Brogues`,
  `Beach Sandals`,
  `Stylish Wedge Heels`,
  `Lightweight Training Shoes`,
  `Luxurious Moccasins`,
  `Durable Work Boots`,
  `Trendy Platform Sneakers`,
  `Cozy Winter Boots`,
  `Fashion Ankle Boots`,
  `Breathable Tennis Shoes`,
  `Elegant Evening Pumps`,
  `Modern Skate Shoes`,
  `Comfortable Walking Shoes`,
];

// ----------------------------------------------------------------------

export const _tourNames = [
  `Majestic Mountain Adventures`,
  `Island Hopping Extravaganza`,
  `Cultural Wonders of Europe`,
  `Safari Expedition in Africa`,
  `Grand Canyon Explorer`,
  `Historic Cities of Asia`,
  `Tropical Paradise Getaway`,
  `Alaskan Wilderness Tour`,
  `Mediterranean Cruise Voyage`,
  `Enchanting Eastern Europe`,
  `Scenic Coastal Road Trip`,
  `Ancient Ruins Discovery`,
  `Australian Outback Adventure`,
  `Northern Lights Experience`,
  `Wildlife Wonders of South America`,
  `Royal Castles and Palaces`,
  `Ultimate Beach Retreat`,
  `National Parks Exploration`,
  `Gastronomic Tour of Italy`,
  `Hiking Trails of New Zealand`,
  `Art and History of France`,
  `Exotic Temples of India`,
  `Canadian Rockies Journey`,
  `Caribbean Sun and Fun`,
];

// ----------------------------------------------------------------------

export const _jobTitles = [
  `Software Engineer`,
  `Marketing Manager`,
  `Data Scientist`,
  `Graphic Designer`,
  `Financial Analyst`,
  `Human Resources Specialist`,
  `Project Manager`,
  `Sales Executive`,
  `Content Writer`,
  `Network Administrator`,
  `Customer Service Representative`,
  `Product Manager`,
  `Business Analyst`,
  `Mechanical Engineer`,
  `Operations Manager`,
  `UX/UI Designer`,
  `Accountant`,
  `Social Media Manager`,
  `Research Scientist`,
  `Legal Advisor`,
  `Public Relations Specialist`,
  `Health and Safety Officer`,
  `IT Support Specialist`,
  `Environmental Consultant`,
];

// ----------------------------------------------------------------------

export const _companyNames = [
  `Lueilwitz and Sons`,
  `Gleichner, Mueller and Tromp`,
  `Nikolaus - Leuschke`,
  `Hegmann, Kreiger and Bayer`,
  `Grimes Inc`,
  `Durgan - Murazik`,
  `Altenwerth, Medhurst and Roberts`,
  `Raynor Group`,
  `Mraz, Donnelly and Collins`,
  `Padberg - Bailey`,
  `Heidenreich, Stokes and Parker`,
  `Pagac and Sons`,
  `Rempel, Hand and Herzog`,
  `Dare - Treutel`,
  `Kihn, Marquardt and Crist`,
  `Nolan - Kunde`,
  `Wuckert Inc`,
  `Dibbert Inc`,
  `Goyette and Sons`,
  `Feest Group`,
  `Bosco and Sons`,
  `Bartell - Kovacek`,
  `Schimmel - Raynor`,
  `Tremblay LLC`,
];

// ----------------------------------------------------------------------

export const _tags = [
  `Technology`,
  `Health and Wellness`,
  `Travel`,
  `Finance`,
  `Education`,
  `Food and Beverage`,
  `Fashion`,
  `Home and Garden`,
  `Sports`,
  `Entertainment`,
  `Business`,
  `Science`,
  `Automotive`,
  `Beauty`,
  `Fitness`,
  `Lifestyle`,
  `Real Estate`,
  `Parenting`,
  `Pet Care`,
  `Environmental`,
  `DIY and Crafts`,
  `Gaming`,
  `Photography`,
  `Music`,
];

// ----------------------------------------------------------------------

export const _taskNames = [
  `Prepare Monthly Financial Report`,
  `Design New Marketing Campaign`,
  `Analyze Customer Feedback`,
  `Update Website Content`,
  `Conduct Market Research`,
  `Develop Software Application`,
  `Organize Team Meeting`,
  `Create Social Media Posts`,
  `Review Project Plan`,
  `Implement Security Protocols`,
  `Write Technical Documentation`,
  `Test New Product Features`,
  `Manage Client Inquiries`,
  `Train New Employees`,
  `Coordinate Logistics`,
  `Monitor Network Performance`,
  `Develop Training Materials`,
  `Draft Press Release`,
  `Prepare Budget Proposal`,
  `Evaluate Vendor Proposals`,
  `Perform Data Analysis`,
  `Conduct Quality Assurance`,
  `Plan Event Logistics`,
  `Optimize SEO Strategies`,
];

// ----------------------------------------------------------------------

export const _courseNames = [
  `Introduction to Python Programming`,
  `Digital Marketing Fundamentals`,
  `Data Science with R`,
  `Graphic Design Essentials`,
  `Financial Planning for Beginners`,
  `Human Resource Management Basics`,
  `Project Management Fundamentals`,
  `Sales Techniques and Strategies`,
  `Content Writing Mastery`,
  `Network Security Fundamentals`,
  `Customer Service Excellence`,
  `Product Management Essentials`,
  `Business Analytics with Excel`,
  `Mechanical Engineering Principles`,
  `Leadership and Team Management`,
  `User Experience (UX) Design Basics`,
  `Accounting Fundamentals`,
  `Social Media Marketing Mastery`,
  `Biotechnology Essentials`,
  `Legal Studies for Non-Lawyers`,
  `Public Speaking Confidence`,
  `Health and Wellness Coaching`,
  `Web Development Bootcamp`,
  `Photography Masterclass`,
];

// ----------------------------------------------------------------------

export const _fileNames = [
  'cover-2.jpg',
  'design-suriname-2015.mp3',
  'expertise-2015-conakry-sao-tome-and-principe-gender.mp4',
  'money-popup-crack.pdf',
  'cover-4.jpg',
  'cover-6.jpg',
  'large-news.txt',
  'nauru-6015-small-fighter-left-gender.psd',
  'tv-xs.doc',
  'gustavia-entertainment-productivity.docx',
  'vintage-bahrain-saipan.xls',
  'indonesia-quito-nancy-grace-left-glad.xlsx',
  'legislation-grain.zip',
  'large-energy-dry-philippines.rar',
  'footer-243-ecuador.iso',
  'kyrgyzstan-04795009-picabo-street-guide-style.ai',
  'india-data-large-gk-chesterton-mother.esp',
  'footer-barbados-celine-dion.ppt',
  'socio-respectively-366996.pptx',
  'socio-ahead-531437-sweden-popup.wav',
  'trinidad-samuel-morse-bring.m4v',
  'cover-12.jpg',
  'cover-18.jpg',
  'xl-david-blaine-component-tanzania-books.pdf',
];

export const _eventNames = [
  `Annual General Meeting`,
  `Summer Music Festival`,
  `Tech Innovators Conference`,
  `Charity Gala Dinner`,
  `Spring Art Exhibition`,
  `Corporate Training Workshop`,
  `Community Health Fair`,
  `Startup Pitch Night`,
  `Regional Sports Tournament`,
  `Book Launch Event`,
  `Film Premiere Screening`,
  `Industry Networking Mixer`,
  `Holiday Craft Fair`,
  `Environmental Awareness Week`,
  `New Year's Eve Party`,
  `Product Release Showcase`,
  `Cultural Heritage Festival`,
  `Science and Technology Expo`,
  `Annual Awards Ceremony`,
  `Fashion Week Runway Show`,
  `Food and Wine Tasting`,
  `Outdoor Adventure Camp`,
  `Leadership Summit`,
  `Wedding Expo`,
];

// ----------------------------------------------------------------------

export const _sentences = [
  `The sun slowly set over the horizon, painting the sky in vibrant hues of orange and pink.`,
  `She eagerly opened the gift, her eyes sparkling with excitement.`,
  `The old oak tree stood tall and majestic, its branches swaying gently in the breeze.`,
  `The aroma of freshly brewed coffee filled the air, awakening my senses.`,
  `The children giggled with joy as they ran through the sprinklers on a hot summer day.`,
  `He carefully crafted a beautiful sculpture out of clay, his hands skillfully shaping the intricate details.`,
  `The concert was a mesmerizing experience, with the music filling the venue and the crowd cheering in delight.`,
  `The waves crashed against the shore, creating a soothing symphony of sound.`,
  `The scent of blooming flowers wafted through the garden, creating a fragrant paradise.`,
  `She gazed up at the night sky, marveling at the twinkling stars that dotted the darkness.`,
  `The professor delivered a captivating lecture, engaging the students with thought-provoking ideas.`,
  `The hiker trekked through the dense forest, guided by the soft glow of sunlight filtering through the trees.`,
  `The delicate butterfly gracefully fluttered from flower to flower, sipping nectar with its slender proboscis.`,
  `The aroma of freshly baked cookies filled the kitchen, tempting everyone with its irresistible scent.`,
  'The majestic waterfall cascaded down the rocks, creating a breathtaking display of nature`s power.',
  `The actor delivered a powerful performance, moving the audience to tears with his emotional portrayal.`,
  `The book transported me to a magical world, where imagination knew no bounds.`,
  `The scent of rain filled the air as dark clouds gathered overhead, promising a refreshing downpour.`,
  `The chef skillfully plated the dish, turning simple ingredients into a work of culinary art.`,
  `The newborn baby let out a tiny cry, announcing its arrival to the world.`,
  `The athlete sprinted across the finish line, arms raised in victory as the crowd erupted in applause.`,
  `The ancient ruins stood as a testament to a civilization long gone, their grandeur still awe-inspiring.`,
  `The artist dipped the brush into vibrant paint, bringing the canvas to life with bold strokes and vivid colors.`,
  `The laughter of children echoed through the playground, filling the atmosphere with pure joy.`,
];

// ----------------------------------------------------------------------

export const _descriptions = [
  `Occaecati est et illo quibusdam accusamus qui. Incidunt aut et molestiae ut facere aut. Est quidem iusto praesentium excepturi harum nihil tenetur facilis. Ut omnis voluptates nihil accusantium doloribus eaque debitis.`,
  `Atque eaque ducimus minima distinctio velit. Laborum et veniam officiis. Delectus ex saepe hic id laboriosam officia. Odit nostrum qui illum saepe debitis ullam. Laudantium beatae modi fugit ut. Dolores consequatur beatae nihil voluptates rem maiores.`,
  `Rerum eius velit dolores. Explicabo ad nemo quibusdam. Voluptatem eum suscipit et ipsum et consequatur aperiam quia. Rerum nulla sequi recusandae illum velit quia quas. Et error laborum maiores cupiditate occaecati.`,
  `Et non omnis qui. Qui sunt deserunt dolorem aut velit cumque adipisci aut enim. Nihil quis quisquam nesciunt dicta nobis ab aperiam dolorem repellat. Voluptates non blanditiis. Error et tenetur iste soluta cupiditate ratione perspiciatis et. Quibusdam aliquid nam sunt et quisquam non esse.`,
  `Nihil ea sunt facilis praesentium atque. Ab animi alias sequi molestias aut velit ea. Sed possimus eos. Et est aliquid est voluptatem.`,
  `Non rerum modi. Accusamus voluptatem odit nihil in. Quidem et iusto numquam veniam culpa aperiam odio aut enim. Quae vel dolores. Pariatur est culpa veritatis aut dolorem.`,
  `Est enim et sit non impedit aperiam cumque animi. Aut eius impedit saepe blanditiis. Totam molestias magnam minima fugiat.`,
  `Unde a inventore et. Sed esse ut. Atque ducimus quibusdam fuga quas id qui fuga.`,
  `Eaque natus adipisci soluta nostrum dolorem. Nesciunt ipsum molestias ut aliquid natus ut omnis qui fugiat. Dolor et rem. Ut neque voluptatem blanditiis quasi ullam deleniti.`,
  `Nam et error exercitationem qui voluptate optio. Officia omnis qui accusantium ipsam qui. Quia sequi nulla perspiciatis optio vero omnis maxime omnis ipsum. Perspiciatis consequuntur asperiores veniam dolores.`,
  `Perspiciatis nulla ut ut ut voluptates totam consectetur eligendi qui. Optio ut cum. Dolorum sapiente qui laborum. Impedit temporibus totam delectus nihil. Voluptatem corrupti rem.`,
  `Distinctio omnis similique omnis eos. Repellat cumque rerum nisi. Reiciendis soluta non ut veniam temporibus. Accusantium et dolorem voluptas harum. Nemo eius voluptate dicta et hic nemo. Dolorem assumenda et beatae molestias sit quo mollitia quis consequatur.`,
  `Sed ut mollitia tempore ipsam et illum doloribus ut. Occaecati ratione veritatis explicabo. Omnis nam omnis sunt placeat tempore accusantium placeat distinctio velit.`,
  `Eum illo dicta et perspiciatis ut blanditiis eos sequi. Ea veritatis aut et voluptas aut. Laborum eos quia tempore a culpa.`,
  `Aut quos quae dolores repudiandae similique perferendis perferendis earum laudantium. Facere placeat natus nobis. Eius vitae ullam dolorem.`,
  `Vero dolorem et voluptatem fugit tempore a quam iure. Fuga consequatur corrupti sunt asperiores vitae. Libero totam repellendus animi debitis illum et sunt officia.`,
  `Cupiditate illum officiis id molestiae. Numquam non molestiae aliquid et natus sed hic. Alias quia explicabo sed corrupti sint. Natus in et odio qui unde facilis quia. Est sit eius laboriosam aliquid non aperiam quia quo corporis.`,
  `Et a ab. Optio aspernatur minus tempora amet vitae consectetur inventore cumque. Sed et omnis. Aspernatur a magnam.`,
  `Ipsum omnis et. Quia ea et autem tempore consequuntur veniam dolorem officiis. Ipsa dicta et ut quidem quia doloremque. Sequi vitae doloremque temporibus. Deserunt incidunt id aperiam itaque natus. Earum sit eaque quas incidunt nihil.`,
  `Quae consequatur reiciendis. Consequatur non optio. Eaque id placeat. Commodi quo officia aut repudiandae reiciendis tempore voluptatem et. Ut accusamus qui itaque maxime aliquam. Fugit ut animi molestiae porro maiores.`,
  `Modi hic asperiores ab cumque quam est aut. Voluptas atque quos molestias. Ut excepturi distinctio ipsam aspernatur sit.`,
  `Sunt totam facilis. Quam commodi voluptatem veniam. Tempora deleniti itaque fugit nihil voluptas.`,
  `Ipsam aliquam velit nobis repellendus officiis aut deserunt id et. Nihil sunt aut dolores aut. Dolores est ipsa quia et laborum quidem laborum accusamus id. Facilis odit quod hic laudantium saepe omnis nisi in sint. Sed cupiditate possimus id.`,
  `Magnam non eveniet optio optio ut aliquid atque. Velit libero aspernatur quis laborum consequatur laudantium. Tempora facere optio fugit accusantium ut. Omnis aspernatur reprehenderit autem esse ut ut enim voluptatibus.`,
];
