import React from "react";
import Navbar from "./components/Navbar";
import { Route, Routes, useLocation } from "react-router-dom";

import Movies from "./pages/Movies";
import SeatLayout from "./pages/SeatLayout";
import MyBooking from "./pages/MyBooking";
import Footer from "./components/Footer";
import MovieDetails from "./pages/MovieDetails";
import { Toaster } from "react-hot-toast";
import Home from "./pages/Home";
import Favorite from "./pages/Favorite";
import Dashboard from "./pages/Admin/Dashboard";
import ListShow from "./pages/Admin/ListShow";
import AddShows from "./pages/Admin/AddShow";
import ListBooking from "./pages/Admin/ListBooking";
import Layout from "./pages/Admin/layout"; // ✅ import Layout

const App = () => {
  const isAdminRoute = useLocation().pathname.startsWith("/admin");

  return (
    <>
      <Toaster />
      {!isAdminRoute && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/movies/:id" element={<MovieDetails />} />
        <Route path="/movies/:id/:date" element={<SeatLayout />} />
        <Route path="/my-bookings" element={<MyBooking />} />
        <Route path="/favorite" element={<Favorite />} />

        {/* ✅ Admin Routes */}
        <Route path="/admin/*" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="add-shows" element={<AddShows />} />
          <Route path="list-shows" element={<ListShow />} />
          <Route path="list-bookings" element={<ListBooking />} />
        </Route>
      </Routes>

      {!isAdminRoute && <Footer />}
    </>
  );
};

export default App;
