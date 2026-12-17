import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import {
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Tags,
  UserCog,
  X,
} from "lucide-react";
import { useAuth } from "../context/authContext";

const menu = [
  { label: "Dashboard", to: "/admin", icon: LayoutDashboard, end: true },
  { label: "Produk", to: "/admin/produk", icon: Package, end: false },
  { label: "Kategori", to: "/admin/kategori", icon: Tags, end: false },
  { label: "Pesanan", to: "/admin/pesanan", icon: ClipboardList, end: false },
  { label: "Akun Admin", to: "/admin/akun", icon: UserCog, end: false },
];

export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  const { user, signOut } = useAuth();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-gray-300 hover:bg-gray-800 hover:text-white"
    }`;

  return (
    <div className="min-h-screen bg-gray-100 lg:flex">
      {/* Overlay untuk mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-gray-900 text-white flex flex-col transform transition-transform lg:sticky lg:top-0 lg:h-screen lg:shrink-0 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-800">
          <Link to="/admin" className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg text-xl leading-none">👕</div>
            <div>
              <div className="font-bold leading-tight">Dani Konveksi</div>
              <div className="text-xs text-blue-400">Panel Admin</div>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="lg:hidden p-1 text-gray-400 hover:text-white"
            aria-label="Tutup menu"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {menu.map(({ label, to, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setOpen(false)}
              className={linkClass}
            >
              <Icon size={20} aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="px-3 py-4 border-t border-gray-800 space-y-1">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"
          >
            <span aria-hidden="true">🏠</span>
            Lihat Situs
          </Link>
          <button
            type="button"
            onClick={signOut}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-gray-800 hover:text-red-300 transition-colors"
          >
            <LogOut size={20} aria-hidden="true" />
            Keluar
          </button>
        </div>
      </aside>

      {/* Konten */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 bg-white shadow-sm px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-gray-100"
              aria-label="Buka menu"
            >
              <Menu size={22} />
            </button>
            <h1 className="text-lg font-bold text-gray-800">Panel Admin</h1>
          </div>
          <div className="text-sm text-right">
            <div className="font-medium text-gray-800">{user?.name}</div>
            <div className="text-gray-500">{user?.email}</div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
