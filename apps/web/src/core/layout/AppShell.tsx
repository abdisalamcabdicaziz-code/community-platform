import React from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { getEnabledModules } from '../modules';

export const AppShell: React.FC = () => {
  const enabledModules = getEnabledModules();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive
        ? 'bg-indigo-600 text-white'
        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-10 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-indigo-600 tracking-tight">
            PlatformShell
          </Link>

          <nav className="flex items-center space-x-2">
            <NavLink to="/communities" className={navLinkClass}>
              Communities
            </NavLink>

            {enabledModules.map((mod) => (
              <NavLink key={mod.id} to={mod.path} className={navLinkClass}>
                {mod.name}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      <footer className="bg-white border-t border-slate-200 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} PlatformShell. All rights reserved.
      </footer>
    </div>
  );
};
