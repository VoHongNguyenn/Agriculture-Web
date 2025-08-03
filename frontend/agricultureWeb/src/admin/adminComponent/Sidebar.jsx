import React from "react";
// import logoLight from "../../assets/index";
// import logoDark from "../../assets/index";
import { logoAdmin } from "../../assets/index";
import { NavLink, useNavigate } from "react-router-dom";
import { navbarLinks } from "../../constants";

const Sidebar = () => {
  const navigate = useNavigate();
  return (
    <div>
      <aside className="fixed z-[100] flex h-full w-[240px] flex-col overflow-x-hidden border-r border-slate-300 bg-white [transition:_width_300ms_cubic-bezier(0.4,_0,_0.2,_1),_left_300ms_cubic-bezier(0.4,_0,_0.2,_1),_background-color_150ms_cubic-bezier(0.4,_0,_0.2,_1),_border_150ms_cubic-bezier(0.4,_0,_0.2,_1)]">
        {/* className="fixed z-[100] flex h-full w-[240px] flex-col overflow-x-hidden border-r border-slate-300 bg-white [transition:_width_300ms_cubic-bezier(0.4,_0,_0.2,_1),_left_300ms_cubic-bezier(0.4,_0,_0.2,_1),_background-color_150ms_cubic-bezier(0.4,_0,_0.2,_1),_border_150ms_cubic-bezier(0.4,_0,_0.2,_1)] dark:border-slate-700 dark:bg-[#2b2e3d]" */}
        <div className="flex items-center gap-x-2 p-3">
          {/* <img className="" src={logoLight} alt="logoLight" /> */}
          {/* className="dark:hidden" */}
          {/* <img src={logoDark} alt="logoDark" className="hidden dark:block" /> */}
          <img
            className="w-12 h-12 object-cover cursor-pointer"
            src={logoAdmin}
            alt="logoLight"
            onClick={() => navigate("/admin")}
          />
          <div className="flex">
            <p className="text-3xl font-bold text-green-800 transition-colors ">
              {/* dark:text-slate-50 */}
              MonaFresh
            </p>
          </div>

          {/* {!collapsed && (
      <p className="dark: text-lg font-medium text-slate-900 transition-colors dark:text-slate-50">
        Logoipsum
      </p>
    )} */}
        </div>
        <div className="flex w-full flex-col gap-y-4 overflow-y-auto overflow-x-hidden p-3 [scrollbar-width:_thin]">
          {navbarLinks.map((navbarLink) => {
            return (
              <nav
                key={navbarLink.label}
                className="flex w-full flex-col gap-y-2 font-roboto"
              >
                <NavLink
                  end={navbarLink.path === "/admin"} // Chỉ dùng `end` cho Dashboard
                  to={navbarLink.path}
                  className={({ isActive }) =>
                    `flex h-[40px] w-full flex-shrink-0 items-center gap-x-3 rounded-lg p-3 text-[19px] transition-colors 
              ${
                isActive
                  ? "bg-[#13BA94] text-white"
                  : "text-slate-900 hover:bg-blue-100"
              }`
                  }
                >
                  <navbarLink.icon size={22} className="flex-shrink-0" />
                  <p className="whitespace-nowrap">{navbarLink.label}</p>
                </NavLink>
                {/* <p className="sidebar-group-title">{navbarLink.title}</p>
          {navbarLink.links.map((link) => {
            return (
              <NavLink
                key={link.label}
                to={link.path}
                className="sidebar-item"
              >
                <link.icon size={22} className="flex-shrink-0" />
                {!collapsed && (
                  <p className="whitespace-nowrap">{link.label}</p>
                )}
              </NavLink>
            );
          })} */}
              </nav>
            );
          })}
        </div>
      </aside>
    </div>
  );
};

export default Sidebar;
