const initialState = {
    rooms: [],
    reservations: [],
    user: null,
};

const rootReducer = (state = initialState, action) => {
    switch (action.type) {
        case "SET_ROOMS":
            return { ...state, rooms: action.payload };

        case "SET_RESERVATIONS":
            return { ...state, reservations: action.payload };

        case "ADD_RESERVATION":
            return {
                ...state,
                reservations: [...state.reservations, action.payload],
            };

        case "DELETE_RESERVATION":
            return {
                ...state,
                reservations: state.reservations.filter(
                    (r) => r.id !== action.payload
                ),
            };

        
        case "LOGIN":
            return {
                ...state,
                user: action.payload
            };

        case "LOGOUT":
            return {
                ...state,
                user: null
            };

        default:
            return state;
    }
};

export default rootReducer;