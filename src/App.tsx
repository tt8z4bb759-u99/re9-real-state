import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Toaster } from 'sonner';
import Index from '@/pages/Index';
import Admin from '@/pages/Admin';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Toaster
          position="bottom-right"
          richColors
          toastOptions={{
            className:
              'font-sans rounded-xl border border-neutral-200 shadow-card-hover',
          }}
        />
      </BrowserRouter>
    </MotionConfig>
  );
}
