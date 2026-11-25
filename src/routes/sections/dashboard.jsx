import { lazy, Suspense } from 'react';
import { Outlet } from 'react-router-dom';

import { CONFIG } from 'src/config-global';
import { DashboardLayout } from 'src/layouts/dashboard';

import { LoadingScreen } from 'src/components/loading-screen';

import { AuthGuard } from 'src/auth/guard';
import { HelpCenter } from 'src/sections/faqs/view';
import { ChangePassword } from 'src/sections/ChangePassword/change-password';
import { Discover } from 'src/sections/discover/discover';
import { Files } from 'src/sections/files/files';
import ProtectedRoutes from '../protectedRoutes/ProtectedRoutes';
import PdfPreviewer from 'src/components/PdfPreviewer/PdfPreviewer';
import PDFPreviewer from 'src/pages/pdf-previewer/PdfPreviewer';
import PPTXPreviewer from 'src/pages/pptx-previewer/PptxPreviewer';
import { Workspace } from 'src/sections/summarizer/workspace';
import ResumeBuilderAtsChecker from 'src/sections/resume-builder/ResumeBuilderAtsChecker';
// import PptxPreviewer from 'src/components/pptxPreviewer/pptxPreviewer';
// import PrivacyPolicyContent from 'src/sections/auth/jwt/privacy-policy';

// ----------------------------------------------------------------------

// Overview
const IndexPage = lazy(() => import('src/pages/dashboard'));
const OverviewEcommercePage = lazy(() => import('src/pages/dashboard/ecommerce'));
const OverviewAnalyticsPage = lazy(() => import('src/pages/dashboard/analytics'));
const OverviewBankingPage = lazy(() => import('src/pages/dashboard/banking'));
const OverviewBookingPage = lazy(() => import('src/pages/dashboard/booking'));
const OverviewFilePage = lazy(() => import('src/pages/dashboard/file'));
const OverviewCoursePage = lazy(() => import('src/pages/dashboard/course'));
// Product
const ProductDetailsPage = lazy(() => import('src/pages/dashboard/product/details'));
const ProductListPage = lazy(() => import('src/pages/dashboard/product/list'));
const ProductCreatePage = lazy(() => import('src/pages/dashboard/product/new'));
const ProductEditPage = lazy(() => import('src/pages/dashboard/product/edit'));
// Order
const OrderListPage = lazy(() => import('src/pages/dashboard/order/list'));
const OrderDetailsPage = lazy(() => import('src/pages/dashboard/order/details'));
// Invoice
const InvoiceListPage = lazy(() => import('src/pages/dashboard/invoice/list'));
const InvoiceDetailsPage = lazy(() => import('src/pages/dashboard/invoice/details'));
const InvoiceCreatePage = lazy(() => import('src/pages/dashboard/invoice/new'));
const InvoiceEditPage = lazy(() => import('src/pages/dashboard/invoice/edit'));
// User
const UserProfilePage = lazy(() => import('src/pages/dashboard/user/profile'));
const ReferAndEarn = lazy(() => import('src/pages/dashboard/refer-and-earn'));
const UserCardsPage = lazy(() => import('src/pages/dashboard/user/cards'));
const UserListPage = lazy(() => import('src/pages/dashboard/user/list'));
const UserAccountPage = lazy(() => import('src/pages/dashboard/user/account'));
const UserCreatePage = lazy(() => import('src/pages/dashboard/user/new'));
const UserEditPage = lazy(() => import('src/pages/dashboard/user/edit'));
// Blog
const BlogPostsPage = lazy(() => import('src/pages/dashboard/post/list'));
const BlogPostPage = lazy(() => import('src/pages/dashboard/post/details'));
const BlogNewPostPage = lazy(() => import('src/pages/dashboard/post/new'));
const BlogEditPostPage = lazy(() => import('src/pages/dashboard/post/edit'));
// Job
const JobDetailsPage = lazy(() => import('src/pages/dashboard/job/details'));
const JobListPage = lazy(() => import('src/pages/dashboard/job/list'));
const JobCreatePage = lazy(() => import('src/pages/dashboard/job/new'));
const JobEditPage = lazy(() => import('src/pages/dashboard/job/edit'));
// Tour
const TourDetailsPage = lazy(() => import('src/pages/dashboard/tour/details'));
const TourListPage = lazy(() => import('src/pages/dashboard/tour/list'));
const TourCreatePage = lazy(() => import('src/pages/dashboard/tour/new'));
const TourEditPage = lazy(() => import('src/pages/dashboard/tour/edit'));
// File manager
const FileManagerPage = lazy(() => import('src/pages/dashboard/file-manager'));
const DraftManagerPage = lazy(() => import('src/pages/dashboard/drafts'));
const AllAiAssistant = lazy(() => import('src/pages/dashboard/all-ai-assistant'));
// App
const ChatPage = lazy(() => import('src/pages/dashboard/chat'));
const MailPage = lazy(() => import('src/pages/dashboard/mail'));
const CalendarPage = lazy(() => import('src/pages/dashboard/calendar'));
const KanbanPage = lazy(() => import('src/pages/dashboard/kanban'));
// Test render page by role
const PermissionDeniedPage = lazy(() => import('src/pages/dashboard/permission'));
// Blank page
const ParamsPage = lazy(() => import('src/pages/dashboard/params'));
const BlankPage = lazy(() => import('src/pages/dashboard/blank'));
const ComingSoonView = lazy(() => import('src/pages/coming-soon/index'));

