import { useState } from "react";
import { Link } from "react-router-dom";

const navigationLinks = [
  { name: "Beranda", path: "/" },
  { name: "Tentang Kami", path: "/tentang-kami" },
  { name: "Layanan", path: "/layanan" },
  { name: "Galeri", path: "/galeri" },
  { name: "Edukasi", path: "/edukasi" },
  { name: "Marketplace", path: "/marketplace" },
  { name: "Impact", path: "/impact" },
  { name: "Partnership", path: "/partnership" },
  { name: "Kontak", path: "/kontak" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="w-full border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2"
            onClick={handleNavClick}
          >
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F61c19c5585734beb9d31f469bb62c5b3%2F721903f23d144eeaa24b80cda1110a69?format=webp&width=800"
              alt="NYAMPIH Logo"
              className="h-10 w-auto"
            />
            <div className="flex flex-col">
              <span className="font-roboto text-lg font-normal text-gray-900">
                NYAMPIH
              </span>
              <span className="font-roboto text-xs font-normal text-gray-600">
                Nyampah Pilih-pilih
              </span>
            </div>
          </Link>

          {/* Navigation - Desktop */}
          <nav className="hidden lg:flex items-center gap-6">
            {navigationLinks.map((link) => {
              if (link.path.startsWith("/")) {
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className="font-roboto text-sm font-normal text-gray-700 hover:text-nyampih-primary-500 transition-colors"
                  >
                    {link.name}
                  </Link>
                );
              }
              return (
                <a
                  key={link.name}
                  href={link.path}
                  className="font-roboto text-sm font-normal text-gray-700 hover:text-nyampih-primary-500 transition-colors"
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* CTA Button */}
          <Link
            to="/pickup"
            className="hidden md:inline-flex items-center justify-center gap-2 rounded-md bg-nyampih-primary-500 px-4 py-2 font-roboto text-sm font-medium text-white hover:bg-nyampih-primary-600 transition-colors"
          >
            Jadwalkan Pickup
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors"
            aria-label="Toggle mobile menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {mobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <nav className="lg:hidden mt-4 flex flex-col gap-2 border-t border-gray-200 pt-4">
            {navigationLinks.map((link) => {
              if (link.path.startsWith("/")) {
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={handleNavClick}
                    className="block px-3 py-2 rounded-md font-roboto text-sm font-normal text-gray-700 hover:bg-nyampih-primary-50 hover:text-nyampih-primary-500 transition-colors"
                  >
                    {link.name}
                  </Link>
                );
              }
              return (
                <a
                  key={link.name}
                  href={link.path}
                  onClick={handleNavClick}
                  className="block px-3 py-2 rounded-md font-roboto text-sm font-normal text-gray-700 hover:bg-nyampih-primary-50 hover:text-nyampih-primary-500 transition-colors"
                >
                  {link.name}
                </a>
              );
            })}
            <Link
              to="/pickup"
              onClick={handleNavClick}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-md bg-nyampih-primary-500 px-4 py-2 font-roboto text-sm font-medium text-white hover:bg-nyampih-primary-600 transition-colors"
            >
              Jadwalkan Pickup
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
