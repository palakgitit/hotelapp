import API from "../services/api";


export const fetchRooms = () => async (dispatch) => {
    const res = await API.get("/rooms");

    dispatch({
        type: "SET_ROOMS",
        payload: res.data,
    });
};


export const fetchReservations = () => async (dispatch) => {
    const res = await API.get("/reservations");

    dispatch({
        type: "SET_RESERVATIONS",
        payload: res.data,
    });
};

export const makeReservation = (data) => async (dispatch) => {
    const res = await API.post("/reservations", data);

    dispatch({
        type: "ADD_RESERVATION",
        payload: res.data,
    });
};

export const cancelReservation = (id) => async (dispatch) => {
    await API.delete(`/reservations/${id}`);

    dispatch({
        type: "DELETE_RESERVATION",
        payload: id,
    });
};