import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Monitor } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4 md:px-6 py-4 flex justify-between items-center">
          
                <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-primary">
                    <Monitor className="w-8 h-8" />
                    <span>SCREENSTARS</span>
                </Link>

                <div className="hidden md:flex items-center space-x-8 font-medium text-gray-600">
                    <Link to="/" className="hover:text-primary transition">Home</Link>
                    <Link to="/about" className="hover:text-primary transition">About</Link>
                    <Link to="/services" className="hover:text-primary transition">Services</Link>
                    <Link to="/contact" className="hover:text-primary transition">Contact</Link>
                </div>

                <div className="hidden md:flex items-center space-x-4">
                    <Link to="/login" className="text-gray-600 hover:text-primary font-medium">Login</Link>
                    <Link to="/login" className="bg-blue-950 text-white px-5 py-2 rounded-full hover:bg-primary transition shadow-md">
                        SIGN UP
                    </Link>
                </div>

                <div className="md:hidden">
                    <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 focus:outline-none">
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {isOpen && (
                <div className="md:hidden bg-white border-t p-4 flex flex-col space-y-4 shadow-lg">
                    <Link to="/" className="text-gray-600 hover:text-primary" onClick={() => setIsOpen(false)}>Home</Link>
                    <Link to="/about" className="text-gray-600 hover:text-primary" onClick={() => setIsOpen(false)}>About</Link>
                    <Link to="/services" className="text-gray-600 hover:text-primary" onClick={() => setIsOpen(false)}>Services</Link>
                    <Link to="/contact" className="text-gray-600 hover:text-primary" onClick={() => setIsOpen(false)}>Contact</Link>
                    <div className="border-t pt-4 flex flex-col space-y-3">
                        <Link to="/login" className="text-gray-600 hover:text-primary" onClick={() => setIsOpen(false)}>Login</Link>
                        <Link to="/login" className="bg-secondary text-white px-5 py-2 rounded-full text-center hover:bg-primary transition" onClick={() => setIsOpen(false)}>
                            SIGN UP
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
