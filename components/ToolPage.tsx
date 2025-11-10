
import React from 'react';

interface ToolPageProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

const ToolPage: React.FC<ToolPageProps> = ({ title, description, children }) => {
  return (
    <div className="max-w-4xl mx-auto text-center">
      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">{title}</h1>
      <p className="text-lg text-gray-600 mb-10">{description}</p>
      <div className="bg-white p-6 md:p-10 rounded-2xl shadow-lg border border-gray-200">
        {children}
      </div>
    </div>
  );
};

export default ToolPage;
