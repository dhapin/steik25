//Adding the ui to the home page

import React from "react";
import { Righteous } from "next/font/google";
import HomeButton from "./HomeButton";

const righteousFont = Righteous({
  weight: "400",
});

const HomePage = () => {
  return (
    <main className={`${righteousFont.className}`}>
      <div className="w-full flex flex-col items-center justify-content">
        <p className="w-full flex flex-wrap text-center justify-content pb-16 px-45 py-60 text-6xl">
          Halo!, Selamat Datang di Website STEI-K 2025
        </p>
        <p className="mb-10">Sudah siap menjelajahi?</p>
        <HomeButton/>
      </div>
    </main>
  );
};

export default HomePage;
