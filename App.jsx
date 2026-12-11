import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import HomePage from './pages/HomePage';
import CommunitiesPage from './pages/CommunitiesPage';
import GrowthPartnerPage from './pages/GrowthPartnerPage';
import EarningsCalculatorPage from './pages/EarningsCalculatorPage';
import RegisterBusinessPage from './pages/RegisterBusinessPage';
import HowItWorksPage from './pages/HowItWorksPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import AdminLayout from './pages/admin/AdminLayout';
import AdminOverview from './pages/admin/AdminOverview';
import AdminCommunities from './pages/admin/AdminCommunities';
import AdminBusinesses from './pages/admin/AdminBusinesses';
import AdminPartners from './pages/admin/AdminPartners';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminOverview />} />
          <Route path="communities" element={<AdminCommunities />} />
          <Route path="businesses" element={<AdminBusinesses />} />
          <Route path="partners" element={<AdminPartners />} />
        </Route>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/communities" element={<CommunitiesPage />} />
          <Route path="/growth-partners" element={<GrowthPartnerPage />} />
          <Route path="/earnings-calculator" element={<EarningsCalculatorPage />} />
          <Route path="/register-business" element={<RegisterBusinessPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
