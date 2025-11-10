import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container mx-auto px-4 py-6 text-center text-gray-500">
        <div className="flex justify-center gap-x-6 mb-4">
          <Link to="/about" className="text-sm text-gray-600 hover:text-red-600 transition-colors">
            About Us
          </Link>
          <Link to="/privacy-policy" className="text-sm text-gray-600 hover:text-red-600 transition-colors">
            Privacy Policy
          </Link>
          <Link to="/terms" className="text-sm text-gray-600 hover:text-red-600 transition-colors">
            Terms & Conditions
          </Link>
        </div>
        <p>Made with ❤️ for people who love simplicity</p>
      </div>
    </footer>
  );
};

export default Footer;