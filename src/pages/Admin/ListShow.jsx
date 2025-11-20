import React, { useEffect, useState } from "react";
import { dummyShowsData } from "../../assets/assets";
import LOading from "../../components/LOading";
import Title from "../../components/Admin/Title";
import { dateFormat } from "../../lib/dateFormate";

const ListShow = () => {
  const currency = import.meta.env.VITE_CURRENCY || "₹";

  const [show, setShow] = useState([]);
  const [loading, setLoading] = useState(true);

  const getAllShow = async () => {
    try {
      setShow([
        {
          movie: dummyShowsData[0],
          showDateTime: new Date(), // ✅ added this missing property
          showprice: 200,
          totalSeats: 50,
          occupiedSeats: {
            A1: "user_1",
            B1: "user_2",
            C1: "user_3",
          },
        },
      ]);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllShow();
  }, []);

  return !loading ? (
    <>
      <Title text1="List" text2="Shows" />
      <div className="max-w-4xl mt-6 overflow-x-auto mx-auto">
        <table className="w-full border-collapse rounded-md overflow-hidden text-nowrap">
          <thead>
            <tr className="bg-primary/20 text-left text-white">
              <th className="p-2 font-medium pl-5">Movie Name</th>
              <th className="p-2 font-medium">Show Time</th>
              <th className="p-2 font-medium">Total Bookings</th>
              <th className="p-2 font-medium">Earnings</th>
            </tr>
          </thead>
          <tbody className="text-sm font-light">
            {show.map((show, index) => (
              <tr
                key={index}
                className="border-b border-primary/10 bg-primary/5 even:bg-primary/10"
              >
                <td className="p-2 pl-5">{show.movie.title}</td>
                <td className="p-2">{dateFormat(show.showDateTime)}</td>
                <td className="p-2">
                  {Object.keys(show.occupiedSeats).length}/{show.totalSeats}
                </td>
                <td className="p-2">
                  {currency}{" "}
                  {Object.keys(show.occupiedSeats).length * show.showprice}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  ) : (
    <LOading />
  );
};

export default ListShow;
