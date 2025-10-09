"use client";
import React from "react";
import Image from "next/image";
import { Quantico } from "next/font/google";

const quanticoFont = Quantico({
  weight: "400",
});

const Navbar: React.FC = () => {
  // Optional: Add React.FC for TypeScript typing
  return (
    <span className={`${quanticoFont.className}`}>
      <nav className="fixed top-0 w-full flex items-center justify-around py-2 px-24">
        <Image
          src="/LogoSTEIK.svg"
          width={167}
          height={94}
          alt=""
          className="mr-40"
        />
        <ul className="flex gap-20 ml-10 pl-10 text-base ">
          <li>Tentang STEI-K</li>
          <li>Tentang ITB</li>
          <li>STEI-K25</li>
          <li>Modul Belajar</li>
        </ul>
      </nav>
    </span>
  );
};

export default Navbar;
