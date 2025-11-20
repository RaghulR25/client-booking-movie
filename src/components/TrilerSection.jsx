import { useState } from "react";
import ReactPlayer from "react-player";
import { dummyTrailers } from "../assets/assets.js";
import BlurCircle from "./BlurCircle";
import { PlayCircleIcon } from "lucide-react";

const TrilerSection = () => {
  const [trailer, setTrailer] = useState(dummyTrailers[0]);

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-44 py-20 overflow-hidden">
      <p className="text-gray-300 font-medium text-lg max-w-[960px] mx-auto">
        Watch Trailer
      </p>

      {/* Main video player */}
      <div className="relative my-6 flex justify-center">
        <BlurCircle top="-100px" right="100px" />
        <ReactPlayer
          url={trailer.videoUrl}
          controls={true}
          className="mx-auto rounded-lg overflow-hidden"
          width="960px"
          height="540px"
        />
      </div>

      {/* Thumbnail grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-8 mt-8 max-w-3xl mx-auto">
        {dummyTrailers.map((item) => (
          <div
            key={item.image}
            onClick={() => setTrailer(item)}
            className="relative cursor-pointer rounded-lg overflow-hidden group transition-transform duration-300 hover:scale-105"
          >
            <img
              src={item.image}
              alt="trailer"
              className={`rounded-lg w-full h-full object-cover brightness-75 ${
                trailer.videoUrl === item.videoUrl
                  ? "ring-4 ring-[#F84565]"
                  : ""
              }`}
            />
            <PlayCircleIcon
              strokeWidth={1.6}
              className="absolute top-1/2 left-1/2 w-10 h-10 md:w-14 md:h-14 text-white opacity-80 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none group-hover:opacity-100"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrilerSection;
