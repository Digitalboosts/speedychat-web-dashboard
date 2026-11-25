import { paths } from 'src/routes/paths';

import { CONFIG } from 'src/config-global';

import { SvgColor } from 'src/components/svg-color';
import { logger } from 'src/utils/logger';

// ----------------------------------------------------------------------

const icon = (name) => <SvgColor src={`${CONFIG.site.basePath}/assets/icons/navbar/${name}.svg`} />;

const ICONS = {
  job: icon('ic-job'),
  blog: icon('ic-blog'),
  chat: icon('ic-chat'),
  mail: icon('ic-mail'),
  ai_tools: icon('ic-user'),
  file: icon('ic-file'),
  lock: icon('ic-lock'),
  tour: icon('ic-tour'),
  order: icon('ic-order'),
  label: icon('ic-label'),
  blank: icon('ic-blank'),
  kanban: icon('ic-kanban'),
  folder: icon('ic-folder'),
  course: icon('ic-course'),
  banking: icon('ic-banking'),
  booking: icon('ic-booking'),
  invoice: icon('ic-invoice'),
  product: icon('ic-product'),
  calendar: icon('ic-calendar'),
  disabled: icon('ic-disabled'),
  external: icon('ic-external'),
  menuItem: icon('ic-menu-item'),
  ecommerce: icon('ic-ecommerce'),
  analytics: icon('ic-analytics'),
  dashboard: icon('ic-dashboard'),
  parameter: icon('ic-parameter'),
};

// ----------------------------------------------------------------------
// export const subheaderChatChildren = (data) => {

  // logger.log("subheaderChatChildren", data)
// };

