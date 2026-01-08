import Logo from "../assets/Images/client1.png";
import R_logo from "../assets/Images/relative_book_logo.png";
import { IoChevronBackOutline, IoChevronForwardOutline } from "react-icons/io5";
import Profile from "../assets/Images/profile.jpg";
import { MoreVertical } from "lucide-react";
import { createContext, useContext, useState } from "react";
import { NavLink } from "react-router-dom";


const SidebarContext = createContext();

export default function Sidebar({ children, mobileOpen, setMobileOpen }) {
  const [expanded, setExpanded] = useState(true);

  return (
    <>
      {/* Overlay (mobile only) */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
        />
      )}

      <aside
        className={`
          fixed md:static z-50
          h-screen bg-sky-100 shadow-sm
          transition-all duration-350 ease-in-out
          ${expanded ? "w-64" : "w-20"}
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        <nav className="h-full flex flex-col">
          {/* LOGO */}
          <div className="h-16 flex items-center justify-between px-4">
            <img
              src={expanded ? Logo : R_logo}
              className="h-8 transition-all duration-300"
              alt="logo"
            />

            {/* Desktop collapse button */}
            <button
              onClick={() => setExpanded((p) => !p)}
              className="hidden md:block p-1.5 rounded-lg hover:bg-sky-200 hover:shadow-lg"
            >
              {expanded ? (
                <IoChevronBackOutline />
              ) : (
                <IoChevronForwardOutline />
              )}
            </button>

            {/* Mobile close */}
            <button
              onClick={() => setMobileOpen(false)}
              className="md:hidden text-xl hover:bg-sky-200 hover:shadow-lg px-1.5 py-0.5 rounded-lg"
            >
              ✕
            </button>
          </div>

          {/* MENU */}
          <SidebarContext.Provider value={{ expanded }}>
            <ul className="flex-1 px-3 space-y-1">{children}</ul>
          </SidebarContext.Provider>

          {/* FOOTER */}
          <div className="border-t p-3 flex items-center gap-3">
            <img src={Profile} className="w-10 h-10 rounded-full" />

            <div
              className={`transition-all duration-300 overflow-hidden
              ${expanded ? "opacity-100 w-40" : "opacity-0 w-0"}`}
            >
              <p className="font-semibold text-sm">Madonna Sebastian</p>
              <p className="text-xs text-gray-500">madonna@gmail.com</p>
            </div>

            {expanded && <MoreVertical size={18} />}
          </div>
        </nav>
      </aside>
    </>
  );
}

export function SidebarItem({ icon, text, to }) {
  const { expanded } = useContext(SidebarContext);

  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer
         transition-colors
         ${expanded ? "" : "w-12"}
         ${
           isActive
             ? "bg-sky-500 text-white"
             : "hover:bg-sky-300 hover:text-black"
         }`
      }
    >
      <span className="text-xl">{icon}</span>

      <span
        className={`transition-all duration-300 whitespace-nowrap
        ${
          expanded
            ? "opacity-100 translate-x-0"
            : "opacity-0 -translate-x-3 hidden"
        }`}
      >
        {text}
      </span>
    </NavLink>
  );
}
