import React from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

const Navbar = () => {
    const dispatch = useDispatch();
    const user = useSelector((state) => state.user);

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm px-3">

            {/* Brand */}
            <Link className="navbar-brand fw-bold" to="/">
                🏨 HotelSys
            </Link>

           
            <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarContent"
            >
                <span className="navbar-toggler-icon"></span>
            </button>

       
            <div className="collapse navbar-collapse" id="navbarContent">

               
                <ul className="navbar-nav me-auto mb-2 mb-lg-0">

                    <li className="nav-item">
                        <Link className="nav-link" to="/">
                            Rooms
                        </Link>
                    </li>

                    <li className="nav-item">
                        <Link className="nav-link" to="/reserve">
                            Reserve
                        </Link>
                    </li>

                    <li className="nav-item">
                        <Link className="nav-link" to="/reservations">
                            Reservations
                        </Link>
                    </li>

                </ul>

               
                <div className="d-flex align-items-center gap-2">

                    {user && (
                        <span className="text-light small me-2">
                            👤 {user.email || user.username}
                        </span>
                    )}

                    {user ? (
                        <button
                            className="btn btn-danger btn-sm"
                            onClick={() =>
                                dispatch({ type: "LOGOUT" })
                            }
                        >
                            Logout
                        </button>
                    ) : (
                        <Link
                            to="/login"
                            className="btn btn-outline-light btn-sm"
                        >
                            Login
                        </Link>
                    )}
                </div>

            </div>
        </nav>
    );
};

export default Navbar;