import React from 'react';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
       <footer className="bg-blue-950 text-white py-6">
  <div className="container mx-auto px-4 md:px-6">

    <div className="grid grid-cols-3 items-center text-center">

      {/* Column 1 */}
      <div className="flex items-center justify-start">
        <h3 className="text-lg font-semibold border-b border-blue-400 pb-1 inline-block">
          Quick Links
        </h3>
      </div>

      {/* Column 2 */}
      <div className="flex items-center justify-center">
        <div className="flex space-x-4">
          <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition">
            <Facebook className="w-5 h-5" />
          </a>
          <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition">
            <Twitter className="w-5 h-5" />
          </a>
          <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition">
            <Instagram className="w-5 h-5" />
          </a>
        </div>
      </div>

      {/* Column 3 */}
      <div className="flex items-center justify-end">
        <Link to="/contact" className="hover:text-white transition">
          <h3 className="text-lg font-semibold border-b border-blue-400 pb-1 inline-block">
            Contact Info
          </h3>
        </Link>
      </div>

    </div>
  </div>
</footer>

    );
};

export default Footer;
