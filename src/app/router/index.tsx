import { lazy } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import LandingPage from '@/pages/landing';
import { AuthLayout, DashboardLayout, BuilderLayout } from '../layouts';
import { AuthGuard } from './AuthGuard';
import { GuestGuard } from './GuestGuard';
import { SessionGuard } from './SessionGuard';
import { SuspenseBoundary } from './SuspenseBoundary';

// Lazy load route target components to enable chunk code splitting
const Login = lazy(() => import('@/pages/auth/Login'));
const Register = lazy(() => import('@/pages/auth/Register'));
const ForgotPassword = lazy(() => import('@/pages/auth/ForgotPassword'));
const OAuthCallback = lazy(() => import('@/pages/auth/Callback'));
const Dashboard = lazy(() => import('@/pages/dashboard'));
const BuilderPage = lazy(() => import('@/pages/builder'));
const SettingsPage = lazy(() => import('@/pages/settings'));
const TemplatesPage = lazy(() => import('@/pages/templates'));
const TemplateDetail = lazy(() => import('@/pages/templates/Detail'));
const PublishPage = lazy(() => import('@/pages/publish'));
const AIGenerator = lazy(() => import('@/pages/ai-generator'));
const PreviewPage = lazy(() => import('@/pages/preview'));
const PublishedPage = lazy(() => import('@/pages/published'));
const IframeRenderer = lazy(() => import('@/pages/preview/IframeRenderer'));

const router = createBrowserRouter([
  // Public Route
  {
    path: '/',
    element: <LandingPage />,
  },
  // AI Generator Fullscreen Route
  {
    path: '/ai-generator',
    element: (
      <AuthGuard>
        <SuspenseBoundary>
          <AIGenerator />
        </SuspenseBoundary>
      </AuthGuard>
    ),
  },
  // Preview and Published Routes
  {
    path: '/preview/:siteId',
    element: (
      <SuspenseBoundary>
        <PreviewPage />
      </SuspenseBoundary>
    ),
  },
  {
    path: '/iframe-render',
    element: (
      <SuspenseBoundary>
        <IframeRenderer />
      </SuspenseBoundary>
    ),
  },
  {
    path: '/published/:slug',
    element: (
      <SuspenseBoundary>
        <PublishedPage />
      </SuspenseBoundary>
    ),
  },
  // Auth Routes
  {
    path: '/auth',
    element: (
      <GuestGuard>
        <AuthLayout />
      </GuestGuard>
    ),
    children: [
      {
        path: 'login',
        element: (
          <SuspenseBoundary>
            <Login />
          </SuspenseBoundary>
        ),
      },
      {
        path: 'register',
        element: (
          <SuspenseBoundary>
            <Register />
          </SuspenseBoundary>
        ),
      },
      {
        path: 'forgot-password',
        element: (
          <SuspenseBoundary>
            <ForgotPassword />
          </SuspenseBoundary>
        ),
      },
      {
        path: 'callback',
        element: (
          <SuspenseBoundary>
            <OAuthCallback />
          </SuspenseBoundary>
        ),
      },
    ],
  },
  // Protected Console Dashboard Routes
  {
    path: '/',
    element: (
      <AuthGuard>
        <DashboardLayout />
      </AuthGuard>
    ),
    children: [
      {
        path: 'dashboard',
        element: (
          <SuspenseBoundary>
            <Dashboard />
          </SuspenseBoundary>
        ),
      },
      {
        path: 'templates',
        element: (
          <SuspenseBoundary>
            <TemplatesPage />
          </SuspenseBoundary>
        ),
      },
      {
        path: 'templates/:id',
        element: (
          <SuspenseBoundary>
            <TemplateDetail />
          </SuspenseBoundary>
        ),
      },
      {
        path: 'settings',
        element: (
          <SuspenseBoundary>
            <SettingsPage />
          </SuspenseBoundary>
        ),
      },
      {
        path: 'publish',
        element: (
          <SuspenseBoundary>
            <PublishPage />
          </SuspenseBoundary>
        ),
      },
    ],
  },
  // Protected Builder Route
  {
    path: '/builder',
    element: (
      <AuthGuard>
        <BuilderLayout />
      </AuthGuard>
    ),
    children: [
      {
        index: true,
        element: (
          <SuspenseBoundary>
            <BuilderPage />
          </SuspenseBoundary>
        ),
      },
      {
        path: ':projectId',
        element: (
          <SuspenseBoundary>
            <BuilderPage />
          </SuspenseBoundary>
        ),
      },
    ],
  },
]);

export function AppRouter() {
  return (
    <SessionGuard>
      <RouterProvider router={router} />
    </SessionGuard>
  );
}
