"use client"; // Keep this for Client Component

import { ImgProps } from "next/dist/shared/lib/get-img-props";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

// Import Swiper styles (with your .d.ts declarations)
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

{
  /* Swiper slider layout for multiple kegiatan angkatan postings in STEI-K25 */
}

interface PostinganProps {
  image: string;
  header: string;
  paragraph: string;
}

interface PostinganSliderProps {
  postings: PostinganProps[];
  // Optional Swiper config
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
    <section className="my-[40%] md:my-[20%]">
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
              <div className="flex justify-center md:w-full">
                {" "}
                <img
                  src={item.image}
                  alt={item.header}
                  className="w-full max-w-sm h-auto rounded-lg object-cover"
                />
              </div>
              <div className="flex flex-col justify-center md:w-full">
                {" "}
                <h1 className="text-2xl md:text-3xl font-medium mb-2">
                  {" "}
                  {item.header}
                </h1>
                <p className="flex flex-wrap text-sm md:text-base leading-relaxed">
                  {item.paragraph}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Postingan;