// ai tools page
const AllAiTools = lazy(() => import('src/pages/dashboard/all-tools'));
const AssuredSeo = lazy(() => import('src/pages/dashboard/assured-seo'));
const HumanizeContent = lazy(() => import('src/pages/dashboard/humanize-content'));
const ImageToText = lazy(() => import('src/pages/dashboard/image-to-text'));
const Summarizer = lazy(() => import('src/pages/dashboard/summarizer'));
const ScanToNativePdf = lazy(() => import('src/pages/dashboard/scan-to-native-pdf'));
const PPTGenerator = lazy(() => import('src/pages/dashboard/ppt-generator'));
const MagicWrite = lazy(() => import('src/pages/dashboard/magic-write'));
const MagicWriteNew = lazy(() => import('src/pages/dashboard/magic-write-new'));

const ResumeBuilder = lazy(() => import('src/pages/dashboard/resume-builder'));
const ResumeBuilderNew = lazy(() => import('src/pages/dashboard/resume-builder-new'));



// ----------------------------------------------------------------------

const layoutContent = (
  <DashboardLayout>
    <Suspense fallback={<LoadingScreen />}>
      <Outlet />
    </Suspense>
  </DashboardLayout>
);

export const dashboardRoutes = [
  {
    path: '/',
    element: <>{layoutContent}</>,
    children: [
      { element: <ChatPage />, index: true },
      {
        path: '/:id',
        element: (
          <ProtectedRoutes>
            <ChatPage />
          </ProtectedRoutes>
        ),
      },
      {
        path: '/share/:shareId/:chatId',
        element: (
          // <ProtectedRoutes>
          <ChatPage />
          // </ProtectedRoutes>
        ),
      },
      // { path: 'ecommerce', element: <OverviewEcommercePage /> },
      // { path: 'analytics', element: <OverviewAnalyticsPage /> },
      // { path: 'banking', element: <OverviewBankingPage /> },
      // { path: 'booking', element: <OverviewBookingPage /> },
      // { path: 'course', element: <OverviewCoursePage /> },
      // { path: '/change-password', element: <ChangePassword /> },
      {
        path: 'ai-tools',
        children: [
          { element: <AllAiTools />, index: true },
          { path: 'humanize-content', element: <HumanizeContent /> },
          {
            path: 'humanize-content/:id',
            element: (
              <ProtectedRoutes>
                <HumanizeContent />
              </ProtectedRoutes>
            ),
          },
          { path: 'assured-seo', element: <AssuredSeo /> },
          {
            path: 'assured-seo/:id',
            element: (
              <ProtectedRoutes>
                <AssuredSeo />
              </ProtectedRoutes>
            ),
          },
          { path: 'ppt-generator', element: <PPTGenerator /> },
          {
            path: 'ppt-generator/:id',
            element: (
              <ProtectedRoutes>
                <PPTGenerator />
              </ProtectedRoutes>
            ),
          },

          { path: 'summarizer', element: <Summarizer /> },
          { path: 'workspace', element: <Workspace /> },
          {
            path: 'summarizer/:id',
            element: (
              <ProtectedRoutes>
                <Summarizer />
              </ProtectedRoutes>
            ),
          },
          {
            path: 'workspace/:id',
            element: (
              <ProtectedRoutes>
                <Workspace />
              </ProtectedRoutes>
            ),
          },
          { path: 'image-to-text', element: <ImageToText /> },
          {
            path: 'image-to-text/:id',
            element: (
              <ProtectedRoutes>
                <ImageToText />
              </ProtectedRoutes>
            ),
          },
          { path: 'scanned-to-native-pdf', element: <ScanToNativePdf /> },
          {
            path: 'scanned-to-native-pdf/:id',
            element: (
              <ProtectedRoutes>
                <ScanToNativePdf />
              </ProtectedRoutes>
            ),
          },
          {
            path: 'magic-write',
            element: (
              <ProtectedRoutes>
                <MagicWrite />
              </ProtectedRoutes>
            ),
          },
          {
            path: 'magic-write/new',
            element: (
              <ProtectedRoutes>
                <MagicWriteNew />
              </ProtectedRoutes>
            ),
          },
          {
            path: 'magic-write/edit/:id',
            element: (
              <ProtectedRoutes>
                <MagicWriteNew />
              </ProtectedRoutes>
            ),
          },


          {
            path: 'resume-builder',
            element: (
              <ProtectedRoutes>
                <ResumeBuilder />
              </ProtectedRoutes>
            ),
          },
          {
            path: 'resume-builder/new',
            element: (
              <ProtectedRoutes>
                <ResumeBuilderNew />
              </ProtectedRoutes>
            ),
          },
          {
            path: 'resume-builder/ats-checker',
            element: (
              <ProtectedRoutes>
                <ResumeBuilderAtsChecker />
              </ProtectedRoutes>
            ),
          },
          {
            path: 'resume-builder/edit/:id',
            element: (
              <ProtectedRoutes>
                <ResumeBuilderNew />
              </ProtectedRoutes>
            ),
          },
          {
            path: 'resume-builder/edit/:id/:userId',
            element: (
              // <ProtectedRoutes>
                <ResumeBuilderNew />
              // </ProtectedRoutes>
            ),
          },
          // { path: 'coming-soon', element: <ComingSoonView /> },
        ],
      },
      {
        path: 'ai-assistant',
        children: [
          { element: <AllAiAssistant />, index: true },
          {
            path: '/ai-assistant/:slug',
            element: <ProductDetailsPage />,
          },
          {
            path: '/ai-assistant/:slug/:_id',
            element: (
              <ProtectedRoutes>
                <ProductDetailsPage />
              </ProtectedRoutes>
            ),
          },
        ],
      },
      {
        path: 'discover',
        children: [
          { element: <Discover />, index: true },
          { path: '/discover/:slug', element: <Discover /> },
        ],
      },
      {
        path: 'files',
        element: (
          <ProtectedRoutes>
            <Files />
          </ProtectedRoutes>
        ),
      },
      {
        path: 'pdf-previewer',
        element: (
          <ProtectedRoutes>
            <PDFPreviewer />
          </ProtectedRoutes>
        ),
      },
      {
        path: 'pptx-previewer',
        element: (
          <ProtectedRoutes>
            <PPTXPreviewer />
          </ProtectedRoutes>
        ),
      },
      {
        path: 'pptx-previewer/:docs_id/:user_id',
        element: (
          // <ProtectedRoutes>
          <PPTXPreviewer />
          // </ProtectedRoutes>
        ),
      },
      {
        path: 'pdf-previewer/:id',
        element: (
          <ProtectedRoutes>
            <PDFPreviewer />
          </ProtectedRoutes>
        ),
      },

      // { path: 'resume-generator', element: <ResumeGenerator /> },
      // { path: 'resume-generator/:id', element: <ResumeGenerator /> },
      // { path: ':id/edit', element: <UserEditPage /> },
      // {
      //   path: 'product',
      //   children: [
      //     { element: <ProductListPage />, index: true },
      //     { path: 'list', element: <ProductListPage /> },
      //     { path: ':id', element: <ProductDetailsPage /> },
      //     { path: 'new', element: <ProductCreatePage /> },
      //     { path: ':id/edit', element: <ProductEditPage /> },
      //   ],
      // },
      // {
      //   path: 'order',
      //   children: [
      //     { element: <OrderListPage />, index: true },
      //     { path: 'list', element: <OrderListPage /> },
      //     { path: ':id', element: <OrderDetailsPage /> },
      //   ],
      // },
      // {
      //   path: 'invoice',
      //   children: [
      //     { element: <InvoiceListPage />, index: true },
      //     { path: 'list', element: <InvoiceListPage /> },
      //     { path: ':id', element: <InvoiceDetailsPage /> },
      //     { path: ':id/edit', element: <InvoiceEditPage /> },
      //     { path: 'new', element: <InvoiceCreatePage /> },
      //   ],
      // },
      // {
      //   path: 'post',
      //   children: [
      //     { element: <BlogPostsPage />, index: true },
      //     { path: 'list', element: <BlogPostsPage /> },
      // { path: ':title', element: <BlogPostPage /> },
      //     { path: ':title/edit', element: <BlogEditPostPage /> },
      //     { path: 'new', element: <BlogNewPostPage /> },
      //   ],
      // },
      // {
      //   path: 'job',
      //   children: [
      //     { element: <JobListPage />, index: true },
      //     { path: 'list', element: <JobListPage /> },
      //     { path: ':id', element: <JobDetailsPage /> },
      //     { path: 'new', element: <JobCreatePage /> },
      //     { path: ':id/edit', element: <JobEditPage /> },
      //   ],
      // },
      // {
      //   path: 'tour',
      //   children: [
      //     { element: <TourListPage />, index: true },
      //     { path: 'list', element: <TourListPage /> },
      //     { path: ':id', element: <TourDetailsPage /> },
      //     { path: 'new', element: <TourCreatePage /> },
      //     { path: ':id/edit', element: <TourEditPage /> },
      //   ],
      // },
      {
        path: 'all-files/:name',
        element: (
          <ProtectedRoutes>
            <FileManagerPage />
          </ProtectedRoutes>
        ),
      },
      {
        path: 'drafts/:name',
        element: (
          <ProtectedRoutes>
            <DraftManagerPage />
          </ProtectedRoutes>
        ),
      },
      // { path: 'mail', element: <MailPage /> },
      // { path: 'calendar', element: <CalendarPage /> },
      // { path: 'permission', element: <PermissionDeniedPage /> },
      // { path: 'kanban', element: <KanbanPage /> },
      // { path: 'params', element: <ParamsPage /> },
      // { path: 'blank', element: <BlankPage /> },
      // { path: 'chat', element: <ChatPage /> },
      {
        path: '/user-profile',
        element: (
          <ProtectedRoutes>
            <UserProfilePage />
          </ProtectedRoutes>
        ),
      },
      {
        path: '/user-profile/:id',
        element: (
          <ProtectedRoutes>
            <UserProfilePage />
          </ProtectedRoutes>
        ),
      },
      {
        path: '/refer-and-earn',
        element: (
          <ProtectedRoutes>
            <ReferAndEarn />
          </ProtectedRoutes>
        ),
      },
      { path: '/help-center', element: <HelpCenter /> },
      // { path: '/privacy-policy', element: <PrivacyPolicyContent/> },
    ],
  },
];
