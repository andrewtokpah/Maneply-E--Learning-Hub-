import React from 'react';
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center mb-4">
              <span className="font-bold text-2xl tracking-tight">Maneply<span className="text-accent-gold">.</span></span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Empowering Liberia's youth through affordable, accessible, and quality digital education.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-accent-gold"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-accent-gold"><Twitter size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-accent-gold"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-gray-200">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white">All Courses</a></li>
              <li><a href="#" className="hover:text-white">Verify Certificate</a></li>
              <li><a href="#" className="hover:text-white">Become an Instructor</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-gray-200">Contact Us</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 shrink-0" />
                <span>Monrovia, Liberia</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <span>077 035 5423</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <span>support@maneply.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-gray-200">Stay Updated</h3>
            <p className="text-gray-400 text-sm mb-2">Get the latest course updates.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-gray-800 text-white px-4 py-2 rounded-l-lg w-full text-sm focus:outline-none"
              />
              <button className="bg-brand-600 px-4 py-2 rounded-r-lg hover:bg-brand-500">Go</button>
            </div>
          </div>

        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Maneply E-Learning Hub. All rights reserved. Built with ❤️ in Liberia.
        </div>
      </div>
    </footer>
  );
};