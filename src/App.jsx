import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './contexts/AuthContext.jsx'
import { SiteContentProvider } from './contexts/SiteContentContext.jsx'
import { ThemeProvider } from './contexts/ThemeContext.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'

// Public pages
import PublicLayout from './layouts/PublicLayout.jsx'
import HomePage from './pages/public/HomePage.jsx'

// Admin pages
import AdminLogin from './pages/admin/AdminLogin.jsx'
import AdminResetPassword from './pages/admin/AdminResetPassword.jsx'
import AdminLayout from './layouts/AdminLayout.jsx'
import AdminDashboard from './pages/admin/AdminDashboard.jsx'
import AdminEnquiries from './pages/admin/AdminEnquiries.jsx'
import AdminServices from './pages/admin/AdminServices.jsx'
import AdminPortfolio from './pages/admin/AdminPortfolio.jsx'
import AdminCEO from './pages/admin/AdminCEO.jsx'
import AdminHomepage from './pages/admin/AdminHomepage.jsx'
import AdminTestimonials from './pages/admin/AdminTestimonials.jsx'
import AdminMedia from './pages/admin/AdminMedia.jsx'
import AdminSettings from './pages/admin/AdminSettings.jsx'

export default function App() {
  return (
    <ThemeProvider>
    <AuthProvider>
      <SiteContentProvider>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#16161E',
              color: '#FAFAF8',
              border: '1px solid rgba(201,168,76,0.3)',
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.9rem',
            },
            success: { iconTheme: { primary: '#C9A84C', secondary: '#16161E' } },
          }}
        />
        <Routes>
          {/* Public Website */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
          </Route>

          {/* Admin Auth */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/reset-password" element={<AdminResetPassword />} />

          {/* Admin Dashboard (protected) */}
          <Route path="/admin" element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }>
            <Route index element={<AdminDashboard />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="enquiries" element={<AdminEnquiries />} />
            <Route path="services" element={<AdminServices />} />
            <Route path="portfolio" element={<AdminPortfolio />} />
            <Route path="ceo" element={<AdminCEO />} />
            <Route path="homepage" element={<AdminHomepage />} />
            <Route path="testimonials" element={<AdminTestimonials />} />
            <Route path="media" element={<AdminMedia />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Routes>
      </BrowserRouter>
      </SiteContentProvider>
    </AuthProvider>
    </ThemeProvider>
  )
}
