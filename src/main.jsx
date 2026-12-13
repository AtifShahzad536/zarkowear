import { StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import RequireAdmin from './components/admin/RequireAdmin.jsx';
import { ToastProvider } from './components/ui/ToastProvider.jsx';
import { SiteConfigProvider } from './context/SiteConfigContext.jsx';
import { Provider } from 'react-redux';
import { store } from './store/index.js';
import ErrorBoundary from './components/ui/ErrorBoundary.jsx';
import RouteErrorBoundary from './components/ui/RouteErrorBoundary.jsx';
import { lazyWithRetry } from './utils/lazy-retry.js';

if (typeof window !== 'undefined') {
  window.addEventListener('vite:preloadError', (event) => {
    event.preventDefault();
    window.location.reload();
  });
}

import HomePage from './pages/HomePage.jsx';
import CategoryRoutePage from './pages/CategoryRoutePage.jsx';
import ProductDetailView from './components/detail/ProductDetailView.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
const CustomOrderPage = lazyWithRetry(() => import('./pages/CustomOrderPage.jsx'), 'CustomOrderPage');
const ContactPage = lazyWithRetry(() => import('./pages/ContactPage.jsx'), 'ContactPage');
const AboutPage = lazyWithRetry(() => import('./pages/AboutPage.jsx'), 'AboutPage');
const AdminLayout = lazyWithRetry(() => import('./components/admin/AdminLayout.jsx'), 'AdminLayout');
const AdminLogin = lazyWithRetry(() => import('./pages/AdminLogin.jsx'), 'AdminLogin');
const BuilderPage = lazyWithRetry(() => import('./pages/BuilderPage.jsx'), 'BuilderPage');
const ModelSelectionPage = lazyWithRetry(() => import('./pages/ModelSelectionPage.jsx'), 'ModelSelectionPage');
const BlogsPage = lazyWithRetry(() => import('./pages/BlogsPage.jsx'), 'BlogsPage');
const BlogDetailPage = lazyWithRetry(() => import('./pages/BlogDetailPage.jsx'), 'BlogDetailPage');
const PrivacyPolicyPage = lazyWithRetry(() => import('./pages/PrivacyPolicyPage.jsx'), 'PrivacyPolicyPage');
const TermsPage = lazyWithRetry(() => import('./pages/TermsPage.jsx'), 'TermsPage');
const SportswearFabricsPage = lazyWithRetry(() => import('./pages/SportswearFabricsPage.jsx'), 'SportswearFabricsPage');
const SublimationSportswearPage = lazyWithRetry(() => import('./pages/SublimationSportswearPage.jsx'), 'SublimationSportswearPage');
const AllProductsPage = lazyWithRetry(() => import('./pages/AllProductsPage.jsx'), 'AllProductsPage');
const LocalLandingPage = lazyWithRetry(() => import('./pages/LocalLandingPage.jsx'), 'LocalLandingPage');
const ManufacturingPage = lazyWithRetry(() => import('./pages/ManufacturingPage.jsx'), 'ManufacturingPage');
const ShippingPage = lazyWithRetry(() => import('./pages/ShippingPage.jsx'), 'ShippingPage');
const FaqPage = lazyWithRetry(() => import('./pages/FaqPage.jsx'), 'FaqPage');
const SearchPage = lazyWithRetry(() => import('./pages/SearchPage.jsx'), 'SearchPage');
const DynamicCmsPage = lazyWithRetry(() => import('./pages/DynamicCmsPage.jsx'), 'DynamicCmsPage');

// Enterprise 16-Module Admin Workspaces
const AdminDashboardPage = lazyWithRetry(() => import('./modules/admin/AdminDashboardPage.jsx'), 'AdminDashboardPage');
const AdminPagesPage = lazyWithRetry(() => import('./modules/admin/AdminPagesPage.jsx'), 'AdminPagesPage');
const AdminPageEditorPage = lazyWithRetry(() => import('./modules/admin/AdminPageEditorPage.jsx'), 'AdminPageEditorPage');
const AdminNavigationPage = lazyWithRetry(() => import('./modules/admin/AdminNavigationPage.jsx'), 'AdminNavigationPage');
const AdminProductsPage = lazyWithRetry(() => import('./modules/admin/AdminProductsPage.jsx'), 'AdminProductsPage');
const AdminCategoriesPage = lazyWithRetry(() => import('./modules/admin/AdminCategoriesPage.jsx'), 'AdminCategoriesPage');
const AdminInquiriesPage = lazyWithRetry(() => import('./modules/admin/AdminInquiriesPage.jsx'), 'AdminInquiriesPage');
const AdminThreeDQueriesPage = lazyWithRetry(() => import('./modules/admin/AdminThreeDQueriesPage.jsx'), 'AdminThreeDQueriesPage');
const AdminClubQueriesPage = lazyWithRetry(() => import('./modules/admin/AdminClubQueriesPage.jsx'), 'AdminClubQueriesPage');
const AdminMediaPage = lazyWithRetry(() => import('./modules/admin/AdminMediaPage.jsx'), 'AdminMediaPage');
const AdminSocialPage = lazyWithRetry(() => import('./modules/admin/AdminSocialPage.jsx'), 'AdminSocialPage');
const AdminSeoPage = lazyWithRetry(() => import('./modules/admin/AdminSeoPage.jsx'), 'AdminSeoPage');
const AdminSettingsPage = lazyWithRetry(() => import('./modules/admin/AdminSettingsPage.jsx'), 'AdminSettingsPage');
const AdminBlogsPage = lazyWithRetry(() => import('./modules/admin/AdminBlogsPage.jsx'), 'AdminBlogsPage');
const AdminUsersPage = lazyWithRetry(() => import('./modules/admin/AdminUsersPage.jsx'), 'AdminUsersPage');
const AdminReportsPage = lazyWithRetry(() => import('./modules/admin/AdminReportsPage.jsx'), 'AdminReportsPage');
const AdminNotificationsPage = lazyWithRetry(() => import('./modules/admin/AdminNotificationsPage.jsx'), 'AdminNotificationsPage');
const AdminActivityLogsPage = lazyWithRetry(() => import('./modules/admin/AdminActivityLogsPage.jsx'), 'AdminActivityLogsPage');
const AdminSystemPage = lazyWithRetry(() => import('./modules/admin/AdminSystemPage.jsx'), 'AdminSystemPage');

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <RouteErrorBoundary />,
    children: [
      { path: 'admin/login', element: <AdminLogin /> },
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'about-us', element: <AboutPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'custom', element: <CustomOrderPage /> },
      { path: 'register-club-store', element: <Navigate to="/contact" replace /> },
      { path: 'register', element: <Navigate to="/contact" replace /> },
      { path: 'detail', element: <ProductDetailView /> },
      { path: 'blogs', element: <BlogsPage /> },
      { path: 'blogs/:slug', element: <BlogDetailPage /> },
      { path: 'blog', element: <Navigate to="/blogs" replace /> },
      { path: 'blog/:slug', element: <Navigate to="/blogs" replace /> },
      { path: 'custom-sportswear-california', element: <LocalLandingPage stateSlug="california" /> },
      { path: 'custom-sportswear-texas', element: <LocalLandingPage stateSlug="texas" /> },
      { path: 'custom-sportswear-new-york', element: <LocalLandingPage stateSlug="new-york" /> },
      { path: 'custom-sportswear-florida', element: <LocalLandingPage stateSlug="florida" /> },
      { path: 'custom-sportswear-illinois', element: <LocalLandingPage stateSlug="illinois" /> },
      { path: 'custom-sportswear-:state', element: <LocalLandingPage /> },
      { path: 'privacy-policy', element: <PrivacyPolicyPage /> },
      { path: 'terms', element: <TermsPage /> },
      { path: 'terms-conditions', element: <Navigate to="/terms" replace /> },
      { path: 'sportswear-fabrics', element: <SportswearFabricsPage /> },
      { path: 'fabric', element: <SportswearFabricsPage /> },
      { path: 'sublimation-sportswear', element: <SublimationSportswearPage /> },
      { path: 'products', element: <AllProductsPage /> },
      { path: 'custom-uniforms', element: <Navigate to="/products" replace /> },
      { path: 'manufacturing', element: <ManufacturingPage /> },
      { path: 'how-it-works', element: <ManufacturingPage /> },
      { path: 'shipping', element: <ShippingPage /> },
      { path: 'faq', element: <FaqPage /> },
      { path: 'search', element: <SearchPage /> },
      { path: 'p/:slug', element: <DynamicCmsPage /> },

      // Sports Catalogs & Redirects
      { path: 'football', element: <Navigate to="/custom-football-uniforms" replace /> },
      { path: 'custom-football-uniforms', element: <CategoryRoutePage slug="football" /> },
      { path: 'wrestling', element: <Navigate to="/custom-wrestling-singlets" replace /> },
      { path: 'custom-wrestling-uniforms', element: <Navigate to="/custom-wrestling-singlets" replace /> },
      { path: 'custom-wrestling-gear', element: <Navigate to="/custom-wrestling-singlets" replace /> },
      { path: 'custom-wrestling-singlets-manufacturer', element: <Navigate to="/custom-wrestling-singlets" replace /> },
      { path: 'custom-wrestling-singlets', element: <CategoryRoutePage slug="wrestling" /> },
      { path: 'cricket', element: <Navigate to="/custom-cricket-uniforms" replace /> },
      { path: 'custom-cricket-uniforms', element: <CategoryRoutePage slug="cricket" /> },
      { path: 'basketball', element: <Navigate to="/custom-basketball-uniforms" replace /> },
      { path: 'custom-basketball-jerseys', element: <Navigate to="/custom-basketball-uniforms" replace /> },
      { path: 'custom-basketball-uniforms', element: <CategoryRoutePage slug="basketball" /> },
      { path: 'hockey', element: <Navigate to="/custom-ice-hockey-uniforms" replace /> },
      { path: 'rugby', element: <Navigate to="/custom-rugby-uniforms" replace /> },
      { path: 'custom-rugby-uniforms', element: <CategoryRoutePage slug="rugby" /> },
      { path: 'tennis', element: <Navigate to="/custom-tennis-apparel" replace /> },
      { path: 'custom-tennis-uniforms', element: <Navigate to="/custom-tennis-apparel" replace /> },
      { path: 'custom-tennis-apparel', element: <CategoryRoutePage slug="tennis" /> },
      { path: 'running', element: <Navigate to="/custom-running-apparel" replace /> },
      { path: 'custom-running-apparel', element: <CategoryRoutePage slug="running" /> },
      { path: 'gym', element: <Navigate to="/custom-gym-fitness-wear" replace /> },
      { path: 'custom-gym-fitness-wear', element: <CategoryRoutePage slug="gym" /> },
      { path: 'custom-activewear-manufacturer', element: <Navigate to="/custom-gym-fitness-wear" replace /> },
      { path: 'private-label-low-moq', element: <Navigate to="/custom-gym-fitness-wear" replace /> },
      { path: 'oem-private-label-sportswear', element: <Navigate to="/custom-gym-fitness-wear" replace /> },
      { path: 'private-label-activewear-low-moq', element: <Navigate to="/custom-gym-fitness-wear" replace /> },
      { path: 'softball', element: <Navigate to="/custom-softball-uniforms" replace /> },
      { path: 'custom-softball-uniforms', element: <CategoryRoutePage slug="softball" /> },
      { path: 'soccer', element: <Navigate to="/custom-soccer-uniforms" replace /> },
      { path: 'custom-soccer-uniforms', element: <CategoryRoutePage slug="soccer" /> },
      { path: 'sublimated-soccer-jerseys-wholesale', element: <Navigate to="/custom-soccer-uniforms" replace /> },
      { path: 'goalkeeper', element: <Navigate to="/custom-goalkeeper-uniforms" replace /> },
      { path: 'custom-goalkeeper-uniforms', element: <CategoryRoutePage slug="goalkeeper" /> },
      { path: 'volleyball', element: <Navigate to="/custom-volleyball-uniforms" replace /> },
      { path: 'custom-volleyball-uniforms', element: <CategoryRoutePage slug="volleyball" /> },
      { path: 'ice-hockey', element: <Navigate to="/custom-ice-hockey-uniforms" replace /> },
      { path: 'custom-ice-hockey-jerseys', element: <Navigate to="/custom-ice-hockey-uniforms" replace /> },
      { path: 'custom-ice-hockey-uniforms', element: <CategoryRoutePage slug="ice-hockey" /> },
      { path: 'baseball', element: <Navigate to="/custom-baseball-uniforms" replace /> },
      { path: 'custom-baseball-uniforms', element: <CategoryRoutePage slug="baseball" /> },
      { path: 'lacrosse', element: <Navigate to="/custom-lacrosse-uniforms" replace /> },
      { path: 'custom-lacrosse-uniforms', element: <CategoryRoutePage slug="lacrosse" /> },
      { path: 'streetwear', element: <Navigate to="/custom-streetwear-apparel" replace /> },
      { path: 'custom-streetwear-apparel', element: <CategoryRoutePage slug="streetwear" /> },
      { path: 'sports-wears', element: <Navigate to="/custom-streetwear-apparel" replace /> },

      // Accessories & Additional Categories
      { path: 'shoes', element: <CategoryRoutePage slug="shoes" /> },
      { path: 'gloves', element: <CategoryRoutePage slug="gloves" /> },
      { path: 'custom-sports-gloves', element: <CategoryRoutePage slug="gloves" /> },
      { path: 'caps', element: <CategoryRoutePage slug="caps" /> },
      { path: 'custom-sports-caps-headwear', element: <CategoryRoutePage slug="caps" /> },
      { path: 'bags', element: <CategoryRoutePage slug="bags" /> },
      { path: 'custom-sports-gear-bags', element: <CategoryRoutePage slug="bags" /> },
      { path: 'headwear', element: <Navigate to="/caps" replace /> },
      { path: 'varsity-jackets', element: <Navigate to="/custom" replace /> },
      { path: 'workwear', element: <Navigate to="/custom" replace /> },
      { path: 'custom-esports-uniforms', element: <CategoryRoutePage slug="esports" /> },
      { path: 'esports', element: <Navigate to="/custom-esports-uniforms" replace /> },
      { path: 'custom-flag-football-uniforms', element: <CategoryRoutePage slug="flag-football" /> },
      { path: 'flag-football', element: <Navigate to="/custom-flag-football-uniforms" replace /> },
      { path: 'custom-field-hockey-uniforms', element: <CategoryRoutePage slug="field-hockey" /> },
      { path: 'field-hockey', element: <Navigate to="/custom-field-hockey-uniforms" replace /> },

      // Hierarchical Product Detail Route
      { path: ':categorySlug/:productSlug', element: <ProductDetailView /> },

      // 3D Builder Routes
      { path: 'builder', element: <BuilderPage /> },
      { path: 'uniform-builder', element: <Navigate to="/builder" replace /> },
      { path: 'uniform-builder/:id', element: <Navigate to="/builder" replace /> },
      { path: 'builder/models', element: <ModelSelectionPage /> },
      { path: 'builder/basketball', element: <BuilderPage sportSlug="basketball" /> },
      { path: 'builder/softball', element: <BuilderPage sportSlug="softball" /> },
      { path: 'builder/football', element: <BuilderPage sportSlug="football" /> },
      { path: 'builder/soccer', element: <BuilderPage sportSlug="soccer" /> },
      { path: 'builder/rugby', element: <BuilderPage sportSlug="rugby" /> },
      { path: 'builder/:id', element: <BuilderPage /> },

      // Admin Routes
      {
        path: 'admin',
        element: <RequireAdmin />,
        children: [
          {
            path: '',
            element: <AdminLayout />,
            children: [
              { index: true, element: <AdminDashboardPage /> },
              { path: 'pages', element: <AdminPagesPage /> },
              { path: 'pages/:id', element: <AdminPageEditorPage /> },
              { path: 'navigation', element: <AdminNavigationPage /> },
              { path: 'products', element: <AdminProductsPage /> },
              { path: 'categories', element: <AdminCategoriesPage /> },
              { path: 'inquiries', element: <AdminInquiriesPage /> },
              { path: '3d-queries', element: <AdminThreeDQueriesPage /> },
              { path: 'club-queries', element: <AdminClubQueriesPage /> },
              { path: 'media', element: <AdminMediaPage /> },
              { path: 'social', element: <AdminSocialPage /> },
              { path: 'seo', element: <AdminSeoPage /> },
              { path: 'settings', element: <AdminSettingsPage /> },
              { path: 'home', element: <AdminSettingsPage /> },
              { path: 'testimonials', element: <AdminSettingsPage /> },
              { path: 'top-selling', element: <AdminSettingsPage /> },
              { path: 'blogs', element: <AdminBlogsPage /> },
              { path: 'users', element: <AdminUsersPage /> },
              { path: 'reports', element: <AdminReportsPage /> },
              { path: 'notifications', element: <AdminNotificationsPage /> },
              { path: 'activity-logs', element: <AdminActivityLogsPage /> },
              { path: 'system', element: <AdminSystemPage /> },
            ],
          },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

const LoadingFallback = () => (
  <div className="min-h-screen bg-white text-black flex items-center justify-center font-sans text-xs uppercase tracking-widest">
    Loading Zarko Sportswear...
  </div>
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <ErrorBoundary>
        <Suspense fallback={<LoadingFallback />}>
          <SiteConfigProvider>
            <ToastProvider>
              <RouterProvider router={router} />
            </ToastProvider>
          </SiteConfigProvider>
        </Suspense>
      </ErrorBoundary>
    </Provider>
  </StrictMode>
);

if (typeof window !== 'undefined' && typeof window.__hideZarkoPreloader === 'function') {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      window.__hideZarkoPreloader();
    });
  });
}
