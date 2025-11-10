import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, LayoutGrid } from 'lucide-react';

const mainTools = [
  { name: 'MERGE PDF', path: '/merge' },
  { name: 'SPLIT PDF', path: '/split' },
  { name: 'COMPRESS PDF', path: '/compress' },
];

const convertTools = [
    { name: 'PDF to Word', path: '/pdf-to-word' },
    { name: 'PDF to PowerPoint', path: '/pdf-to-powerpoint' },
    { name: 'PDF to Excel', path: '/pdf-to-excel' },
    { name: 'PDF to JPG', path: '/pdf-to-jpg' },
    { name: 'Word to PDF', path: '/word-to-pdf' },
    { name: 'PowerPoint to PDF', path: '/powerpoint-to-pdf' },
    { name: 'Excel to PDF', path: '/excel-to-pdf' },
    { name: 'JPG to PDF', path: '/jpg-to-pdf' },
    { name: 'HTML to PDF', path: '/html-to-pdf' },
];

const allTools = [
    { name: 'Edit PDF', path: '/edit-pdf' },
    { name: 'Rotate PDF', path: '/rotate-pdf' },
    { name: 'Add page numbers', path: '/add-page-numbers' },
    { name: 'Add watermark', path: '/add-watermark' },
    { name: 'Organize PDF', path: '/organize-pdf' },
    { name: 'Repair PDF', path: '/repair-pdf' },
    { name: 'Crop PDF', path: '/crop-pdf' },
    { name: 'Scan to PDF', path: '/scan-to-pdf' },
    { name: 'Extract Text', path: '/extract' },
    { name: 'OCR PDF', path: '/ocr-pdf' },
];


const Dropdown: React.FC<{ title: string; items: { name: string; path: string }[] }> = ({ title, items }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div 
            className="relative"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
        >
            <button className="flex items-center gap-1 text-sm font-bold text-gray-800 hover:text-red-600 transition-colors tracking-wider">
                {title}
                <ChevronDown size={16} />
            </button>
            {isOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-max bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                    {items.map(item => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => 
                                `block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 ${isActive ? 'text-red-600' : ''}`
                            }
                        >
                            {item.name}
                        </NavLink>
                    ))}
                </div>
            )}
        </div>
    );
};


const Navbar: React.FC = () => {
    // Mobile menu state is not used in the new design but kept for potential future use.
    // const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="bg-white sticky top-0 z-50 border-b border-gray-200">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    {/* Left side navigation */}
                    <nav className="flex items-center gap-x-8">
                         <Link to="/" className="text-xl font-bold text-gray-800 tracking-tighter">
                            PDF<span className="text-red-600">Tools</span>
                        </Link>
                        {mainTools.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                className={({ isActive }) =>
                                    `hidden lg:block text-sm font-bold tracking-wider transition-colors ${isActive ? 'text-red-600' : 'text-gray-800 hover:text-red-600'}`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}
                        <div className="hidden lg:block">
                            <Dropdown title="CONVERT PDF" items={convertTools} />
                        </div>
                         <div className="hidden lg:block">
                            <Dropdown title="ALL PDF TOOLS" items={allTools} />
                        </div>
                    </nav>

                    {/* Right side actions */}
                    <div className="flex items-center gap-x-4">
                        <button className="hidden sm:block text-sm font-bold text-gray-800 hover:text-red-600 transition-colors">
                            Login
                        </button>
                        <button className="bg-red-600 text-white text-sm font-bold px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
                            Sign up
                        </button>
                        <button className="p-2 rounded-md hover:bg-gray-100 transition-colors">
                            <LayoutGrid size={20} className="text-gray-700" />
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
