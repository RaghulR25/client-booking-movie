import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import {
  ArrowBigRight,
  ArrowRight,
  CalendarIcon,
  ClockIcon,
} from "lucide-react";

const HeroSection = () => {
  const navigate = useNavigate();
  return (
    <div
      className='flex flex-col items-start justify-center gap-4 
      px-6 md:px-16 lg:px-36 bg-[url("/backgroundImage.png")] bg-cover bg-center h-screen'
    >
      <img
        src={assets.marvelLogo}
        alt="Marvel Logo"
        className="max-h-11 lg:h-11 mt-20"
      />

      <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
        Guardians <br /> of the Galaxy
      </h1>

      <div className="flex items-center gap-4 text-gray-300">
        <span>Action | Adventure | Sci-Fi</span>
        <div className="flex items-center gap-3">
          <CalendarIcon className="w-4 h-4" /> 2018
          <ClockIcon className="w-4 h-4" /> 2h 8m
        </div>
      </div>

      <p className=" max-w-md text-gray-300">
        In a post-apocalyptic world where cities ride on wheels and <br />
        consume each other to survive, two people meet in London and <br />
        try to stop a conspiracy.
      </p>

      <button
        onClick={() => navigate("/movies")}
        className="flex items-center gap-2 text-sm bg-[#F84565] hover:bg-[#f84565]/80 px-4 py-2 rounded-3xl cursor-pointer text-white transition"
      >
        Explore Movies <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
};

export default HeroSection;
