"use client";

import React from "react";
import { Quantico } from "next/font/google";
import CustomButton from "./CustomButton"; // Adjust path to your CustomButton file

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
            <CustomButton
              label="Modul Belajar"
              className="w-2/3 h-full rounded-3xl bg-white"
            />
            <CustomButton
              label="STEI-K25"
              className="w-1/3 h-full rounded-3xl bg-white"
            />
          </div>
          <div className="flex w-full h-1/2">
            <CustomButton
              label="Tentang STEI-K"
              className="h-full w-full bg-white rounded-3xl"
            />
          </div>
        </div>
        <div className="flex h-full w-3/10">
          <CustomButton
            label="Tentang ITB"
            className="text-center w-full bg-white rounded-3xl"
          />
        </div>
      </div>

      {/*this is for mobile*/}
      <div className="grid grid-cols-2 grid-rows-2 gap-3 p-4 md:hidden w-100 h-auto">
        <CustomButton
          label="Modul Belajar"
          className="h-50 rounded-3xl bg-white text-center py-3 px-4"
        />
        <CustomButton
          label="STEI-K25"
          className="h-50 rounded-3xl bg-white text-center py-3 px-4"
        />
        <CustomButton
          label="Tentang STEI-K"
          className="h-50 rounded-3xl bg-white text-center py-3 px-4"
        />
        <CustomButton
          label="Tentang ITB"
          className="h-50 rounded-3xl bg-white text-center py-3 px-4"
        />
      </div>
    </div>
  );
};

export default HomeButton;
