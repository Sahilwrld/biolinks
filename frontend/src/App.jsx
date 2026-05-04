import { Routes, Route } from 'react-router-dom'
import MarketingPage   from './pages/MarketingPage'
import OnboardingFlow  from './pages/onboarding/OnboardingFlow'
import LoginPage       from './pages/auth/LoginPage'
import SignupPage      from './pages/auth/SignupPage'
import OTPVerify       from './pages/auth/OTPVerify'
import ForgotPassword  from './pages/auth/ForgotPassword'
import DashboardPage   from './pages/DashboardPage'
import AdminPage       from './pages/AdminPage'
import BookingPage     from './pages/BookingPage'
import BioPage         from './pages/BioPage'

export default function App() {
  return (
    <Routes>
      {/* Marketing */}
      <Route path="/"        element={<MarketingPage />} />

      {/* Onboarding multi-step (step managed internally) */}
      <Route path="/start"   element={<OnboardingFlow />} />
      <Route path="/start/*" element={<OnboardingFlow />} />

      {/* Auth */}
      <Route path="/auth/login"    element={<LoginPage />} />
      <Route path="/auth/signup"   element={<SignupPage />} />
      <Route path="/auth/verify"   element={<OTPVerify />} />
      <Route path="/auth/forgot"   element={<ForgotPassword />} />

      {/* Dashboard */}
      <Route path="/dashboard"     element={<DashboardPage />} />
      <Route path="/dashboard/*"   element={<DashboardPage />} />

      {/* Admin — restricted */}
      <Route path="/admin"         element={<AdminPage />} />
      <Route path="/admin/*"       element={<AdminPage />} />

      {/* Public bio page */}
      <Route path="/u/:handle"    element={<BioPage />} />

      {/* Public booking page */}
      <Route path="/book/:handle" element={<BookingPage />} />

      {/* Fallback */}
      <Route path="*" element={<MarketingPage />} />
    </Routes>
  )
}
