{
  /* adding text to the homepage */
}

import React from "react";
import { Righteous } from "next/font/google";
import HomeButton from "./HomeButton";

const righteousFont = Righteous({
  weight: "400",
});

const HomePage = () => {
  return (
    <main className={`${righteousFont.className} min-h-240 md:w-full w-full `}>
      <div className=" w-fit flex flex-col items-center justify-content">
        <p className="min-w-130 wrap-break-word flex text-center justify-content pb-16 px-13 md:px-45 py-50 text-5xl md:text-6xl">
          Halo!, Selamat Datang di Website STEI-K 2025
        </p>
        <p className="flex justify-center mb-10 w-full text-lg">
          Sudah siap menjelajahi?
        </p>
        <HomeButton />
      </div>
    </main>
  );
};

export default HomePage;
