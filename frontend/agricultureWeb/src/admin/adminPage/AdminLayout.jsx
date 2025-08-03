import React from "react";
import { AdminHeader, Sidebar } from "../adminComponent";
import { Outlet } from "react-router-dom";

const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-[#F5F5F5] transition-colors">
      {/* dark:bg-[#344056] */}
      <Sidebar />
      <div className="transition-[margin] duration-300 md:ml-[240px]">
        <AdminHeader />
        <div className="h-[calc(100vh-60px)] overflow-y-auto overflow-x-hidden px-4 py-3">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
