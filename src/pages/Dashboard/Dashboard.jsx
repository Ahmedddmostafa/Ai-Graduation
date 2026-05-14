import React from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const stats = {
    completed: 24,
    remaining: 18,
    cumulative: 3.0,
  };

  return (
    <div className="w-full">
      <h3 className="text-xl sm:text-2xl font-bold mb-6 text-gray-800">
        المواد المسجلة
      </h3>

      {/* Empty State */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
        <div className="flex flex-col items-center py-8 sm:py-12">
          <i className="fa-solid fa-book-open text-5xl sm:text-7xl text-blue-100 mb-6"></i>

          <p className="mb-4 font-semibold text-gray-600 text-base sm:text-lg">
            لا توجد مواد مسجلة حالياً
          </p>

          <button
            onClick={() => navigate("/register")}
            className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition shadow-md font-medium text-base"
          >
            تسجيل المواد
          </button>
        </div>

        <div className="mt-8 bg-gray-50 p-4 rounded-xl border border-gray-100 text-sm sm:text-base text-gray-500 font-medium">
          يمكنك تسجيل المواد بدءاً من 15 فبراير 2026.
        </div>
      </div>

      {/* Stats */}
      <div className="flex flex-col sm:flex-row mt-8 gap-4 sm:gap-6">
        <div className="flex-1 bg-green-50 p-5 rounded-2xl text-center border border-green-100 shadow-sm">
          <p className="font-bold text-green-700 text-xl sm:text-2xl mb-1">
            {stats.completed}
          </p>
          <i className="fa-solid fa-check text-green-600 mb-2 text-lg"></i>
          <p className="text-gray-700 text-sm sm:text-base font-medium">
            المواد المكتملة
          </p>
        </div>

        <div className="flex-1 bg-purple-50 p-5 rounded-2xl text-center border border-purple-100 shadow-sm">
          <p className="font-bold text-purple-700 text-xl sm:text-2xl mb-1">
            {stats.remaining}
          </p>
          <i className="fa-solid fa-clock text-purple-600 mb-2 text-lg"></i>
          <p className="text-gray-700 text-sm sm:text-base font-medium">
            المواد المتبقية
          </p>
        </div>

        <div className="flex-1 bg-blue-50 p-5 rounded-2xl text-center border border-blue-100 shadow-sm">
          <p className="font-bold text-blue-700 text-xl sm:text-2xl mb-1">
            {stats.cumulative.toFixed(2)}
          </p>
          <i className="fa-solid fa-pen text-blue-500 mb-2 text-lg"></i>
          <p className="text-gray-700 text-sm sm:text-base font-medium">
            معدلك التراكمي
          </p>
        </div>
      </div>

      {/* Support Message */}
      <div className="mt-8 bg-blue-50 text-blue-800 p-4 rounded-xl border border-blue-100 flex justify-center items-center gap-3 text-sm sm:text-base font-medium shadow-sm">
        <i className="fa-solid fa-comment text-blue-500"></i>
        <p>
          هل تحتاج مساعدة؟
          <span
            onClick={() => navigate("/chat")}
            className="cursor-pointer ms-2 text-blue-600 hover:text-blue-800 underline transition"
          >
            المواد المقترحه من المرشد الذكي
          </span>
        </p>
      </div>
    </div>
  );
}

export default Dashboard;