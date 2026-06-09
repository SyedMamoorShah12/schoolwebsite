import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, GraduationCap, LayoutDashboard, LogOut } from 'lucide-react';

const Navbar = () => {
  const { userInfo, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Principal', path: '/principal' },
    { label: 'Academics', path: '/academics' },
    { label: 'Fees', path: '/fees' },
    { label: 'Faculty', path: '/faculty' },
    { label: 'Notices', path: '/notices' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Admissions', path: '/admissions' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="bg-primary text-white sticky top-0 z-50 shadow-lg">
      <div className="w-full px-4 md:px-8 lg:px-12 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold flex items-center gap-2 shrink-0">
          <GraduationCap className="text-secondary" size={28} />
          <span className="text-secondary">ELITE</span> SCHOOL
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex gap-4 xl:gap-6 items-center flex-1 justify-end ml-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-sm font-medium hover:text-secondary transition-colors duration-200 whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}

          {userInfo ? (
            <div className="flex items-center gap-3 ml-2">
              <Link
                to="/admin/dashboard"
                className="flex items-center gap-1.5 bg-secondary text-primary px-4 py-1.5 rounded-lg font-bold text-sm hover:bg-opacity-90 transition whitespace-nowrap"
              >
                <LayoutDashboard size={15} /> Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-sm text-gray-300 hover:text-secondary transition whitespace-nowrap"
              >
                <LogOut size={15} /> Logout
              </button>
            </div>
          ) : (
            <Link
              to="/admin/login"
              className="ml-2 border border-secondary text-secondary px-4 py-1.5 rounded-lg text-sm font-bold hover:bg-secondary hover:text-primary transition-all whitespace-nowrap"
            >
              Admin Login
            </Link>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden text-white p-1"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-primary border-t border-blue-800 px-4 pb-6 pt-2">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="py-2.5 px-3 rounded-lg text-sm font-medium hover:bg-blue-800 hover:text-secondary transition-colors"
              >
                {link.label}
              </Link>
            ))}

            <div className="mt-3 pt-3 border-t border-blue-800">
              {userInfo ? (
                <>
                  <Link
                    to="/admin/dashboard"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-2 py-2.5 px-3 rounded-lg text-sm font-bold bg-secondary text-primary mb-2"
                  >
                    <LayoutDashboard size={16} /> Admin Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 py-2.5 px-3 rounded-lg text-sm text-gray-300 hover:text-secondary w-full"
                  >
                    <LogOut size={16} /> Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/admin/login"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 py-2.5 px-3 rounded-lg text-sm font-bold border border-secondary text-secondary hover:bg-secondary hover:text-primary transition"
                >
                  Admin Login
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
