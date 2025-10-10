//Adding the ui to the home page

import React from "react";
import { Righteous } from "next/font/google";
import HomeButton from "./HomeButton";

const righteousFont = Righteous({
  weight: "400",
});

const HomePage = () => {
  return (
    <main className={`${righteousFont.className} w-full bg-gradient-to-b from-[#E2D48C] from-5% to-[#2F3669] to-50%`}>
      <div className=" w-full flex flex-col items-center justify-content">
        <p className="min-w-130 wrap-break-word flex text-center justify-content pb-16 px-13 md:px-45 py-50 text-5xl md:text-6xl">
          Halo!, Selamat Datang di Website STEI-K 2025
        </p>
        <p className="flex justify-center mb-10 w-full text-lg">Sudah siap menjelajahi?</p>
        <HomeButton/>
      </div>
    </main>
  );
};

export default HomePage;
