import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { dummyShowsData, dummyDateTimeData } from "../assets/assets";
import { Heart, PlayCircleIcon, StarIcon } from "lucide-react";
import DateDelect from "../components/DateDelect.jsx";
import MovieCard from "../components/MovieCard.jsx";


// Helper function for runtime formatting
const timeFormat = (mins) => {
  if (!mins) return "N/A";
  const hours = Math.floor(mins / 60);
  const minutes = mins % 60;
  return `${hours}h ${minutes}m`;
};

const MovieDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [show, setShow] = useState(null);

  useEffect(() => {
    const foundShow = dummyShowsData.find((show) => show._id === id);
    if (foundShow) setShow(foundShow);
  }, [id]);

  // Show a loading spinner while fetching show
  if (!show) {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <div className="animate-spin rounded-full h-14 w-14 border-2 border-t-primary border-gray-300"></div>
      </div>
    );
  }

  return (
    <div className="px-6 md:px-16 lg:px-40 pt-20">
      {/* Movie main section */}
      <div className="flex flex-col md:flex-row gap-8 max-w-6xl mx-auto">
        <img
          src={show.poster_path}
          alt={show.title}
          className="max-md:mx-auto rounded-xl h-[420px] w-[280px] object-cover"
        />

        <div className="relative flex flex-col gap-3">
          <p className="text-primary">ENGLISH</p>
          <h1 className="text-4xl font-semibold max-w-96">{show.title}</h1>

          <div className="flex items-center gap-2 text-gray-300">
            <StarIcon className="w-5 h-5 text-primary" />
            <span>{show.vote_average?.toFixed(1)} User Rating</span>
          </div>

          <p className="text-gray-400 mt-2 text-sm leading-tight max-w-xl">
            {show.overview}
          </p>

          <p className="text-gray-300">
            {timeFormat(show.runtime)} |{" "}
            {show.genres?.map((genre) => genre.name).join(", ")} |{" "}
            {show.release_date?.split("-")[0]}
          </p>

          <div className="flex items-center flex-wrap gap-4 mt-4">
            <button className="flex items-center gap-2 bg-gray-800 px-4 py-3 rounded-md hover:brightness-90 transition">
              <PlayCircleIcon className="w-5 h-5 text-white" />
              Watch Trailer
            </button>
            <a
              href="#date-select"
              className="px-10 py-3 text-sm bg-primary hover:bg-primary-dull transition rounded-md font-medium cursor-pointer"
            >
              Buy Tickets
            </a>
            <button className="bg-gray-700 p-2.5 rounded-full transition cursor-pointer active:scale-95">
              <Heart className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Cast Section */}
      <p className="mt-8 text-lg font-semibold text-white">Your Favorite Cast</p>
      <div className="overflow-x-auto no-scrollbar mt-4 pb-4">
        <div className="flex items-center gap-4 w-max px-4">
          {show?.casts?.slice(0, 12).map((cast, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <img
                src={cast.profile_path}
                alt={cast.name}
                className="rounded-full h-20 w-20 object-cover"
              />
              <p className="text-sm text-center mt-3 text-gray-300">
                {cast.name}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Date & Time Selection */}
      <DateDelect dateTime={dummyDateTimeData} id={id} />

      {/* Recommended Movies */}
      <p className="text-lg font-medium mt-20 mb-8">You May Also Like</p>
      <div className="flex flex-wrap justify-center gap-8">
        {dummyShowsData.slice(0, 4).map((movie, index) => (
          <MovieCard key={index} movie={movie} />
        ))}
      </div>

      {/* Show More Button */}
      <div className="flex justify-center mt-10">
        <button
          onClick={() => {
            navigate("/movies");
            window.scrollTo(0, 0);
          }}
          className="px-10 py-3 text-sm bg-primary hover:bg-primary-dull transition rounded-md font-medium cursor-pointer"
        >
          Show more
        </button>
      </div>
    </div>
  );
};

export default MovieDetails;
