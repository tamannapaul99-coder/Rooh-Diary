import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';

// Lazy-loaded pages for optimal Core Web Vitals & code splitting
const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const PromptsPage = lazy(() => import('./pages/PromptsPage'));
const ExplorePage = lazy(() => import('./pages/ExplorePage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const FaqPage = lazy(() => import('./pages/FaqPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const DailySanctuaryPage = lazy(() => import('./pages/DailySanctuaryPage'));
const MindfulEditorPage = lazy(() => import('./pages/MindfulEditorPage'));
const WhisperStreamPage = lazy(() => import('./pages/WhisperStreamPage'));
const EmotionalLandscapePage = lazy(() => import('./pages/EmotionalLandscapePage'));
const PastScrollsPage = lazy(() => import('./pages/PastScrollsPage'));

function PageFallback() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 px-6">
      <div className="w-10 h-10 rounded-[50%_50%_50%_15%] rotate-45 bg-primary-container/80 flex items-center justify-center animate-pulse">
        <div className="w-2.5 h-2.5 rounded-full bg-surface-container-lowest -rotate-45" />
      </div>
      <p className="font-label-sm text-label-sm text-on-surface-variant">Opening softly…</p>
    </div>
  );
}

function PrivateRoute({ children }) {
  const { loading } = useAuth();
  if (loading) return <PageFallback />;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Layout>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              {/* Public SEO-Indexable Pages */}
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/prompts" element={<PromptsPage />} />
              <Route path="/explore" element={<ExplorePage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogPostPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy-policy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />

              {/* Private Sanctuary Workspace Routes (noindex) */}
              <Route
                path="/journal"
                element={
                  <PrivateRoute>
                    <DailySanctuaryPage />
                  </PrivateRoute>
                }
              />
              <Route
                path="/sanctuary"
                element={
                  <PrivateRoute>
                    <DailySanctuaryPage />
                  </PrivateRoute>
                }
              />
              <Route
                path="/write"
                element={
                  <PrivateRoute>
                    <MindfulEditorPage />
                  </PrivateRoute>
                }
              />
              <Route
                path="/write/:id"
                element={
                  <PrivateRoute>
                    <MindfulEditorPage />
                  </PrivateRoute>
                }
              />
              <Route
                path="/whispers"
                element={
                  <PrivateRoute>
                    <WhisperStreamPage />
                  </PrivateRoute>
                }
              />
              <Route
                path="/reflections"
                element={
                  <PrivateRoute>
                    <EmotionalLandscapePage />
                  </PrivateRoute>
                }
              />
              <Route
                path="/scrolls"
                element={
                  <PrivateRoute>
                    <PastScrollsPage />
                  </PrivateRoute>
                }
              />

              {/* 404 Page */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </Layout>
      </AuthProvider>
    </BrowserRouter>
  );
}
