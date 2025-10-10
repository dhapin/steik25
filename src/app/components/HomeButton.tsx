//Adding button to navigaate, still lack of link

"use client";

import React from "react";
import { Quantico } from "next/font/google";

const quanticoFont = Quantico({
  weight: "400",
});

const HomeButton = () => {
  return (
    //this is for desktop
    <div className={`${quanticoFont.className}`}>
      <div className="hidden md:w-180 md:h-90 md:flex md:justify-center md:text-center md:gap-5 md:p-1">
        <div className="flex flex-col w-7/10 gap-3">
          <div className="flex h-1/2 gap-3">
            <button className="w-2/3 h-full rounded-3xl bg-white">
              Modul Belajar
            </button>
            <button className="w-1/3 h-full rounded-3xl bg-white">
              STEI-K25
            </button>
          </div>
          <div className="flex w-full h-1/2">
            <button className="h-full w-full bg-white rounded-3xl">
              Tentang STEI-K
            </button>
          </div>
        </div>
        <div className="flex h-full w-3/10">
          <button className="text-center w-full bg-white rounded-3xl">
            Tentang ITB
          </button>
        </div>
      </div>

      {/*this is for mobile*/}
      <div className="grid grid-cols-2 grid-rows-2 gap-3 p-4 md:hidden w-100 h-auto">
        <button className="h-50 rounded-3xl bg-white text-center py-3 px-4">
          Modul Belajar
        </button>
        <button className="h-50 rounded-3xl bg-white text-center py-3 px-4">
          STEI-K25
        </button>
        <button className="h-50 rounded-3xl bg-white text-center py-3 px-4">
          Tentang STEI-K
        </button>
        <button className="h-50 rounded-3xl bg-white text-center py-3 px-4">
          Tentang ITB
        </button>
      </div>
    </div>
  );
};

export default HomeButton;
