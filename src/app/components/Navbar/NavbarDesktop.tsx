import React from "react";
import Link from "next/link";

{
  /* making the navbar for desktop */
}
const NavbarDesktop = () => {
  return (
    <ul className="hidden md:flex gap-20 ml-10 pl-10 text-base items-center">
      <Link href="" className="hover:text-gray-500">
        Tentang STEI-K
      </Link>
      <Link href="" className="hover:text-gray-500">
        Tentang ITB
      </Link>
      <Link href="" className="hover:text-gray-500">
        STEI-K25
      </Link>
      <Link href="" className="hover:text-gray-500">
        Modul Belajar
      </Link>
    </ul>
  );
};

export default NavbarDesktop;
