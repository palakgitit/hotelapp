import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import API from "../services/api";

const ReservationList = () => {
    const dispatch = useDispatch();
    const reservations =
        useSelector((state) => state.reservations) || [];

    useEffect(() => {
        const fetchData = async () => {
            const res = await API.get("/reservations");

            dispatch({
                type: "SET_RESERVATIONS",
                payload: res.data
            });
        };

        fetchData();
    }, [dispatch]);

    const handleDelete = async (id) => {
        await API.delete(`/reservations/${id}`);

        dispatch({
            type: "DELETE_RESERVATION",
            payload: id
        });
    };

    const handleUpdate = async (r) => {
        const updated = {
            ...r,
            status: "updated"
        };

        const res = await API.put(
            `/reservations/${r.id}`,
            updated
        );

        dispatch({
            type: "UPDATE_RESERVATION",
            payload: res.data
        });
    };

    return (
        <div className="container mt-3">
            <h2>Reservations</h2>

            {reservations.map((r) => (
                <div key={r.id} className="card p-2 mb-2">
                    <h5>Guest: {r.guestName}</h5>
                    <p>Room ID: {r.roomId}</p>
                    <p>
                        {r.checkIn} - {r.checkOut}
                    </p>
                    <p>Status: {r.status}</p>

                    <button
                        className="btn btn-danger btn-sm me-2"
                        onClick={() => handleDelete(r.id)}
                    >
                        Delete
                    </button>

                    <button
                        className="btn btn-warning btn-sm"
                        onClick={() => handleUpdate(r)}
                    >
                        Update
                    </button>
                </div>
            ))}
        </div>
    );
};

export default ReservationList;