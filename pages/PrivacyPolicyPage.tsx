import React from 'react';
import { APP_CONFIG } from '../config';

const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-lg border border-gray-200">
      <div className="prose max-w-none prose-lg prose-h1:text-4xl prose-h1:font-extrabold prose-h1:text-gray-800 prose-h2:text-2xl prose-h2:font-bold prose-h2:text-gray-700">
        <h1>Privacy Policy</h1>
        <p><strong>Effective Date:</strong> [Insert Date]</p>

        <p>
          At PDFTools, we respect your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, and safeguard the information you provide when using our website and services.
        </p>

        <h2>1. Information We Collect</h2>
        <p>
            Because our application runs entirely in your browser, we do not collect or store personal data from your files.
        </p>
        <ul>
            <li><strong>Uploaded Files:</strong> PDFs or images you choose to upload are processed directly on your computer by your web browser. They are never sent to or stored on our servers.</li>
            <li><strong>Usage Data:</strong> We may collect anonymous information such as browser type, device, and session duration for analytics purposes to improve our service. This data is not personally identifiable.</li>
            <li><strong>Contact Information:</strong> If you reach out to us via email, we will use your email address solely to respond to your inquiry.</li>
        </ul>

        <h2>2. File Security</h2>
        <p>
            The core principle of our service is security through client-side processing.
        </p>
        <ul>
            <li>All PDF and image processing (merging, splitting, converting, etc.) happens within your browser.</li>
            <li>Your files are never uploaded, stored, or shared. They remain on your device at all times.</li>
            <li>We do not have access to the content of your files.</li>
        </ul>

        <h2>3. Cookies & Analytics</h2>
        <p>
          We use limited cookies and analytics tools (like Google Analytics) to understand website usage and improve functionality. This information is aggregated and anonymous. You can disable cookies in your browser settings at any time.
        </p>

        <h2>4. Third-Party Services</h2>
        <p>
          Our site may contain links to third-party websites. We are not responsible for their content or privacy practices. The Google Drive and Dropbox integrations are subject to their respective privacy policies.
        </p>
        
        <h2>5. Your Rights</h2>
        <p>
          As we do not store your personal files or data, there is no personal information for you to request access to or deletion of. Your data always remains in your control.
        </p>

        <h2>6. Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us at: <a href={`mailto:${APP_CONFIG.CONTACT_EMAIL}`}>{APP_CONFIG.CONTACT_EMAIL}</a>
        </p>

        <p>By using our website, you agree to this Privacy Policy.</p>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;