import HomePage from "./components/HomePage/HomePage";
//adding the fill background and the home page

export default function Home() {
  return (
    <div className="flex flex-col items-center h-full w-full bg-gradient-to-b from-[#E2D48C] from-5% to-[#2F3669] to-50%">
      <HomePage />
    </div>
  );
}
