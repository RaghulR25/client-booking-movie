import React, { useState, useEffect } from "react";
import {
  ChartLineIcon,
  CircleDollarSignIcon,
  PlayCircleIcon,
  UserIcon,
  StarIcon,
} from "lucide-react";
import Title from "../../components/Admin/Title";
import { dateFormat } from "../../lib/dateFormate"; // ✅ make sure file name matches

const Dashboard = () => {
  const currency = import.meta.env.VITE_CURRENCY || "₹";

  const [dashboardData, setDashboardData] = useState({
    totalRevenue: 0,
    activeShows: [],
    totalBookings: 0,
    totalUsers: 0,
  });

  const [loading, setLoading] = useState(true);

  const dashboardCards = [
    {
      title: "Total Bookings",
      value: dashboardData.totalBookings || "0",
      icon: ChartLineIcon,
      color: "from-blue-500/20 to-blue-500/10",
    },
    {
      title: "Total Revenue",
      value: `${currency}${dashboardData.totalRevenue || "0"}`,
      icon: CircleDollarSignIcon,
      color: "from-green-500/20 to-green-500/10",
    },
    {
      title: "Total Users",
      value: dashboardData.totalUsers || "0",
      icon: UserIcon,
      color: "from-purple-500/20 to-purple-500/10",
    },
    {
      title: "Active Shows",
      value: dashboardData.activeShows.length || "0",
      icon: PlayCircleIcon,
      color: "from-orange-500/20 to-orange-500/10",
    },
  ];

  // ✅ Dummy Data
  const dummyDashboardData = {
    totalRevenue: 12000,
    totalBookings: 150,
    totalUsers: 95,
    activeShows: [
      {
        _id: "1",
        movie: {
          title: "Inception",
          poster_path:
            "https://image.tmdb.org/t/p/w500/qmDpIHrmpJINaRKAfWQfftjCdyi.jpg",
          vote_average: 8.8,
        },
        showPrice: 250,
        showDate: new Date(),
      },
      {
        _id: "2",
        movie: {
          title: "Interstellar",
          poster_path:
            "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
          vote_average: 8.6,
        },
        showPrice: 300,
        showDate: new Date(),
      },
    ],
  };

  const fetchDashboardData = async () => {
    setDashboardData(dummyDashboardData);
    setLoading(false);
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) {
    return <p className="text-center mt-20 text-gray-400">Loading Dashboard...</p>;
  }

  return (
    <>
      <Title text1="Admin" text2="Dashboard" />

      {/* ✅ Dashboard Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        {dashboardCards.map((card, index) => (
          <div
            key={index}
            className={`flex items-center justify-between p-5 rounded-xl bg-gradient-to-br ${card.color} border border-primary/20 shadow-md`}
          >
            <div>
              <h1 className="text-sm text-gray-400">{card.title}</h1>
              <p className="text-2xl font-semibold mt-1">{card.value}</p>
            </div>
            <card.icon className="w-8 h-8 text-primary" />
          </div>
        ))}
      </div>

      {/* ✅ Active Shows Section */}
      <p className="mt-12 text-lg font-semibold text-gray-200">Active Shows</p>
      <div className="flex flex-wrap gap-6 mt-5">
        {dashboardData.activeShows.map((show) => (
          <div
            key={show._id}
            className="w-60 rounded-xl overflow-hidden bg-primary/10 border border-primary/20 
            hover:-translate-y-1 transition duration-300 shadow-sm"
          >
            <img
              src={show.movie.poster_path}
              alt={show.movie.title}
              className="h-60 w-full object-cover"
            />
            <div className="p-3">
              <p className="font-medium truncate">{show.movie.title}</p>
              <div className="flex items-center justify-between mt-2">
                <p className="text-lg font-medium">
                  {currency} {show.showPrice}
                </p>
                <p className="flex items-center gap-1 text-sm text-gray-400">
                  <StarIcon className="w-4 h-4 text-primary fill-primary" />
                  {show.movie.vote_average.toFixed(1)}
                </p>
              </div>
              <p className="text-sm font-medium text-gray-500 mt-2">
                {dateFormat(show.showDate)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Dashboard;
