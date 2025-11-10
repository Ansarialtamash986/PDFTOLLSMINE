import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-lg border border-gray-200">
      <div className="prose max-w-none prose-lg prose-h1:text-4xl prose-h1:font-extrabold prose-h1:text-gray-800 prose-h2:text-2xl prose-h2:font-bold prose-h2:text-gray-700">
        <h1>About PDFTools</h1>
        <p>
          Welcome to PDFTools, your all-in-one online solution for working with PDF files. We make handling documents simple, secure, and fast — whether you need to merge, split, compress, convert, or extract text from PDFs.
        </p>
        <p>
          At PDFTools, we believe in accessibility and productivity. Our goal is to provide free and easy-to-use tools that help individuals, students, and professionals manage their digital documents effortlessly — without installing heavy software or worrying about compatibility.
        </p>
        
        <h2>Our Mission</h2>
        <p>
          To make PDF editing accessible to everyone, anywhere, at any time.
        </p>

        <h2>Why Choose Us</h2>
        <ul className="list-disc pl-6 space-y-2">
            <li><strong>Fast & Reliable PDF Tools:</strong> Our tools are optimized for speed and accuracy.</li>
            <li><strong>Privacy-Focused:</strong> All processing is done in your browser. Your files are never uploaded to our servers, ensuring your data remains private and secure.</li>
            <li><strong>100% Online:</strong> No installation required. Access our full suite of tools from any device with a modern web browser.</li>
            <li><strong>Free and easy to use:</strong> Our intuitive interface makes PDF management a breeze for everyone.</li>
        </ul>

        <p>
          We’re continuously improving our tools to add more features and optimize speed. Thank you for trusting PDFTools — your reliable companion for all PDF-related work.
        </p>
      </div>
    </div>
  );
};

export default AboutPage;