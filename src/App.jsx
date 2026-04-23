import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./components/Navbar";
import RoomList from "./components/RoomList";
import ReservationForm from "./components/ReservationForm";
import ReservationList from "./components/ReservationList";
import PrivateRoute from "./components/PrivateRoute";
import Login from "./components/Login"; 

const App = () => {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<RoomList />} />

               
                <Route path="/login" element={<Login />} />

                <Route
                    path="/reserve"
                    element={
                        <PrivateRoute>
                            <ReservationForm />
                        </PrivateRoute>
                    }
                />

                <Route
                    path="/reservations"
                    element={
                        <PrivateRoute>
                            <ReservationList />
                        </PrivateRoute>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
};

export default App;