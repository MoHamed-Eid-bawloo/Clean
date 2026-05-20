import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { ScrollToTop } from "@/components/ScrollToTop";
import NotFound from "@/pages/NotFound";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Areas from "@/pages/Areas";
import Contact from "@/pages/Contact";
import FAQ from "@/pages/FAQ";
import Gallery from "@/pages/Gallery";
import Offers from "@/pages/Offers";
import Privacy from "@/pages/Privacy";
import HourlyCleaning from "@/pages/HourlyCleaning";
import ServicesIndex from "@/pages/ServicesIndex";
import ServiceDetail from "@/pages/ServiceDetail";
import CleaningCompanySharjah from "@/pages/CleaningCompanySharjah";
import CleaningCompanyDubai from "@/pages/CleaningCompanyDubai";
import CleaningCompanyAjman from "@/pages/CleaningCompanyAjman";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="areas" element={<Areas />} />
          <Route path="contact" element={<Contact />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="offers" element={<Offers />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="hourly-cleaning" element={<HourlyCleaning />} />
          <Route path="services" element={<ServicesIndex />} />
          <Route path="services/:slug" element={<ServiceDetail />} />
          <Route path="cleaning-company-sharjah" element={<CleaningCompanySharjah />} />
          <Route path="cleaning-company-dubai" element={<CleaningCompanyDubai />} />
          <Route path="cleaning-company-ajman" element={<CleaningCompanyAjman />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
