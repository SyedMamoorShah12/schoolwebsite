import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white pt-14 pb-6">
      <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <GraduationCap className="text-secondary" size={28} />
            <h3 className="text-xl font-bold text-secondary">ELITE SCHOOL</h3>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            Empowering students with knowledge, skills, and values to excel in a dynamic world. Join us for a brighter future.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold mb-5 text-white text-sm uppercase tracking-widest">Quick Links</h4>
          <ul className="space-y-2.5 text-sm text-gray-400">
            {[
              { label: 'About Us', path: '/about' },
              { label: 'Academics', path: '/academics' },
              { label: 'Faculty', path: '/faculty' },
              { label: 'News & Events', path: '/news' },
              { label: 'Gallery', path: '/gallery' },
              { label: 'Admissions', path: '/admissions' },
              { label: 'Contact', path: '/contact' },
            ].map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="hover:text-secondary transition-colors duration-200 flex items-center gap-1.5">
                  <span className="text-secondary text-xs">›</span> {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-bold mb-5 text-white text-sm uppercase tracking-widest">Contact Us</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="text-secondary shrink-0 mt-0.5" />
              <span>123 Education St, Knowledge City, State 45678</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-secondary shrink-0" />
              <span>+1 234 567 890</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-secondary shrink-0" />
              <span>info@eliteschool.edu</span>
            </li>
          </ul>
        </div>

        {/* Social & Admin */}
        <div>
          <h4 className="font-bold mb-5 text-white text-sm uppercase tracking-widest">Follow Us</h4>
          <div className="flex gap-3 mb-8">
            {[
              { icon: Facebook, label: 'Facebook' },
              { icon: Twitter, label: 'Twitter' },
              { icon: Instagram, label: 'Instagram' },
              { icon: Linkedin, label: 'LinkedIn' },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-secondary hover:text-primary transition-all duration-200"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
          <h4 className="font-bold mb-3 text-white text-sm uppercase tracking-widest">Admin</h4>
          <Link
            to="/admin/login"
            className="text-sm text-secondary hover:text-white transition-colors underline underline-offset-4"
          >
            Admin Login Portal
          </Link>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="container mx-auto px-4 mt-10 pt-6 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-2 text-sm text-gray-500">
        <p>© {year} Elite School. All rights reserved.</p>
        <p>Built with ❤️ for Education</p>
      </div>
    </footer>
  );
};

export default Footer;
