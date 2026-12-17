import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ChevronDown, LogOut, UserRound } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/authContext";

const pageLinks = [
  { label: "Beranda", to: "/" },
  { label: "Produk", to: "/produk" },
];

const sectionLinks = [
  { label: "Tentang Kami", to: "/#about" },
  { label: "Hubungi Kami", to: "/#contact" },
];

function CartBadge({ count }: { count: number }) {
  if (count === 0) return null;
  return (
    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 min-w-5 px-1 flex items-center justify-center">
      {count}
    </span>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { totalItems } = useCart();
  const { user, signOut } = useAuth();

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const desktopClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? "font-medium text-blue-600 border-b-2 border-blue-600 pb-1"
      : "font-medium text-gray-700 hover:text-blue-600 transition-colors";

  const mobileClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? "text-left py-2 font-medium text-blue-600"
      : "text-left py-2 font-medium text-gray-700 hover:text-blue-600";

  const plainDesktop = "font-medium text-gray-700 hover:text-blue-600 transition-colors";
  const plainMobile = "text-left py-2 font-medium text-gray-700 hover:text-blue-600";

  return (
    <header className="fixed w-full bg-white shadow-md z-50">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <div className="bg-blue-600 text-white p-2 rounded-lg">
            <span className="text-xl font-bold">👕</span>
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-gray-800">Dani Konveksi</h1>
            <p className="text-xs text-blue-600">Produksi Berkualitas, Harga Terjangkau</p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center space-x-8">
          {pageLinks.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} className={desktopClass}>
              {l.label}
            </NavLink>
          ))}
          {sectionLinks.map((l) => (
            <Link key={l.to} to={l.to} className={plainDesktop}>
              {l.label}
            </Link>
          ))}
          <Link
            to="/keranjang"
            className="relative p-2 hover:bg-blue-50 rounded-full transition-colors"
            aria-label="Keranjang belanja"
          >
            <span className="text-xl">🛒</span>
            <CartBadge count={totalItems} />
          </Link>

          {user ? (
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                className="flex items-center gap-2 font-medium text-gray-700 hover:text-blue-600 transition-colors"
              >
                <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center">
                  <UserRound size={18} />
                </span>
                <span className="max-w-[8rem] truncate">
                  {user.name.split(" ")[0]}
                </span>
                <ChevronDown
                  size={16}
                  className={menuOpen ? "rotate-180 transition-transform" : "transition-transform"}
                />
              </button>

              {menuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2"
                >
                  <div className="px-4 py-2 border-b border-gray-100 mb-1">
                    <div className="text-sm font-medium text-gray-800 truncate">
                      {user.name}
                    </div>
                    <div className="text-xs text-gray-500 truncate">{user.email}</div>
                  </div>
                  <Link
                    to="/profil"
                    role="menuitem"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    <UserRound size={16} /> Profil Saya
                  </Link>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      signOut();
                    }}
                    className="w-full flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
                  >
                    <LogOut size={16} /> Keluar
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="font-medium rounded-lg transition-colors bg-blue-600 text-white hover:bg-blue-700 px-5 py-2"
            >
              Masuk
            </Link>
          )}
        </nav>

        <div className="md:hidden flex items-center gap-2">
          <Link
            to="/keranjang"
            className="relative p-2 hover:bg-blue-50 rounded-full"
            aria-label="Keranjang belanja"
          >
            <span className="text-xl">🛒</span>
            <CartBadge count={totalItems} />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="p-2 hover:bg-gray-100 rounded-lg"
            aria-label="Toggle menu"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden bg-white border-t border-gray-100 px-6 sm:px-8 py-3 flex flex-col gap-1">
          {pageLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              onClick={() => setOpen(false)}
              className={mobileClass}
            >
              {l.label}
            </NavLink>
          ))}
          {sectionLinks.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className={plainMobile}>
              {l.label}
            </Link>
          ))}

          {user ? (
            <>
              <div className="mt-2 pt-3 border-t border-gray-100 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center">
                  <UserRound size={18} />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-gray-800 truncate">
                    {user.name}
                  </div>
                  <div className="text-xs text-gray-500 truncate">{user.email}</div>
                </div>
              </div>
              <Link
                to="/profil"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 py-2 font-medium text-gray-700 hover:text-blue-600"
              >
                <UserRound size={16} /> Profil Saya
              </Link>
              <button
                type="button"
                onClick={() => {
                  signOut();
                  setOpen(false);
                }}
                className="flex items-center gap-2 py-2 text-left font-medium text-red-500 hover:text-red-600"
              >
                <LogOut size={16} /> Keluar
              </button>
            </>
          ) : (
            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="mt-2 text-center font-medium rounded-lg transition-colors bg-blue-600 text-white hover:bg-blue-700 px-5 py-3"
            >
              Masuk
            </Link>
          )}
        </nav>
      )}
    </header>
  );
}
