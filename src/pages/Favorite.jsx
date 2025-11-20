import React from "react";
import MovieCard from "../components/MovieCard";
import { dummyShowsData } from "../assets/assets";
import BlurCircle from "../components/BlurCircle";

const Favorite = () => {
  return (
    <div className="p-6">
              <BlurCircle top="650px" left="20px"  />
        <BlurCircle bottom="50px" right="0px" />
      <h1 className="text-3xl font-medium text-white mt-36  mb-6">Your Favorite Movies</h1>

      <div className="grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 items-center justify-items-center relative">
 
        {dummyShowsData && dummyShowsData.length > 0 ? (
          dummyShowsData.map((movie) => (
            
            <MovieCard key={movie.id} show={movie} />
          ))
        ) : (
          <div className="flex flex-col item-center justify-center h-screen">
          <p className="text-gray-300 items-center font-bold ">No movies available.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorite;
