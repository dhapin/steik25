"use client";

import React from "react";
import Image from "next/image"; // Import Next.js Image component
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

{
  /* Swiper slider layout for multiple kegiatan angkatan postings in STEI-K25 */
}
interface PostinganProps {
  image: string;
}

interface PostinganSliderProps {
  postings: PostinganProps[];
  slidesPerView?: number;
  spaceBetween?: number;
  autoplayDelay?: number;
  loop?: boolean;
}

const Postingan: React.FC<PostinganSliderProps> = ({
  postings,
  slidesPerView = 3,
  spaceBetween = 20,
  autoplayDelay = 3000,
  loop = true,
}) => {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      spaceBetween={spaceBetween}
      slidesPerView={slidesPerView}
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: autoplayDelay, disableOnInteraction: false }}
      loop={loop}
      className="w-full"
      breakpoints={{
        768: {
          slidesPerView: 2,
          spaceBetween: 30,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 40,
        },
      }}
    >
      {postings.map((item, index) => (
        <SwiperSlide key={index}>
          <div className="flex flex-col md:flex-row gap-4 p-4 text-center md:text-left h-full">
            <div className="relative w-full h-48 md:h-64 flex justify-center">
              <Image
                src={item.image}
                alt=""
                fill
                className="rounded-lg object-cover pb-3"
              />
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Postingan;
