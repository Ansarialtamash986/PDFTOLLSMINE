import React from 'react';
import { APP_CONFIG } from '../config';

const TermsAndConditionsPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-lg border border-gray-200">
       <div className="prose max-w-none prose-lg prose-h1:text-4xl prose-h1:font-extrabold prose-h1:text-gray-800 prose-h2:text-2xl prose-h2:font-bold prose-h2:text-gray-700">
        <h1>Terms and Conditions</h1>
        <p><strong>Effective Date:</strong> [Insert Date]</p>

        <p>
          Welcome to PDFTools! By accessing or using our website (the “Service”), you agree to comply with and be bound by these Terms and Conditions. Please read them carefully before using our tools.
        </p>

        <h2>1. Acceptance of Terms</h2>
        <p>
          By using this website, you confirm that you are at least 13 years old and agree to these Terms. If you disagree with any part of these terms, please do not use our services.
        </p>

        <h2>2. Use of Service</h2>
        <ul>
            <li>Our tools are provided for personal and professional use.</li>
            <li>You agree not to upload or process any illegal, copyrighted (without permission), harmful, or malicious content.</li>
            <li>You acknowledge that all file processing occurs client-side in your browser, and we have no access to your files.</li>
            <li>We may limit or suspend access to users who attempt to misuse or disrupt our platform.</li>
        </ul>

        <h2>3. File Processing & Responsibility</h2>
        <p>
          Uploaded files are processed automatically in your browser and are never sent to our servers. PDFTools does not claim ownership of your files. You are solely responsible for the content of the files you process and for backing up your data.
        </p>
        
        <h2>4. Disclaimer of Warranties</h2>
        <p>
          The Service is provided “as is” and “as available.” We make no guarantees about uninterrupted availability, error-free performance, or the suitability of our tools for your specific needs. While we strive for accuracy, processing errors may occur.
        </p>

        <h2>5. Limitation of Liability</h2>
        <p>
          In no event shall PDFTools be liable for any data loss, corruption, or any direct, indirect, or incidental damages arising from the use or inability to use our tools. You use the Service at your own risk.
        </p>
        
        <h2>6. Intellectual Property</h2>
        <p>
          All website content, branding, logos, and design elements are the property of PDFTools. You may not copy, reproduce, or modify them without our prior written permission.
        </p>
        
        <h2>7. Changes to Terms</h2>
        <p>
          We reserve the right to update these Terms from time to time. Any changes will be posted on this page with a revised effective date. Your continued use of the Service after such changes constitutes your acceptance of the new Terms.
        </p>

        <h2>8. Contact Information</h2>
        <p>
          For questions or support regarding these Terms, please contact us at: <a href={`mailto:${APP_CONFIG.CONTACT_EMAIL}`}>{APP_CONFIG.CONTACT_EMAIL}</a>
        </p>

        <p>By using this website, you agree to these Terms and Conditions.</p>
      </div>
    </div>
  );
};

export default TermsAndConditionsPage;