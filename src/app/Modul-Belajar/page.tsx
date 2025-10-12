import Link from "next/link";
import React from "react";
import { Righteous } from "next/font/google";


const righteousFont = Righteous({
  weight: "400",
});



const page = () => {
  return (
    <section className={`${righteousFont.className} flex h-full w-full my-40 `}>
      <div className="md:flex min-w-130 md:justify-center md:items-center md:w-full">
        <div className="md:flex md:flex-col md:w-3/5 md:ml-10">
          <h1 className="flex justify-center md:justify-start w-auto h- auto text-5xl mb-10">
          Modul Belajar
        </h1>
        <p className="md:flex text-2xl mx-1 text-center md:text-start ">
          Modul ini berisi soal-soal UTBK yang tentunya dapat membantu kamu
          untuk belajar dan mempersiapkan diri dalam menghadapi UTBK yang akan
          mendatang
        </p>
        </div>
        <Link
          href="https://drive.google.com/drive/folders/1PNzvPQPCYvdaseYxzpPJ8X1MZ2gOmbiI"
          target="_blank"
          className="flex justify-center items-stretch md:w-1/4"
        >
          <button className="bg-white rounded-xl w-full my-20 md:my-25 h-50 text-xl shadow-sm shadow-gray-50 mx-4 hover:cursor-pointer hover:bg-gray-100">
            Klik Disini!
          </button>
        </Link>
      </div>
    </section>
  );
};

export default page;
