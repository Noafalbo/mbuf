import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const AdminLayout: React.FC = () => {
  const linkClasses = "flex items-center px-4 py-3 text-gray-300 hover:bg-slate-700/50 hover:text-white rounded-lg transition-colors";
  const activeLinkClasses = "bg-slate-700 text-white";

  return (
    <div className="md:flex h-full w-full">
        <aside className="w-full md:w-64 bg-slate-800/50 p-4 rounded-lg md:rounded-r-none md:rounded-l-lg border border-slate-700/50 md:border-r-0">
            <div className="mb-8 text-center">
                 <a href="/#/" className="flex items-center gap-2 justify-center">
                    <span className="text-2xl font-bold tracking-wider">LEVENT</span>
                     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-blue-500">
                        <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                </a>
                <p className="text-sm text-gray-400 mt-1">لوحة التحكم</p>
            </div>
            <nav className="space-y-2">
                <NavLink to="/admin" end className={({ isActive }) => `${linkClasses} ${isActive ? activeLinkClasses : ''}`}>
                    لوحة القيادة
                </NavLink>
                <NavLink to="/admin/add-book" className={({ isActive }) => `${linkClasses} ${isActive ? activeLinkClasses : ''}`}>
                    إضافة كتاب
                </NavLink>
            </nav>
        </aside>
        <main className="flex-1 p-6 sm:p-8 bg-slate-800/20 md:rounded-r-lg border border-slate-700/50 border-t-0 md:border-t-1 md:border-l-0">
            <Outlet />
        </main>
    </div>
  );
};

export default AdminLayout;
