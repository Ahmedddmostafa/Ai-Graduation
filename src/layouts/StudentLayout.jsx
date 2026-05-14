import React, { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  GraduationCap,
  Book,
  PenLine,
  Bot,
  BookOpen,
  LogOut,
  X,
  Menu
} from "lucide-react";
import Header from "../components/Header/Header";

function DrawerItem({ icon, label, active = false, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center px-4 py-3 rounded-xl text-base transition-all duration-200 ${
        active
          ? "bg-blue-500 text-white font-semibold shadow-md"
          : "text-gray-700 hover:bg-gray-50 font-medium"
      }`}
    >
      <span className={`shrink-0 ms-3 ${active ? "text-white" : "text-gray-500"}`}>{icon}</span>
      <span className="flex-1 text-right">{label}</span>
    </button>
  );
}

export default function StudentLayout() {
  const [openSidebar, setOpenSidebar] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const student = {
    name: "أحمد مصطفى كمال حسن",
    code: "26128228",
    gpa: 3.0,
  };

  const closeSidebar = () => setOpenSidebar(false);

  return (
    <div dir="rtl" className="min-h-screen bg-gray-50 flex">
      {/* 🔥 Sidebar */}
      <div className={`
        fixed top-0 right-0 h-screen z-50
        w-72 bg-white shadow-2xl flex flex-col justify-between
        transform transition-transform duration-300 ease-in-out
        ${openSidebar ? "translate-x-0" : "translate-x-full"}
      `}>
        <div className="flex flex-col h-full overflow-y-auto">
          {/* Header (Close Button) */}
          <div className="flex items-center justify-between px-5 pt-4 pb-2">
            <button
              onClick={closeSidebar}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          {/* Title */}
          <div className="flex flex-col items-center px-5 pb-4 mt-8">
            <GraduationCap className="w-10 h-10 text-blue-500 mb-2" />
            <h2 className="text-xl font-bold text-gray-800">
              بوابة خدمات الطالب
            </h2>
          </div>

          {/* Student Card */}
          <div className="mx-5 mb-6 bg-blue-500 rounded-xl px-4 py-4 text-white text-center shadow-lg">
            <p className="font-bold text-base">{student.name}</p>
            <p className="text-sm mt-1 opacity-90">الكود: {student.code}</p>
            <p className="text-sm opacity-90">المعدل: {student.gpa.toFixed(2)}</p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 space-y-2">
            <DrawerItem
              icon={<Book className="w-6 h-6" />}
              label="معلومات الطالب"
              active={location.pathname === "/profile"}
              onClick={() => {
                navigate("/profile");
                closeSidebar();
              }}
            />
            <DrawerItem
              icon={<PenLine className="w-6 h-6" />}
              label="تسجيل المواد"
              active={location.pathname === "/register"}
              onClick={() => {
                navigate("/register");
                closeSidebar();
              }}
            />
            <DrawerItem
              icon={<Bot className="w-6 h-6" />}
              label="المواد المقترحه"
              active={location.pathname === "/chat"}
              onClick={() => {
                navigate("/chat");
                closeSidebar();
              }}
            />
            <DrawerItem
              icon={<BookOpen className="w-6 h-6" />}
              label="طلبات دواعي تخرج"
              active={location.pathname === "/request"}
              onClick={() => {
                navigate("/request");
                closeSidebar();
              }}
            />
          </nav>

          {/* Logout */}
          <div className="px-4 pb-6 pt-2 mt-auto">
            <button
              onClick={() => navigate("/")}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-base font-medium text-red-500 hover:bg-red-50 transition"
            >
              <LogOut className="w-6 h-6" />
              <span>تسجيل الخروج</span>
            </button>
          </div>
        </div>
      </div>

      {/* 🔥 Overlay */}
      <div
        className={`fixed inset-0 bg-black/40 z-40 backdrop-blur-sm transition-opacity duration-300 ${
          openSidebar ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeSidebar}
      ></div>

      {/* 🔥 Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-y-auto w-full">
        <Header onMenuToggle={() => setOpenSidebar(true)} />
        
        {/* Page Content */}
        <div className="p-4 sm:p-6 md:p-8 flex-1">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
