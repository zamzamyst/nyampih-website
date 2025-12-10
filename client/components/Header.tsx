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
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9.33319 25.3332H6.41985C5.99928 25.3344 5.58553 25.2269 5.21875 25.0211C4.85197 24.8152 4.54462 24.5181 4.32652 24.1585C4.11707 23.7973 4.00631 23.3874 4.00538 22.9699C4.00444 22.5524 4.11336 22.142 4.32119 21.7798L9.59452 12.6665"
                stroke="#00a9a9"
                strokeWidth="2.66667"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M14.6665 25.3331H25.6038C26.0224 25.3299 26.4331 25.219 26.7964 25.0112C27.1597 24.8034 27.4635 24.5056 27.6785 24.1465C27.8851 23.7863 27.9937 23.3783 27.9937 22.9631C27.9937 22.5479 27.8851 22.14 27.6785 21.7798L26.0438 18.9531"
                stroke="#00a9a9"
                strokeWidth="2.66667"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M18.6665 21.3335L14.6665 25.3335L18.6665 29.3335"
                stroke="#00a9a9"
                strokeWidth="2.66667"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M11.0573 18.1278L9.59463 12.6665L4.1333 14.1305"
                stroke="#00a9a9"
                strokeWidth="2.66667"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12.4585 7.748L13.9158 5.22534C14.1251 4.86053 14.4251 4.55601 14.7867 4.34132C15.1484 4.12663 15.5594 4.00905 15.9798 4C16.3971 3.99923 16.8072 4.10822 17.169 4.31604C17.5308 4.52386 17.8316 4.8232 18.0412 5.184L23.2985 14.308"
                stroke="#00a9a9"
                strokeWidth="2.66667"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M17.8374 12.844L23.2987 14.308L24.7614 8.84668"
                stroke="#00a9a9"
                strokeWidth="2.66667"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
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
