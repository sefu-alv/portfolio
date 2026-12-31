import { useState } from "react";
import { NavLink } from "react-router";
import {
  MdArrowOutward,
  MdMenu,
  MdClose,
} from "react-icons/md";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="page-container relative w-full py-6 ">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <NavLink
          to="/"
          className="text-3xl font-black"
          onClick={() => setIsOpen(false)}
        >
          Sefufim
          <span className="text-accent">.</span>
        </NavLink>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-8 md:flex">
          <li>
            <NavLink to="/#work">Work</NavLink>
          </li>

          <li>
            <NavLink to="/#about">About</NavLink>
          </li>

          <li>
            <NavLink
              to="/#contact"
              className="flex items-center gap-2"
            >
              Contact <MdArrowOutward />
            </NavLink>
          </li>
        </ul>

        {/* Mobile menu button */}
        <button
          type="button"
          className="flex min-h-11 items-center gap-2 md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          <span className="text-xs uppercase tracking-widest">
            {isOpen ? "Close" : "Menu"}
          </span>

          {isOpen ? (
            <MdClose size={24} />
          ) : (
            <MdMenu size={24} />
          )}
        </button>
      </div>

      {/* Mobile navigation */}
      {isOpen && (
        <ul
          id="mobile-menu"
          className="flex flex-col pt-8 md:hidden"
        >
          {[
            { label: "Work", path: "/#work" },
            { label: "About", path: "/#about" },
            { label: "Contact", path: "/#contact" },
          ].map((link, index) => (
            <li
              key={link.path}
              className="border-t border-border"
            >
              <NavLink
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-4 py-5"
              >
                <span className="font-mono text-xs text-accent">
                  0{index + 1}
                </span>

                <span className="text-3xl font-semibold">
                  {link.label}
                </span>

                <MdArrowOutward className="ml-auto text-accent" />
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
