import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout.jsx";
import Home from "./pages/Home.jsx";
import Partnerships from "./pages/Partnerships.jsx";
import Portfolio from "./pages/Portfolio.jsx";
import PortfolioArticle from "./pages/PortfolioArticle.jsx";
import Insights from "./pages/Insights.jsx";
import InsightArticle from "./pages/InsightArticle.jsx";
import Contact from "./pages/Contact.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.jsx";
import TermsOfService from "./pages/TermsOfService.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="partnerships" element={<Partnerships />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="portfolio/:slug" element={<PortfolioArticle />} />
          <Route path="insights" element={<Insights />} />
          <Route path="insights/:slug" element={<InsightArticle />} />
          <Route path="contact-us" element={<Contact />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="terms-of-service" element={<TermsOfService />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
