import React from 'react';
import { Link } from 'react-router-dom';
import { 
    Merge, Slice, Shrink, FileImage, FileText, FileEdit, Image, 
    RotateCw, Hash, Droplets, Crop, PenSquare, Presentation, 
    FileSpreadsheet, FileCode, Wrench, ScanText, Layers, Camera
} from 'lucide-react';
import type { Tool } from '../types';

const tools: Tool[] = [
  { name: 'Merge PDF', description: 'Combine multiple PDFs into one.', path: '/merge', icon: Merge },
  { name: 'Split PDF', description: 'Extract pages from a PDF.', path: '/split', icon: Slice },
  { name: 'Compress PDF', description: 'Reduce the file size of your PDF.', path: '/compress', icon: Shrink },
  { name: 'Rotate PDF', description: 'Rotate pages in your PDF document.', path: '/rotate-pdf', icon: RotateCw },
  { name: 'Crop PDF', description: 'Trim the margins of your PDF pages.', path: '/crop-pdf', icon: Crop },
  { name: 'Organize PDF', description: 'Reorder, rotate, or delete pages.', path: '/organize-pdf', icon: Layers },
  { name: 'Scan to PDF', description: 'Use your camera to scan documents.', path: '/scan-to-pdf', icon: Camera },
  { name: 'Add Watermark', description: 'Stamp text over your PDF pages.', path: '/add-watermark', icon: Droplets },
  { name: 'Add Page Numbers', description: 'Insert page numbers into your PDF.', path: '/add-page-numbers', icon: Hash },
  { name: 'Repair PDF', description: 'Attempt to fix a damaged PDF file.', path: '/repair-pdf', icon: Wrench },
  { name: 'OCR PDF', description: 'Make scanned PDFs searchable.', path: '/ocr-pdf', icon: ScanText },
  { name: 'PDF Editor', description: 'Add text, shapes and annotations.', path: '/edit-pdf', icon: PenSquare },
  { name: 'PDF to JPG', description: 'Convert PDF pages to JPG images.', path: '/pdf-to-jpg', icon: Image },
  { name: 'JPG to PDF', description: 'Combine JPGs into a single PDF.', path: '/jpg-to-pdf', icon: FileImage },
  { name: 'WORD to PDF', description: 'Convert Word documents to PDF.', path: '/word-to-pdf', icon: FileEdit },
  { name: 'PDF to WORD', description: 'Convert PDFs to editable Word files.', path: '/pdf-to-word', icon: FileEdit },
  // FIX: Replaced FilePresentation with Presentation as it's the correct export from lucide-react.
  { name: 'POWERPOINT to PDF', description: 'Convert PowerPoint slides to PDF.', path: '/powerpoint-to-pdf', icon: Presentation },
  // FIX: Replaced FilePresentation with Presentation as it's the correct export from lucide-react.
  { name: 'PDF to POWERPOINT', description: 'Convert PDFs to PowerPoint slides.', path: '/pdf-to-powerpoint', icon: Presentation },
  { name: 'EXCEL to PDF', description: 'Convert Excel spreadsheets to PDF.', path: '/excel-to-pdf', icon: FileSpreadsheet },
  { name: 'PDF to EXCEL', description: 'Convert PDFs to Excel spreadsheets.', path: '/pdf-to-excel', icon: FileSpreadsheet },
  { name: 'HTML to PDF', description: 'Convert webpages to PDF files.', path: '/html-to-pdf', icon: FileCode },
  { name: 'Extract Text', description: 'Pull text from a PDF file.', path: '/extract', icon: FileText },
];

const HomePage: React.FC = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl md:text-6xl font-extrabold text-gray-800 mb-4">
        Everything you need to manage PDFs, all in one place.
      </h1>
      <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
        Your one-stop solution for handling PDF files. Completely free and easy to use! Merge, split, compress, convert, rotate, unlock, and watermark your files in just a few clicks
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {tools.map((tool) => (
          <Link
            to={tool.path}
            key={tool.path}
            className="group block p-6 bg-white rounded-2xl shadow-lg border border-gray-200 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
          >
            <tool.icon className="w-12 h-12 mx-auto text-red-600 mb-4 transition-transform duration-300 group-hover:scale-110" />
            <h2 className="text-xl font-bold text-gray-800 mb-2">{tool.name}</h2>
            <p className="text-gray-600 text-sm">{tool.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomePage;