import React from "react";
import Postingan from "./Postingan";
import Image from "next/image";
import Link from "next/link";
import { Righteous } from "next/font/google";
import { Quantico } from "next/font/google";

const quanticoFont = Quantico({
  weight: "400",
});

const righteousFont = Righteous({
  weight: "400",
});

export default function Page() {
  const postings = [
    {
      image: "/images/image1.jpg",
    },
    {
      image: "/images/image2.jpg",
    },
    {
      image: "/images/image3.jpg",
    },
    {
      image: "/images/image4.jpg",
    },
    {
      image: "/images/image5.jpg",
    },
    {
      image: "/images/image6.jpg",
    },
    {
      image: "/images/image7.jpg",
    },
    {
      image: "/images/image8.jpg",
    },
    {
      image: "/images/image9.jpg",
    },
    {
      image: "/images/image10.jpg",
    },
  ];
  return (
    <section className="my-[40%] md:my-[13%] min-w-130 md:w-full h-[100vh] md:h-full">
      <h1
        className={` ${righteousFont.className} flex justify-center text-3xl text-center font-bold mb-4 `}
      >
        Foto Kegiatan STEI-K 25
      </h1>
      <Postingan
        postings={postings}
        slidesPerView={1}
        spaceBetween={20}
        autoplayDelay={4000}
        loop={true}
      />
      <div
        className={`${quanticoFont.className} bg-white w-full h-auto rounded-2xl px-3 flex flex-col items-center my-10 gap-4 py-3 md:py-1`}
      >
        <p className="text-center font-semibold">
          Check out to our social media!!!
        </p>
        <div className="flex gap-4 md:gap-10 pb-5">
          <Link href="https://www.instagram.com/steikitb25/" target="_blank">
            <Image
              src="/instagram.jpg"
              width={44}
              height={44}
              alt="Instagram"
              className="object-contain"
            />
          </Link>
          <Link href="https://www.tiktok.com/@steik25itb" target="_blank">
            <Image
              src="/tiktok.jpg"
              width={47}
              height={47}
              alt="TikTok"
              className="object-contain"
            />
          </Link>
          <Link href="https://www.youtube.com/@STEI-KITB2025" target="_blank">
            <Image
              src="/youtube.jpg"
              width={60}
              height={60}
              alt="Youtube"
              className="object-contain"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
