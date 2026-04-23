import React, { useState } from "react";
import { useDispatch } from "react-redux";
import API from "../services/api"
const ReservationForm = () => {
    const dispatch = useDispatch();

    const initialState = {
        roomId: "",
        guestName: "",
        checkIn: "",
        checkOut: ""
    };

    const [form, setForm] = useState(initialState);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newReservation = {
            ...form,
            id: Date.now(),
            status: "confirmed"
        };

        const res = await API.post(
            "/reservations",
            newReservation
        );

        dispatch({
            type: "ADD_RESERVATION",
            payload: res.data
        });

        setForm(initialState);

        alert("Reservation created!");
    };

    return (
        <div className="container mt-3">
            <h2>Make Reservation</h2>

            <form onSubmit={handleSubmit}>
                <input
                    className="form-control mb-2"
                    placeholder="Guest Name"
                    value={form.guestName}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            guestName: e.target.value
                        })
                    }
                />

                <input
                    className="form-control mb-2"
                    placeholder="Room ID"
                    value={form.roomId}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            roomId: e.target.value
                        })
                    }
                />

                <input
                    type="date"
                    className="form-control mb-2"
                    value={form.checkIn}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            checkIn: e.target.value
                        })
                    }
                />

                <input
                    type="date"
                    className="form-control mb-2"
                    value={form.checkOut}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            checkOut: e.target.value
                        })
                    }
                />

                <button className="btn btn-success">
                    Book Room
                </button>
            </form>
        </div>
    );
};

export default ReservationForm;