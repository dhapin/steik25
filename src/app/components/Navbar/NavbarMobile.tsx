import React from "react";
import Link from "next/link";

{
  /* Making the properties for NavbarMobile */
}
interface NavbarMobileProps {
  isOpen: boolean;
  toggle: () => void;
  close: () => void;
}

const NavbarMobile: React.FC<NavbarMobileProps> = ({
  isOpen,
  toggle,
  close,
}) => {
  return (
    <>
      {/* adding the hamburg button for mobile and then animating it to an x button*/}
      <button
        onClick={toggle}
        className="md:hidden text-gray-600 hover:text-gray-900 focus:outline-none"
        aria-label="Toggle mobile menu"
      >
        <div className="w-6 h-6 flex flex-col justify-center space-y-1">
          <span
            className={`block w-full h-0.5 bg-current transition-transform ${
              isOpen ? "rotate-45 translate-y-1.5" : ""
            }`}
          ></span>
          <span
            className={`block w-full h-0.5 bg-current transition-opacity ${
              isOpen ? "opacity-0" : ""
            }`}
          ></span>
          <span
            className={`block w-full h-0.5 bg-current transition-transform ${
              isOpen ? "-rotate-45 -translate-y-1.5" : ""
            }`}
          ></span>
        </div>
      </button>

      {/* making the layout menu for mobile */}

      {isOpen && (
        <div className="absolute top-full left-0 w-full md:hidden bg-white shadow-lg border-t">
          <ul className="flex flex-col gap-4 p-6 text-base">
            <Link
              href="Tentang-STEI-K"
              className="hover:text-gray-500 py-2 block"
              onClick={close}
            >
              Tentang STEI-K
            </Link>
            <Link
              href="Tentang-ITB"
              className="hover:text-gray-500 py-2 block"
              onClick={close}
            >
              Tentang ITB
            </Link>
            <Link
              href="/STEI-K25"
              className="hover:text-gray-500 py-2 block"
              onClick={close}
            >
              STEI-K25
            </Link>
            <Link
              href="Modul-Belajar"
              className="hover:text-gray-500 py-2 block"
              onClick={close}
            >
              Modul Belajar
            </Link>
          </ul>
        </div>
      )}
    </>
  );
};

export default NavbarMobile;
