import { paramCase } from 'src/utils/change-case';

import { _id, _slug, _postTitles } from 'src/_mock/assets';

// ----------------------------------------------------------------------

const MOCK_ID = _id[1];
const SLUG_ID = _slug[1];
const MOCK_TITLE = _postTitles[2];

const ROOTS = {
  AUTH: '/auth',
  AUTH_DEMO: '/auth-demo',
  DASHBOARD: '/',
};

// ----------------------------------------------------------------------

export const paths = {
  // comingSoon: '/coming-soon',
  maintenance: '/maintenance',
  pricing: '/pricing',
  checkout: '/checkout',
  payment: '/payment',
  about: '/about-us',
  contact: '/contact-us',
  faqs: '/help-center',
  privacy_policy: '/privacy-policy',
  page403: '/error/403',
  page404: '/error/404',
  page500: '/error/500',
  components: '/components',
  docs: 'https://docs.minimals.cc',
  changelog: 'https://docs.minimals.cc/changelog',
  zoneStore: 'https://mui.com/store/items/zone-landing-page/',
  minimalStore: 'https://mui.com/store/items/minimal-dashboard/',
  freeUI: 'https://mui.com/store/items/minimal-dashboard-free/',
  figma: 'https://www.figma.com/design/cAPz4pYPtQEXivqe11EcDE/%5BPreview%5D-Minimal-Web.v6.0.0',
  product: {
    root: `/product`,
    checkout: `/product/checkout`,
    details: (id) => `/product/${id}`,
    demo: { details: `/product/${MOCK_ID}` },
  },
  post: {
    root: `/post`,
    details: (title) => `/post/${paramCase(title)}`,
    demo: { details: `/post/${paramCase(MOCK_TITLE)}` },
  },
  // AUTH
  auth: {
    amplify: {
      // signIn: `${ROOTS.AUTH}/amplify/sign-in`,
      // verify: `${ROOTS.AUTH}/amplify/verify`,
      // signUp: `${ROOTS.AUTH}/amplify/sign-up`,
      // updatePassword: `${ROOTS.AUTH}/amplify/update-password`,
      // resetPassword: `${ROOTS.AUTH}/amplify/reset-password`,
      // changePassword: `${ROOTS.AUTH}/amplify/change-password`,
    },
    jwt: {
      // signIn: `${ROOTS.AUTH}/jwt/sign-in`,
      // signUp: `${ROOTS.AUTH}/jwt/sign-up`,
    },
    firebase: {
      // signIn: `${ROOTS.AUTH}/firebase/sign-in`,
      // verify: `${ROOTS.AUTH}/firebase/verify`,
      // signUp: `${ROOTS.AUTH}/firebase/sign-up`,
      // resetPassword: `${ROOTS.AUTH}/firebase/reset-password`,
    },
    auth0: {
      // signIn: `${ROOTS.AUTH}/auth0/sign-in`,
    },
    supabase: {
      // signIn: `${ROOTS.AUTH}/supabase/sign-in`,
      // verify: `${ROOTS.AUTH}/supabase/verify`,
      // signUp: `${ROOTS.AUTH}/supabase/sign-up`,
      // updatePassword: `${ROOTS.AUTH}/supabase/update-password`,
      // resetPassword: `${ROOTS.AUTH}/supabase/reset-password`,
    },
  },
  authDemo: {
    split: {
      // signIn: `${ROOTS.AUTH_DEMO}/split/sign-in`,
      // signUp: `${ROOTS.AUTH_DEMO}/split/sign-up`,
      // resetPassword: `${ROOTS.AUTH_DEMO}/split/reset-password`,
      // updatePassword: `${ROOTS.AUTH_DEMO}/split/update-password`,
      // verify: `${ROOTS.AUTH_DEMO}/split/verify`,
    },
    centered: {
      // signIn: `${ROOTS.AUTH_DEMO}/centered/sign-in`,
      // signUp: `${ROOTS.AUTH_DEMO}/centered/sign-up`,
      // resetPassword: `${ROOTS.AUTH_DEMO}/centered/reset-password`,
      // updatePassword: `${ROOTS.AUTH_DEMO}/centered/update-password`,
      // verify: `${ROOTS.AUTH_DEMO}/centered/verify`,
    },
  },
  // DASHBOARD
  dashboard: {
    root: ROOTS.DASHBOARD,
    mail: `${ROOTS.DASHBOARD}/mail`,
    chat: `/`,
    share: `/share/:shareId/:chatId`,
    chat_history: `/:id`,
    blank: `${ROOTS.DASHBOARD}/blank`,
    kanban: `${ROOTS.DASHBOARD}/kanban`,
    calendar: `${ROOTS.DASHBOARD}/calendar`,
    fileManager: `${ROOTS.DASHBOARD}/all-files/:name`,
    drafts: `${ROOTS.DASHBOARD}/drafts/:name`,
    changePassword: `${ROOTS.AUTH}/change-password`,
    // all_ai_assistant: `${ROOTS.DASHBOARD}/all-ai-assistant`,
    permission: `${ROOTS.DASHBOARD}/permission`,
    general: {
      app: `${ROOTS.DASHBOARD}/app`,
      ecommerce: `${ROOTS.DASHBOARD}/ecommerce`,
      analytics: `${ROOTS.DASHBOARD}/analytics`,
      banking: `${ROOTS.DASHBOARD}/banking`,
      booking: `${ROOTS.DASHBOARD}/booking`,
      file: `${ROOTS.DASHBOARD}/file`,
      course: `${ROOTS.DASHBOARD}/course`,
    },
    user: {
      root: `${ROOTS.DASHBOARD}/user/profile`,
    },

    ai_tools: {
      root: `/ai-tools`,
      summarizer: `/ai-tools/summarizer`,
      image_to_text: `/ai-tools/image-to-text`,
      assured_seo: `/ai-tools/assured-seo`,
      resume_generator: `/ai-tools/resume-generator`,
      humanize_content: `/ai-tools/humanize-content`,
      ppt_generator: `/ai-tools/ppt-generator`,
      scan_to_native_pdf: `/ai-tools/scanned-to-native-pdf`,
      magic_write: {
        root: `/ai-tools/magic-write`,
        new: `/ai-tools/magic-write/new`,
        edit: (id) => `/ai-tools/magic-write/edit/${id}`,
      },
      resume_builder: {
        root: `/ai-tools/resume-builder`,
        new: `/ai-tools/resume-builder/new`,
        edit: (id) => `/ai-tools/resume-builder/edit/${id}`,
      },
      // coming_soon: `/ai-tools/coming-soon`,
      // edit: (id) => `${ROOTS.DASHBOARD}/user/${id}/edit`,
      // demo: {
      //   edit: `${ROOTS.DASHBOARD}/user/${MOCK_ID}/edit`,
      // },
    },
    // ai_assistant : {
    //   root: `/ai_assistant`,
    //   tools: (id) => `/ai_assistant/${id}`,
    // },
    discover: `/discover`,

    product: {
      root: `${ROOTS.DASHBOARD}/product`,
      new: `${ROOTS.DASHBOARD}/product/new`,
      details: (id) => `${ROOTS.DASHBOARD}/product/${id}`,
      edit: (id) => `${ROOTS.DASHBOARD}/product/${id}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/product/${MOCK_ID}`,
        edit: `${ROOTS.DASHBOARD}/product/${MOCK_ID}/edit`,
      },
    },
    invoice: {
      root: `${ROOTS.DASHBOARD}/invoice`,
      new: `${ROOTS.DASHBOARD}/invoice/new`,
      details: (id) => `${ROOTS.DASHBOARD}/invoice/${id}`,
      edit: (id) => `${ROOTS.DASHBOARD}/invoice/${id}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/invoice/${MOCK_ID}`,
        edit: `${ROOTS.DASHBOARD}/invoice/${MOCK_ID}/edit`,
      },
    },
    post: {
      root: `${ROOTS.DASHBOARD}/post`,
      new: `${ROOTS.DASHBOARD}/post/new`,
      details: (title) => `${ROOTS.DASHBOARD}/post/${paramCase(title)}`,
      edit: (title) => `${ROOTS.DASHBOARD}/post/${paramCase(title)}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/post/${paramCase(MOCK_TITLE)}`,
        edit: `${ROOTS.DASHBOARD}/post/${paramCase(MOCK_TITLE)}/edit`,
      },
    },
    order: {
      root: `${ROOTS.DASHBOARD}/order`,
      details: (id) => `${ROOTS.DASHBOARD}/order/${id}`,
      demo: {
        details: `${ROOTS.DASHBOARD}/order/${MOCK_ID}`,
      },
    },
    job: {
      root: `${ROOTS.DASHBOARD}/job`,
      new: `${ROOTS.DASHBOARD}/job/new`,
      details: (id) => `${ROOTS.DASHBOARD}/job/${id}`,
      edit: (id) => `${ROOTS.DASHBOARD}/job/${id}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/job/${MOCK_ID}`,
        edit: `${ROOTS.DASHBOARD}/job/${MOCK_ID}/edit`,
      },
    },
    tour: {
      root: `/ai-assistant`,
      // new: `${ROOTS.DASHBOARD}/tour/new`,
      // details: (id) => `${ROOTS.DASHBOARD}/tour/${id}`,
      // edit: (id) => `${ROOTS.DASHBOARD}/tour/${id}/edit`,
      demo: {
        details: `/ai-assistant/:slug`,
        view_all: `/ai-assistant/:slug/:_id`,
        // edit: `/tour/${MOCK_ID}/edit`,
      },
    },
  },
};
