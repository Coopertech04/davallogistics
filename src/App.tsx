import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import RouteMetadata from '@/components/RouteMetadata';
import HomePage from '@/pages/HomePage';

const FleetPage = lazy(() => import('@/pages/FleetPage'));
const EnquiryPage = lazy(() => import('@/pages/EnquiryPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));

export default function App() {
  return (
    <BrowserRouter>
      <RouteMetadata />
      <Layout>
        <Suspense
          fallback={<div className="min-h-[60vh]" role="status" aria-label="Loading page" />}
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/fleet" element={<FleetPage />} />
            <Route path="/enquiry" element={<EnquiryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}
