import { ImgProps } from "next/dist/shared/lib/get-img-props";
import React from "react";
import ActiveSlider from "../components/ActiveSlider";

{
  /* layout for kegiatan angkatan in STEI-K25 */
}

interface PostinganProps {
  image: string;
  header: string;
  paragraph: string;
}

const Postingan: React.FC<PostinganProps> = ({
  image,
  header,
  paragraph = "",
}) => {
  return (
    <section className="flex flex-col md:flex-row gap-1 md:grid-cols-2 text-center md:text-left mb-8">
      <div className="flex justify-center md:w-full">
        <img src={image} alt="" className="w-auto rounded-lg"></img>
      </div>
      <div>
        <h1 className="text-4xl font-medium mb-2">{header}</h1>
        <p className="flex flex-wrap">{paragraph}</p>
      </div>

      <ActiveSlider/>
    </section>
  );
};

export default Postingan;
