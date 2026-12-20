import { ThemeToggle } from "../Navigation/PublicNavbar";
import { useAuth } from "../../context/AuthContext";
import { logoutUser } from "../../services/auth.service";
import { useNavigate, NavLink } from "react-router-dom";
import logo from "../../assets/logo.webp";

import {
  FiGrid,
  FiPlusSquare,
  FiFolder,
  FiCalendar,
  FiSettings,
  FiEdit3,
  FiLogOut,
  FiX,
} from "react-icons/fi";

const Sidebar = ({ isOpen, onClose, theme, onToggleTheme }) => {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutUser();

      setUser(null);
      onClose();
      navigate("/login");
    } catch (error) {
      // Keep logout failure silent
    }
  };

  const handleNavigation = () => {
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-4 py-2.5 transition-all duration-200 ${
      isActive
        ? "bg-[#ed5056] font-semibold text-[#191b1e]"
        : "text-slate-300 hover:bg-[var(--ff-surface-inset)] hover:text-white"
    }`;

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 overscroll-contain pb-[env(safe-area-inset-bottom)] z-50 flex w-64 flex-col overflow-y-auto border-r border-[var(--ff-border-color)] bg-[var(--ff-surface)] lg:inset-y-4 lg:left-4 lg:w-60 lg:rounded-3xl lg:border lg:shadow-lg transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="flex shrink-0 items-center justify-between gap-3 px-3 py-4">
          <div className="flex min-w-0 items-center gap-3">
            <img
              src={logo}
              alt="ForgeFlow"
              className="ff-theme-brand-mark h-11 w-11 shrink-0 object-contain"
            />

            <div className="min-w-0">
              <h1 className="text-2xl font-bold leading-none text-white">
                Forge<span className="text-[var(--ff-accent-text)]">Flow</span>
              </h1>
            </div>
          </div>

          {/* Mobile Close */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-[var(--ff-surface-inset)] hover:text-white lg:hidden"
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Main Navigation */}
        <nav className="min-h-44 flex-1 overflow-y-auto px-3 py-2 scrollbar-hide">
          <ul className="space-y-1">
            <li>
              <NavLink
                to="/workspace"
                className={navLinkClass}
                onClick={handleNavigation}
              >
                <FiGrid size={19} />
                <span>Workspace</span>
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/new-post"
                className={navLinkClass}
                onClick={handleNavigation}
              >
                <FiPlusSquare size={19} />
                <span>New Post</span>
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/custom-post"
                className={navLinkClass}
                onClick={handleNavigation}
              >
                <FiEdit3 size={19} />
                <span>Custom Post</span>
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/content-library"
                className={navLinkClass}
                onClick={handleNavigation}
              >
                <FiFolder size={19} />
                <span>Content Library</span>
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/schedule"
                className={navLinkClass}
                onClick={handleNavigation}
              >
                <FiCalendar size={19} />
                <span>Schedule</span>
              </NavLink>
            </li>
          </ul>
        </nav>

        {/* Bottom Section */}
        <div className="shrink-0 border-t border-[var(--ff-border-color)] p-4">
          <div className="mb-2 hidden items-center justify-between pl-3 text-sm text-[var(--ff-fg-muted)] lg:flex">
            Theme <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />
          </div>
          <NavLink
            to="/settings"
            className={navLinkClass}
            onClick={handleNavigation}
          >
            <FiSettings size={19} />
            <span>Settings</span>
          </NavLink>

          {/* Profile */}
          <div className="mt-2 rounded-xl bg-[var(--ff-bg)] p-3">
            <div className="flex items-center gap-3">
              <img
                src={
                  user?.avatar ||
                  "https://res.cloudinary.com/dbszrqojn/image/upload/v1785848370/download_yelfn0.jpg"
                }
                alt="Profile"
                className="h-10 w-10 shrink-0 rounded-full object-cover"
              />

              <div className="min-w-0">
                <h3 className="truncate text-base font-semibold text-white">
                  {user?.fullName || "User"}
                </h3>

                <p className="truncate text-sm text-slate-400">
                  @{user?.username || "username"}
                </p>
              </div>
            </div>
          </div>

          {/* Logout */}
          <button
            type="button"
            onClick={handleLogout}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-slate-400 transition-all duration-200 hover:bg-red-500/10 hover:text-red-400"
          >
            <FiLogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
