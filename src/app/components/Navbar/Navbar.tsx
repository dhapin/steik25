"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Quantico } from "next/font/google";
import Link from "next/link";
import NavbarDesktop from "./NavbarDesktop";
import NavbarMobile from "./NavbarMobile";

{
  /* importing Quantico font from google font */
}
const quanticoFont = Quantico({
  weight: "400",
});

const Navbar: React.FC = () => {
  {
    /* declaring the state whether the menu is open or not */
  }
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  {
    /* a function to showing and hiding the menu */
  }
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  {
    /* closing the menu when a link is clicked */
  }
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <span className={`${quanticoFont.className}`}>
      <nav className="fixed top-0 w-full flex items-center justify-between py-2 px-4 md:px-24 z-50 bg-white shadow-md">
        <Link href="/" className="block" onClick={closeMobileMenu}>
          <Image
            src="/LogoSTEIK.svg"
            width={167}
            height={94}
            alt="STEIK Logo"
            className="w-32 h-auto md:w-[167px] md:h-[94px]"
          />
        </Link>

        <NavbarDesktop />
        <NavbarMobile
          isOpen={isMobileMenuOpen}
          toggle={toggleMobileMenu}
          close={closeMobileMenu}
        />
      </nav>
    </span>
  );
};

export default Navbar;
