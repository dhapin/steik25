import React from "react";

{
  /* layout for kegiatan angkatan in STEI-K25 */
}
const Postingan = () => {
  return (
    <section className="flex flex-col md:flex-row gap-1 md:grid-cols-2 text-center md:text-left">
      <div className="flex justify-center md:w-full">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmZPWYcCRJPf98Reh44RZasehTw5Q7hNzm_4lMODcVax1DnknfhLwjqPfGw9JiNRh9GhN0eg&s"
          alt=""
          className="w-auto rounded-lg"
        ></img>
      </div>
      <div>
        <h1 className="text-4xl font-medium mb-2">Headline</h1>
        <p className="flex flex-wrap">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat. Duis aute irure dolor in
          reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
          pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
          culpa qui officia deserunt mollit anim id est laborum.
        </p>
      </div>
    </section>
  );
};

export default Postingan;
