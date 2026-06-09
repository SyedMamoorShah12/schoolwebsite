import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Public Pages
import Home from './pages/Home';
import About from './pages/About';
import Academics from './pages/Academics';
import Faculty from './pages/Faculty';
import Admissions from './pages/Admissions';
import GalleryPage from './pages/GalleryPage';
import Contact from './pages/Contact';
import NoticeBoardPage from './pages/NoticeBoardPage';
import PrincipalMessagePage from './pages/PrincipalMessagePage';
import FeeStructurePage from './pages/FeeStructurePage';

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageStudents from './pages/admin/ManageStudents';
import ManageTeachers from './pages/admin/ManageTeachers';
import ManageGallery from './pages/admin/ManageGallery';
import ViewAdmissions from './pages/admin/ViewAdmissions';
import ViewContacts from './pages/admin/ViewContacts';
import ManageNotices from './pages/admin/ManageNotices';
import ManagePrincipal from './pages/admin/ManagePrincipal';
import ManageFees from './pages/admin/ManageFees';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/academics" element={<Academics />} />
              <Route path="/faculty" element={<Faculty />} />
              <Route path="/admissions" element={<Admissions />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/notices" element={<NoticeBoardPage />} />
              <Route path="/principal" element={<PrincipalMessagePage />} />
              <Route path="/fees" element={<FeeStructurePage />} />

              {/* Admin Routes */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/students" element={<ManageStudents />} />
              <Route path="/admin/teachers" element={<ManageTeachers />} />
              <Route path="/admin/gallery" element={<ManageGallery />} />
              <Route path="/admin/admissions" element={<ViewAdmissions />} />
              <Route path="/admin/messages" element={<ViewContacts />} />
              <Route path="/admin/notices" element={<ManageNotices />} />
              <Route path="/admin/principal" element={<ManagePrincipal />} />
              <Route path="/admin/fees" element={<ManageFees />} />
            </Routes>
          </main>
          <Footer />
          <Toaster position="top-right" />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
