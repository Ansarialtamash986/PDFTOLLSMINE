import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import MergePage from './pages/MergePage';
import SplitPage from './pages/SplitPage';
import CompressPage from './pages/CompressPage';
import ConvertPage from './pages/ConvertPage';
import ExtractTextPage from './pages/ExtractTextPage';
import JpgToPdfPage from './pages/JpgToPdfPage';
import PdfToJpgPage from './pages/PdfToJpgPage';
import PdfToWordPage from './pages/PdfToWordPage';
import WordToPdfPage from './pages/WordToPdfPage';
import RotatePdfPage from './pages/RotatePdfPage';
import AddPageNumbersPage from './pages/AddPageNumbersPage';
import AddWatermarkPage from './pages/AddWatermarkPage';
import CropPdfPage from './pages/CropPdfPage';
import EditPdfPage from './pages/EditPdfPage';
import PowerpointToPdfPage from './pages/PowerpointToPdfPage';
import PdfToPowerpointPage from './pages/PdfToPowerpointPage';
import ExcelToPdfPage from './pages/ExcelToPdfPage';
import PdfToExcelPage from './pages/PdfToExcelPage';
import HtmlToPdfPage from './pages/HtmlToPdfPage';
import RepairPdfPage from './pages/RepairPdfPage';
import OcrPdfPage from './pages/OcrPdfPage';
import OrganizePdfPage from './pages/OrganizePdfPage';
import ScanToPdfPage from './pages/ScanToPdfPage';
import AboutPage from './pages/AboutPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsAndConditionsPage from './pages/TermsAndConditionsPage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
        <Navbar />
        <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/merge" element={<MergePage />} />
            <Route path="/split" element={<SplitPage />} />
            <Route path="/compress" element={<CompressPage />} />
            <Route path="/convert" element={<ConvertPage />} />
            <Route path="/extract" element={<ExtractTextPage />} />
            <Route path="/jpg-to-pdf" element={<JpgToPdfPage />} />
            <Route path="/pdf-to-jpg" element={<PdfToJpgPage />} />
            <Route path="/pdf-to-word" element={<PdfToWordPage />} />
            <Route path="/word-to-pdf" element={<WordToPdfPage />} />
            <Route path="/rotate-pdf" element={<RotatePdfPage />} />
            <Route path="/add-page-numbers" element={<AddPageNumbersPage />} />
            <Route path="/add-watermark" element={<AddWatermarkPage />} />
            <Route path="/crop-pdf" element={<CropPdfPage />} />
            <Route path="/edit-pdf" element={<EditPdfPage />} />
            <Route path="/powerpoint-to-pdf" element={<PowerpointToPdfPage />} />
            <Route path="/pdf-to-powerpoint" element={<PdfToPowerpointPage />} />
            <Route path="/excel-to-pdf" element={<ExcelToPdfPage />} />
            <Route path="/pdf-to-excel" element={<PdfToExcelPage />} />
            <Route path="/html-to-pdf" element={<HtmlToPdfPage />} />
            <Route path="/repair-pdf" element={<RepairPdfPage />} />
            <Route path="/ocr-pdf" element={<OcrPdfPage />} />
            <Route path="/organize-pdf" element={<OrganizePdfPage />} />
            <Route path="/scan-to-pdf" element={<ScanToPdfPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsAndConditionsPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;