export const navData = [
  /**
   * Overview
   */
  {
    subheader: '',
    items: [
      {
        title: 'Chat',
        path: '/',
        icon: ICONS.chat,
      },
      {
        title: 'AI Tools',
        path: 'ai-tools',
        icon: ICONS.ai_tools,
        children: [
          // {
          //   title: 'All',
          //   path: '/ai-tools',
          // },
          // { title: 'Assured Seo', path: paths.dashboard.ai_tools.assured_seo },
          { title: 'Humanize Content', path: paths.dashboard.ai_tools.humanize_content },
          { title: 'PPT Generator', path: paths.dashboard.ai_tools.ppt_generator },
          { title: 'Summarizer', path: paths.dashboard.ai_tools.summarizer },
          { title: 'Image to text', path: paths.dashboard.ai_tools.image_to_text },
          { title: 'Scanned to Native PDF', path: paths.dashboard.ai_tools.scan_to_native_pdf },
          {
            title: 'Magic Write',
            path: '#',
            children: [
              {
                title: 'All',
                path: paths.dashboard.ai_tools.magic_write.root,
              },
              {
                title: 'New',
                path: paths.dashboard.ai_tools.magic_write.new,
              },
            ],
          },

          {
            title: 'Resume Builder',
            path: paths.dashboard.ai_tools.resume_builder.root,
            // children: [
            //   {
            //     title: 'All',
            //     path: paths.dashboard.ai_tools.resume_builder.root,
            //   },
            //   {
            //     title: 'New',
            //     path: paths.dashboard.ai_tools.resume_builder.new,
            //   },
            // ],
          },

          // { title: 'Resume Generator', path: paths.dashboard.ai_tools.resume_generator },
          // { title: 'Coming Soon', path: paths.dashboard.ai_tools.coming_soon },
        ],
      },
      {
        title: 'AI Assistant',
        path: '/ai-assistant',
        icon: ICONS.course,
        children: [
          // {
          //   title: 'All',
          //   path: '/ai-assistant',
          // },

          {
            title: 'E-Mail Tools',
            path: '#/dashboard/menu_level/menu_level_1a',
            children: [
              {
                title: 'Generate Email',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'generate-email')}`,
              },
              {
                title: 'Rewrite Email',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'rewrite-email')}`,
              },
              {
                title: 'Reply To Email',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'reply-to-email')}`,
              },
              {
                title: 'Sales Email V1',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'sales-email-v1')}`,
              },
              {
                title: 'Sales Email V2',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'sales-email-v2')}`,
              },
              {
                title: 'Promotion Email',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'promotion-email')}`,
              },
              {
                title: 'Email Subject Lines',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'email-subject-lines')}`,
              },
              {
                title: 'Abandoned Cart Emails',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'abandoned-cart-emails')}`,
              },
              {
                title: 'Newsletter Email',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'newsletter-email')}`,
              },
              {
                title: 'Cold Email',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'cold-email')}`,
              },
              {
                title: 'Follow Up Cold Email',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'follow-up-cold-email')}`,
              },
            ],
          },
          {
            title: 'HR Tools',
            path: '#/dashboard/menu_level/menu_level_1a',
            children: [
              {
                title: 'Job Description Generator',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'job-description-generator')}`,
              },
              {
                title: 'Interview Scheduling Email Generator',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'interview-scheduling-email-generator')}`,
              },
              {
                title: 'Employee Confirmation Email',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'employee-confirmation-email')}`,
              },
              {
                title: 'On Boarding Process Email',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'on-boarding-process-email')}`,
              },
              {
                title: 'Job Rejection Email Generator',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'job-rejection-email-generator')}`,
              },
              {
                title: 'Employee Survey Questionnaire Generator',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'employee-survey-questionnaire-generator')}`,
              },
              {
                title: 'Employee Referral Email Generator',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'employee-referral-email-generator')}`,
              },
              {
                title: 'Exit Interview Questionnaire Generator',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'exit-interview-questionnaire-generator')}`,
              },
              {
                title: 'Interview Assessment Questionnaire Generator',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'interview-assessment-questionnaire-generator')}`,
              },
              {
                title: 'Interview Feedback Or AI Assesment Feedback',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'interview-feedback-or-ai-assesment-feedback')}`,
              },
              {
                title: 'Fun Friday Ideas',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'fun-friday-ideas')}`,
              },
              {
                title: 'Potential Candidate Reach Out Email Generator',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'potential-candidate-reach-out-email-generator')}`,
              },
            ],
          },
          {
            title: 'Writing Assistant',
            path: '#/dashboard/menu_level/menu_level_1a',
            children: [
              {
                title: 'Add Emojis To Text',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'add-emojis-to-text')}`,
              },
              {
                title: 'Text Improver',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'text-improver')}`,
              },
              {
                title: 'Summarize Pro',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'summarize-pro')}`,
              },
              {
                title: 'Rewrite Article Plagiarism Free And Ai Detector Bypass',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'rewrite-article-plagiarism-free-and-ai-detector-bypass')}`,
              },
              {
                title: 'Rewrite Article Extreme Ai Bypass',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'rewrite-article-extreme-ai-bypass')}`,
              },
            ],
          },
          {
            title: 'Blog Tools',
            path: '#',
            children: [
              {
                title: 'Blog Topic Ideas',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'blog-topic-ideas')}`, // Replace :slug with the actual slug
              },
              {
                title: 'Blog Outline',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'blog-outlines')}`,
              },
              {
                title: 'Blog Content',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'blog-content')}`, // Replace :slug with the actual slug
              },
              {
                title: 'Image Brief For Blog',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'image-brief-for-blog')}`, // Replace :slug with the actual slug
              },
              {
                title: 'Blog Title Generator',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'blog-title-generator')}`, // Replace :slug with the actual slug
              },
              {
                title: 'Blog Content Calendar',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'blog-content-calendar')}`,
              },
              {
                title: 'Quick 1 Click Blog Post',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'quick-1-click-blog-post')}`,
              },
              {
                title: 'Rewrite Article With Keywords',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'rewrite-article-with-keywords')}`,
              },
              {
                title: 'Advanced Blog Post',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'advanced-blog-post')}`,
              },
              {
                title: 'Seo Optimized Blog Post',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'seo-optimized-blog-post')}`,
              },
              {
                title: 'Human Written Blog Post',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'human-written-blog-post')}`,
              },
            ],
          },
          {
            title: 'Social Media Tools',
            path: '#',
            children: [
              {
                title: 'All In One Social Post',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'all-in-one-social-post')}`,
              },
              {
                title: 'Hidden Fact Finder',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'hidden-fact-finder')}`,
              },
              {
                title: 'Social Media Calendar',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'social-media-calendar')}`,
              },
              {
                title: 'Facebook Post',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'facebook-post')}`,
              },
              {
                title: 'Instagram Carousel',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'instagram-carousel')}`,
              },
              {
                title: 'Instagram Caption',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'instagram-caption')}`,
              },
              {
                title: 'Linkedin Post',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'linkedin-post')}`,
              },
              {
                title: 'Pinterest Pin',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'pinterest-pin')}`,
              },
              {
                title: 'Instagram Hashtag Generator',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'instagram-hashtag-generator')}`,
              },
              {
                title: 'Script For Youtube Video',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'script-for-youtube-video')}`,
              },
              {
                title: 'Script For Tiktok Video',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'script-for-tiktok-video')}`,
              },
              {
                title: 'Script For Instagram Reel',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'script-for-instagram-reel')}`,
              },
              {
                title: 'Twitter Post',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'twitter-post')}`,
              },
              {
                title: 'Hook Generator',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'hook-generator')}`,
              },
              {
                title: 'Motivational Posts',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'motivational-posts')}`,
              },
              {
                title: 'TikTok Caption',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'tiktok-caption')}`,
              },
              {
                title: 'Instagram Threads Generator',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'instagram-threads-generator')}`,
              },
              {
                title: 'Replies For Instagram',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'replies-for-instagram')}`,
              },
              {
                title: 'Replies For Linkedin',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'replies-for-linkedin')}`,
              },
              {
                title: 'Replies For Twitter',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'replies-for-twitter')}`,
              },
              {
                title: 'Replies For Facebook',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'replies-for-facebook')}`,
              },
            ],
          },
          {
            title: 'Youtube Tools',
            path: '#/dashboard/menu_level/menu_level_1a',
            children: [
              {
                title: 'Yt Idea And Content Planner',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'yt-idea-and-content-planner')}`,
              },
              {
                title: 'Tittle And Thumbnail Ideas',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'title-and-thumbnail-ideas')}`,
              },
              {
                title: 'Yt Script Creator',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'yt-script-creator')}`,
              },
              {
                title: 'Description And Tags',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'description-and-tags')}`,
              },
              {
                title: 'Timestamps',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'timestamps')}`,
              },
              {
                title: 'Shorts And Reels Creator',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'shorts-and-reels-creator')}`,
              },
              {
                title: 'Explainer Video Script',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'explainer-video-script')}`,
              },
              {
                title: 'Youtube Tag Generator',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'youtube-tag-generator')}`,
              },
            ],
          },
          {
            title: 'SEO Tools',
            path: '#/dashboard/menu_level/menu_level_1a',
            children: [
              {
                title: 'Meta Title And Description',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'meta-title-and-description')}`,
              },
              {
                title: 'Create Topical Map',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'create-topical-map')}`,
              },
              {
                title: 'Clickbait Title Generator',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'clickbait-title-generator')}`,
              },
              {
                title: 'Quora Answer',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'quora-answer')}`,
              },
              {
                title: 'Long Tail Keyword Generator',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'long-tail-keyword-generator')}`,
              },
              {
                title: 'Related Keyword And On Page Seo Guide',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'related-keyword-and-on-page-seo-guide')}`,
              },
            ],
          },
          {
            title: 'Advertising Tools',
            path: '#/dashboard/menu_level/menu_level_1a',
            children: [
              {
                title: 'Ad Copy',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'ad-copy')}`,
              },
              {
                title: 'Google Ad Copy',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'google-ad-copy')}`,
              },
              {
                title: 'Ad Hook Creator',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'ad-hook-creator')}`,
              },
              {
                title: 'Facebook Ad Copy',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'facebook-ad-copy')}`,
              },
              {
                title: 'Ad Targeting Helper',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'ad-targeting-helper')}`,
              },
              {
                title: 'Find User Pain Point',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'find-user-pain-point')}`,
              },
              {
                title: 'Linkedin Ad',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'linkedin-ad')}`,
              },
              {
                title: 'Tiktok Ads',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'tiktok-ads')}`,
              },
            ],
          },
          {
            title: 'Writing Assistant',
            path: '#/dashboard/menu_level/menu_level_1a',
            children: [
              {
                title: 'Add Emojis To Text',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'add-emojis-to-text')}`,
              },
              {
                title: 'Text Improver',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'text-improver')}`,
              },
              {
                title: 'Summarize Pro',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'summarize-pro')}`,
              },
              {
                title: 'Rewrite Article Plagiarism Free And Ai Detector Bypass',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'rewrite-article-plagiarism-free-and-ai-detector-bypass')}`,
              },
              {
                title: 'Rewrite Article Extreme Ai Bypass',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'rewrite-article-extreme-ai-bypass')}`,
              },
            ],
          },
          {
            title: 'Website Content',
            path: '#/dashboard/menu_level/menu_level_1a',
            children: [
              {
                title: 'Domain Name Ideas',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'domain-name-ideas')}`,
              },
              {
                title: 'Creative Home Page',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'creative-home-page')}`,
              },
              {
                title: 'Service Page Content',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'service-page-content')}`,
              },
              {
                title: 'About Us Page',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'about-us-page')}`,
              },
              {
                title: 'Get Service Descriptions',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'get-service-descriptions')}`,
              },
              {
                title: 'Individual Service Full Page',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'individual-service-full-page')}`,
              },
              {
                title: 'Image Content Of The Landing Page',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'image-content-of-the-landing-page')}`,
              },
            ],
          },

          {
            title: 'Application Tools',
            path: '#/dashboard/menu_level/menu_level_1a',
            children: [
              {
                title: 'Application Writing',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'application-writing')}`,
              },
            ],
          },
          {
            title: 'E-commerce Tools',
            path: '#/dashboard/menu_level/menu_level_1a',
            children: [
              {
                title: 'Product Description                ',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'product-description')}`,
              },
              {
                title: 'Tagline Generator',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'tagline-generator')}`,
              },
              {
                title: 'Optimize Ebay Listing',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'optimize-ebay-listing')}`,
              },
              {
                title: 'Amazon Product Description',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'amazon-product-description')}`,
              },
            ],
          },
          {
            title: 'Idea Generation',
            path: '#/dashboard/menu_level/menu_level_1a',
            children: [
              {
                title: 'Niche Idea Generator',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'niche-idea-generator')}`,
              },
              {
                title: 'Lead Magnet ideas',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'lead-magnet-ideas')}`,
              },
            ],
          },
          {
            title: 'Image Prompts',
            path: '#/dashboard/menu_level/menu_level_1a',
            children: [
              {
                title: 'Logo Design Ideas',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'logo-design-ideas')}`,
              },
              {
                title: 'Ai Art',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'ai-art')}`,
              },
            ],
          },
          {
            title: 'Re-Purpose Content',
            path: '#/dashboard/menu_level/menu_level_1a',
            children: [
              {
                title: 'Video To Article Converter',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'video-to-article-converter')}`,
              },
              {
                title: 'Article To Video Script Convertor',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'article-to-video-script-convertor')}`,
              },
              {
                title: 'Blog To Reels Script',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'blog-to-reels-script')}`,
              },
              {
                title: 'Youtube Video To Blog Post',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'youtube-video-to-blog-post')}`,
              },
            ],
          },

          {
            title: 'Music Tools',
            path: '#/dashboard/menu_level/menu_level_1a',
            children: [
              {
                title: 'Song Lyrics Designer',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'song-lyrics-designer')}`,
              },
            ],
          },
          {
            title: 'Web Story',
            path: '#/dashboard/menu_level/menu_level_1a',
            children: [
              {
                title: 'Generate Web Story',
                path: `${paths.dashboard.tour.demo.details.replace(':slug', 'generate-web-story')}`,
              },
            ],
          },
        ],
      },
      {
        title: 'Utility Tools',
        path: 'ai-tools',
        icon: ICONS.label,
        children: [
          { title: 'PDF To JPG', path: 'https://speedychat.io/ai-tools/pdf-to-jpg' },
          { title: 'Image To PDF', path: 'https://speedychat.io/ai-tools/image-to-pdf' },
          { title: 'Word Count', path: 'https://speedychat.io/ai-tools/word-count' },
          { title: 'Merge PDF', path: 'https://speedychat.io/ai-tools/merge-pdf' },
          { title: 'Text To PDF', path: 'https://speedychat.io/ai-tools/text-to-pdf' },
          { title: 'Compress PDF', path: 'https://speedychat.io/ai-tools/compress-pdf' },
          { title: 'Docs To PDF', path: 'https://speedychat.io/ai-tools/docs-to-pdf' },
          { title: 'PDF SPlitter', path: 'https://speedychat.io/ai-tools/split-pdf' },
          { title: 'Barcode Scanner', path: 'https://speedychat.io/ai-tools/barcode-scanner' },
          { title: 'Base64 To PDF', path: 'https://speedychat.io/ai-tools/base64-to-pdf' },
          { title: 'PDF To Base64', path: 'https://speedychat.io/ai-tools/pdf-to-base64' },
          { title: 'ZIP Extractor', path: 'https://speedychat.io/ai-tools/zip-extractor' },
          // { title: 'Unlock PDF', path: 'https://speedychat.io/ai-tools/unlock-pdf' },
        ],
      },
      {
        title: 'Discover',
        path: '/discover',
        icon: ICONS.tour,
      },
      {
        title: 'Files',
        path: '/files',
        icon: ICONS.file,
      },

      // { title: 'Blank', path: paths.dashboard.blank, icon: ICONS.blank },
      // {
      //   title: 'Tour',
      //   path: paths.dashboard.tour.root,
      //   icon: ICONS.tour,
      //   children: [
      //     // { title: 'List', path: paths.dashboard.tour.root },
      //     { title: 'Details', path: paths.dashboard.tour.demo.details },
      //     // { title: 'Create', path: paths.dashboard.tour.new },
      //     // { title: 'Edit', path: paths.dashboard.tour.demo.edit },
      //   ],
      // },
    ],
  },

  /**
   * Item State
   */
];
