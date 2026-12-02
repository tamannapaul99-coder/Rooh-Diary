import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import DailySanctuaryPage from './pages/DailySanctuaryPage';
import MindfulEditorPage from './pages/MindfulEditorPage';
import WhisperStreamPage from './pages/WhisperStreamPage';
import EmotionalLandscapePage from './pages/EmotionalLandscapePage';
import PastScrollsPage from './pages/PastScrollsPage';

function SanctuaryShell() {
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center gap-3 px-6">
        <div className="w-12 h-12 rounded-[50%_50%_50%_15%] rotate-45 bg-primary-container/80 flex items-center justify-center animate-pulse">
          <div className="w-3 h-3 rounded-full bg-surface-container-lowest -rotate-45" />
        </div>
        <p className="font-headline-sm text-headline-sm text-on-surface">Rooh</p>
        <p className="font-label-sm text-label-sm text-on-surface-variant">
          Opening your sanctuary…
        </p>
      </div>
    );
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<DailySanctuaryPage />} />
        <Route path="/write" element={<MindfulEditorPage />} />
        <Route path="/write/:id" element={<MindfulEditorPage />} />
        <Route path="/whispers" element={<WhisperStreamPage />} />
        <Route path="/reflections" element={<EmotionalLandscapePage />} />
        <Route path="/scrolls" element={<PastScrollsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SanctuaryShell />
      </AuthProvider>
    </BrowserRouter>
  );
}
