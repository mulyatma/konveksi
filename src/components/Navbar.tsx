import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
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
  const { totalItems } = useCart();
  const { user, signOut } = useAuth();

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
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-700 max-w-[10rem] truncate">
                Hai, {user.name.split(" ")[0]}
              </span>
              <button
                type="button"
                onClick={signOut}
                className="font-medium rounded-lg transition-colors border border-blue-600 text-blue-600 hover:bg-blue-50 px-4 py-2"
              >
                Keluar
              </button>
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
            <button
              type="button"
              onClick={() => {
                signOut();
                setOpen(false);
              }}
              className="mt-2 text-center font-medium rounded-lg transition-colors border border-blue-600 text-blue-600 hover:bg-blue-50 px-5 py-3"
            >
              Keluar ({user.name.split(" ")[0]})
            </button>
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
