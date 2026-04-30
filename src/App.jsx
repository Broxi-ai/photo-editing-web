import { Navigate, Route, Routes } from 'react-router-dom'
import AboutPage from './pages/about.jsx'
import ContactPage from './pages/contact.jsx'
import HomePage from './pages/home.jsx'
import PortfolioPage from './pages/portfolio.jsx'
import QuotationPage from './pages/quotation.jsx'
import ServicePortfolioDetailPage from './pages/service-portfolio-detail.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/portfolio" element={<PortfolioPage />} />
      <Route path="/portfolio/:serviceId" element={<ServicePortfolioDetailPage />} />
      <Route path="/quotation" element={<QuotationPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
