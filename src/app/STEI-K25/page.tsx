import React from "react";
import Postingan from "./Postingan";

const page = () => {
  return (
    <section className=" flex flex-col h-full w-full my-40 ">
      <h1 className="flex justify-center text-5xl text-center mb-10">Kegiatan Angkatan</h1>
      <Postingan
      image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmZPWYcCRJPf98Reh44RZasehTw5Q7hNzm_4lMODcVax1DnknfhLwjqPfGw9JiNRh9GhN0eg&s"
      header="Header"
      paragraph="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus rhoncus non dui interdum aliquam. Donec luctus non turpis at euismod. Pellentesque dapibus vel ligula et mollis. Pellentesque ut erat id metus dapibus auctor eu sit amet mauris. Sed suscipit, libero pulvinar molestie egestas, quam dolor placerat eros, nec ultrices leo orci non ipsum. Etiam ultricies libero neque. Integer est orci, mollis vitae volutpat id, iaculis id orci. Etiam nec varius ex." />

      <Postingan
      image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmZPWYcCRJPf98Reh44RZasehTw5Q7hNzm_4lMODcVax1DnknfhLwjqPfGw9JiNRh9GhN0eg&s"
      header="Header"
      paragraph="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus rhoncus non dui interdum aliquam. Donec luctus non turpis at euismod. Pellentesque dapibus vel ligula et mollis. Pellentesque ut erat id metus dapibus auctor eu sit amet mauris. Sed suscipit, libero pulvinar molestie egestas, quam dolor placerat eros, nec ultrices leo orci non ipsum. Etiam ultricies libero neque. Integer est orci, mollis vitae volutpat id, iaculis id orci. Etiam nec varius ex." />

      <Postingan
      image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmZPWYcCRJPf98Reh44RZasehTw5Q7hNzm_4lMODcVax1DnknfhLwjqPfGw9JiNRh9GhN0eg&s"
      header="Header"
      paragraph="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus rhoncus non dui interdum aliquam. Donec luctus non turpis at euismod. Pellentesque dapibus vel ligula et mollis. Pellentesque ut erat id metus dapibus auctor eu sit amet mauris. Sed suscipit, libero pulvinar molestie egestas, quam dolor placerat eros, nec ultrices leo orci non ipsum. Etiam ultricies libero neque. Integer est orci, mollis vitae volutpat id, iaculis id orci. Etiam nec varius ex." />
    </section>
  );
};

export default page;
