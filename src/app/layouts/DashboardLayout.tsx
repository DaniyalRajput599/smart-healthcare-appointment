import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { MobileNav } from './MobileNav';
import { MobileDrawer } from './MobileDrawer';

export const DashboardLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-background flex flex-row w-full overflow-x-hidden">
      {/* Desktop & Tablet Sidebar */}
      <Sidebar />

      {/* Mobile Drawer */}
      <MobileDrawer />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 pb-16 md:pb-0">
        <Topbar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-in fade-in-50 duration-200">
          <Outlet />
        </main>
      </div>

      {/* Bottom Mobile Navigation */}
      <MobileNav />
    </div>
  );
};
