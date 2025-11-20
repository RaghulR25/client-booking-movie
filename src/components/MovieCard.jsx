import { useNavigate } from "react-router-dom";
import { StarIcon } from "lucide-react";
import timeFormat from "../lib/TimeFormate"; // make sure this path is correct

const MovieCard = ({ show }) => {
  const navigate = useNavigate();

  if (!show) return null; // Safe check

  return (
    <div className="flex flex-col justify-between p-3 bg-gray-800 rounded-2xl hover:-translate-y-1 transition duration-300 w-66">
      <img
        onClick={() => {
          navigate(`/movies/${show._id}`);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        src={show?.backdrop_path || "/fallback-image.jpg"} // fallback if image missing
        alt={show?.title || "Untitled"}
        className="rounded-lg h-52 w-full object-right-bottom object-cover cursor-pointer"
      />

      <p className="text-gray-300 font-medium text-lg mt-2">
        {show?.title || "Untitled"}
      </p>

      <p className="text-sm text-gray-400 mt-1">
        {show?.release_date ? new Date(show.release_date).getFullYear() : "N/A"}{" "}
        |
        {show?.genres
          ?.map((g) => g.name)
          .slice(0, 3)
          .join(" | ") || "No genres"}{" "}
        |{timeFormat(show?.runtime) || "N/A"}
      </p>

      <div className="flex items-center justify-between mt-4">
        <button
          className="flex items-center gap-2 text-sm bg-[#F84565] hover:bg-[#f84565]/80 px-4 py-2 rounded-3xl cursor-pointer text-white transition"
          onClick={() => {
            navigate(`/movies/${show._id}`);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          Book Now
        </button>

        <p className="flex items-center gap-1 text-sm text-gray-400 mt-1 pr-1">
          <StarIcon className="w-4 h-4 text-primary fill-primary" />
          {show?.vote_average?.toFixed(1) || "N/A"}
        </p>
      </div>
    </div>
  );
};

export default MovieCard;
