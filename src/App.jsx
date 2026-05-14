import './App.css';
import { Routes, Route, useLocation } from "react-router-dom";
import Login from './pages/Login/Login';
import Dashboard from './pages/Dashboard/Dashboard';
import RegisterCourses from './pages/RegisterCourses/RegisterCourses';
import ChatBot from './pages/ChatBot/ChatBot';
import { useState } from 'react';
import { FileUploadSection } from './pages/FileUploadSection/FileUploadSection';
import Header from './components/Header/Header';
import NavigationDrawer from './components/NavigationDrawer/NavigationDrawer';
import StudentDBPage from './pages/StudentDashboard/StudentDBPage';
import Admindb from './pages/AdminDashboard/Admindb';
import AdminExceptionsDash from './pages/AdminExceptions/AdminExceptionsDash';
import Request from './pages/Request/Request';
import StudentLayout from './layouts/StudentLayout';

function App() {

  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const location = useLocation();

  const handleFileUpload = (files) => {
    setUploadedFiles(prev => [...prev, ...files]);
  };

  const handleRemoveFile = (index) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };


  const showHeaderPaths = ["/student-db", "/file", "/admin-db" ,"/exceptions"];

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">

      {/* Header */}
      {showHeaderPaths.includes(location.pathname) && (
        <Header onMenuToggle={() => setIsDrawerOpen(true)} />
      )}

      {/* 🔵 Sidebar */}
      <NavigationDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />

      {/* 🔵 Pages */}
      <Routes>
        <Route path="/" element={<Login />} />
        
        {/* Student Routes with Shared Layout */}
        <Route element={<StudentLayout />}>
          <Route path="/profile" element={<Dashboard />} />
          <Route path="/register" element={<RegisterCourses />} />
          <Route path="/chat" element={<ChatBot />} />
          <Route path="/request" element={<Request/>} />
        </Route>

        <Route path="/student-db" element={<StudentDBPage />} />
        <Route path="/admin-db" element={<Admindb />} />
        <Route path="/exceptions" element={<AdminExceptionsDash />} />
        <Route
          path="/file"
          element={
            <FileUploadSection
              uploadedFiles={uploadedFiles}
              onFileUpload={handleFileUpload}
              onRemoveFile={handleRemoveFile}
            />
          }
        />
      </Routes>

    </div>
  );
}

export default App;