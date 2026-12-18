
import { useState } from "react";
import { Link } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
import UVSI_logo from "../assets/images/UVSI_logo.png";

const links = [
  { label: "About", href: "/about", dropdown: true },
  { label: "Programs", href: "#", dropdown: false },
  { label: "Events & Workshops", href: "/events", dropdown: false },
  { label: "Resources", href: "#", dropdown: false },
  { label: "Get Involved", href: "#", dropdown: false },
  { label: "Contact", href: "/contact", dropdown: false },
];

const aboutLinks = [
  { label: "Our Team", href: "/our-team" },
  { label: "Our Community", href: "/community" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Close mobile menu
  const closeMenu = () => {
    setIsOpen(false);
  };

  // Quick Exit
  const quickExit = () => {
    window.location.replace("https://www.google.com");
  };

  return (
    <>
      {/* Emergency Banner */}
      <div className="w-full bg-[#111] text-white">
        <div className="flex w-full items-center justify-between gap-3 px-4 py-2.5 sm:px-8 lg:px-16">

          <p className="text-[11px] leading-relaxed sm:text-sm">
            Child in danger? Call 911. Report online exploitation:{" "}
            <a
              href="https://report.cybertip.org"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline underline-offset-2 hover:text-white/80"
            >
              CyberTipline 1-800-843-5678
            </a>{" "}
            · Idaho Child Protection Hotline{" "}
            <a
              href="tel:8555525437"
              className="font-bold underline underline-offset-2 hover:text-white/80"
            >
              855-552-5437
            </a>
          </p>

          <button
            type="button"
            onClick={quickExit}
            className="shrink-0 rounded-md bg-white px-3 py-2 text-xs font-semibold text-[#111] transition hover:bg-gray-200 sm:px-4 sm:text-sm"
          >
            Quick exit
          </button>
        </div>
      </div>

      {/* Main Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur">

        <nav className="flex w-full items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">

          {/* Logo and Organization Name */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex min-w-0 items-center gap-2 sm:gap-3 lg:gap-4"
          >
            <img
              src={UVSI_logo}
              alt="Upper Valley SAFE Initiative logo"
              className="h-12 w-12 shrink-0 rounded-full object-cover sm:h-16 sm:w-16 lg:h-20 lg:w-20"
            />

            <div className="flex min-w-0 flex-col">
              <span className="text-base font-bold leading-tight text-[#09234A] sm:text-xl lg:text-2xl 2xl:text-3xl">
                Upper Valley SAFE Initiative
              </span>

              <span className="mt-1 hidden text-xs tracking-wide text-gray-600 sm:block lg:text-sm">
                Safety • Awareness • Freedom • Education
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden shrink-0 items-center gap-5 xl:flex 2xl:gap-8">

            <ul className="flex items-center gap-5 text-sm font-medium text-gray-800 2xl:gap-8 2xl:text-[15px]">

              {links.map(({ label, href, dropdown }) => (
                <li key={label} className="group relative">

                  <Link
                    to={href}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap py-3 transition-colors hover:text-[#09234A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#09234A]"
                  >
                    {label}

                    {dropdown && (
                      <span className="inline-block text-[10px] text-gray-500 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180">
                        ▼
                      </span>
                    )}
                  </Link>

                  {/* About Dropdown */}
                  {label === "About" && (
                    <div className="invisible absolute left-0 top-full z-50 w-52 translate-y-2 rounded-lg border border-gray-100 bg-white py-2 opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">

                      {aboutLinks.map((item) => (
                        <Link
                          key={item.href}
                          to={item.href}
                          className="block px-5 py-3 text-sm text-gray-700 transition-colors hover:bg-gray-100 hover:text-[#09234A] focus-visible:bg-gray-100 focus-visible:outline-none"
                        >
                          {item.label}
                        </Link>
                      ))}

                    </div>
                  )}

                </li>
              ))}

            </ul>

            {/* Desktop Donate Button */}
            <Link
              to="/donate"
              className="whitespace-nowrap rounded-lg bg-[#09234A] px-6 py-2.5 text-[15px] font-semibold text-white shadow-sm transition hover:bg-[#0d3169] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#09234A]"
            >
              Donate
            </Link>

          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((previous) => !previous)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className="shrink-0 rounded-md p-2 text-3xl text-[#09234A] transition hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#09234A] xl:hidden"
          >
            {isOpen ? <HiX /> : <HiMenu />}
          </button>

        </nav>

        {/* Mobile Navigation */}
        {isOpen && (
          <div
            id="mobile-navigation"
            className="border-t border-gray-200 bg-white shadow-lg xl:hidden"
          >

            <ul className="w-full divide-y divide-gray-100 px-5 py-2 font-medium text-gray-800 sm:px-8">

              {links.map(({ label, href }) => (
                <li key={label}>

                  <Link
                    to={href}
                    onClick={closeMenu}
                    className="flex items-center justify-between py-3.5 transition-colors hover:text-[#09234A]"
                  >
                    {label}

                    {label === "About" && (
                      <span className="text-xs text-gray-500">
                        ▼
                      </span>
                    )}
                  </Link>

                  {/* Mobile About Submenu */}
                  {label === "About" && (
                    <div className="mb-3 ml-3 border-l-2 border-[#EE4024] pl-4">

                      {aboutLinks.map((item) => (
                        <Link
                          key={item.href}
                          to={item.href}
                          onClick={closeMenu}
                          className="block py-2.5 text-sm text-gray-600 transition-colors hover:text-[#09234A]"
                        >
                          {item.label}
                        </Link>
                      ))}

                    </div>
                  )}

                </li>
              ))}

              {/* Mobile Donate Button */}
              <li className="py-4">
                <Link
                  to="/donate"
                  onClick={closeMenu}
                  className="block w-full rounded-lg bg-[#09234A] py-3 text-center font-semibold text-white shadow-sm transition hover:bg-[#0d3169]"
                >
                  Donate
                </Link>
              </li>

            </ul>

          </div>
        )}

      </header>
    </>
  );
}

export default Navbar;
