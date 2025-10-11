import React from "react";
import Postingan from "./Postingan";

export default function Page() {
  const postings = [
    {
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmZPWYcCRJPf98Reh44RZasehTw5Q7hNzm_4lMODcVax1DnknfhLwjqPfGw9JiNRh9GhN0eg&s",
      header: "Header 1",
      paragraph: "Paragraph 1...",
    },
    {
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmZPWYcCRJPf98Reh44RZasehTw5Q7hNzm_4lMODcVax1DnknfhLwjqPfGw9JiNRh9GhN0eg&s",
      header: "Header 1",
      paragraph: "Paragraph 1...",
    },
    {
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmZPWYcCRJPf98Reh44RZasehTw5Q7hNzm_4lMODcVax1DnknfhLwjqPfGw9JiNRh9GhN0eg&s",
      header: "Header 1",
      paragraph: "Paragraph 1...",
    },
    // ...
  ];
  return (
    <div>
      <Postingan
        postings={postings}
        slidesPerView={1}
        spaceBetween={20}
        autoplayDelay={4000}
        loop={true}
      />
    </div>
  );
}
