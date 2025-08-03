import React, { useEffect, useState } from "react";
import { Bell, ChevronsLeft, Moon, Search, Sun } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchLoggedInAdminAccount } from "../../redux/AdminSlice";
import ApiService from "../../service/ApiService";

const AdminHeader = () => {
  const loggedInAdminAccount = useSelector(
    (state) => state.admin.loggedInAdminAccount
  );
  const [isOpenMenu, setIsOpenMenu] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // console.log(loggedInAdminAccount);

  useEffect(() => {
    dispatch(fetchLoggedInAdminAccount());
  }, [dispatch]);

  const logout = () => {
    ApiService.logout();
    navigate("/loginAdmin");
  };

  return (
    <div>
      <header className="relative z-10 flex h-[60px] items-center justify-between bg-white px-4 shadow-md transition-colors ">
        {/* dark:bg-[#2b2e3d] */}
        <div className="flex items-center gap-x-3">
          <button>
            <ChevronsLeft />
            {/* className={collapsed && "rotate-180"} */}
          </button>
          <div className="hidden h-10 flex-shrink-0 items-center gap-x-2 rounded-lg border border-slate-300 px-2 text-base text-slate-900 transition-colors has-[input:focus]:border-blue-500 md:flex md:w-auto lg:w-80">
            {/* dark:text-slate-50 dark:focus:border-blue-600 dark:border-slate-700*/}
            <Search size={20} className="text-slate-700" />
            <input
              type="text"
              placeholder="Search..."
              name="search"
              id="search"
              className="w-full bg-transparent text-slate-900 outline-0 placeholder:text-slate-600 "
              // dark:text-slate-50
            />
          </div>
        </div>
        <div className="flex items-center gap-x-3">
          <button
            className="btn-ghost size-10"
            //   onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            <Sun size={20} className="dark:hidden" />
            <Moon size={20} className="hidden dark:block" />
          </button>
          <button className="btn-ghost size-10">
            <Bell size={20} />
          </button>
          <div className="relative">
            <button
              className="size-10 overflow-hidden rounded-full cursor-pointer"
              onClick={() => setIsOpenMenu(!isOpenMenu)}
            >
              <img
                src={`/accounts/${loggedInAdminAccount.avatar}`}
                alt="profileImg"
                className="size-full object-cover"
              />
            </button>
            {isOpenMenu && (
              <div
                class="absolute font-roboto right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white ring-1 shadow-lg ring-black/5 focus:outline-hidden"
                role="menu"
                aria-orientation="vertical"
                aria-labelledby="menu-button"
                tabindex="-1"
              >
                <div class="py-1" role="none">
                  <Link
                    to="/admin/profile"
                    class="block px-4 py-2 text-sm text-gray-700"
                    role="menuitem"
                    tabindex="-1"
                    id="menu-item-0"
                    onClick={() => setIsOpenMenu(false)}
                  >
                    Profile
                  </Link>
                  <Link
                    href="#"
                    class="block px-4 py-2 text-sm text-gray-700"
                    role="menuitem"
                    tabindex="-1"
                    id="menu-item-1"
                  >
                    Support
                  </Link>
                  <Link
                    href="#"
                    class="block px-4 py-2 text-sm text-gray-700"
                    role="menuitem"
                    tabindex="-1"
                    id="menu-item-2"
                  >
                    License
                  </Link>
                  <button
                    class="block w-full px-4 py-2 text-left text-sm text-gray-700 cursor-pointer"
                    role="menuitem"
                    tabindex="-1"
                    id="menu-item-3"
                    onClick={logout}
                  >
                    Log out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>
    </div>
  );
};

export default AdminHeader;
