import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import API from "../services/api";

const RoomList = () => {
    const dispatch = useDispatch();
    const rooms = useSelector((state) => state.rooms) || [];

    useEffect(() => {
        const fetchRooms = async () => {
            const res = await API.get("/rooms");

            dispatch({
                type: "SET_ROOMS",
                payload: res.data
            });
        };

        fetchRooms();
    }, [dispatch]);

    return (
        <div className="container mt-3">
            <h2>Rooms</h2>

            {rooms.map((room) => (
                <div key={room.id} className="card p-2 mb-2">
                    <h4>{room.type}</h4>
                    <p>Price: ${room.price}</p>
                    <p>Features: {room.features.join(", ")}</p>
                    <p>
                        Status:{" "}
                        {room.available ? "Available" : "Booked"}
                    </p>
                </div>
            ))}
        </div>
    );
};

export default RoomList;