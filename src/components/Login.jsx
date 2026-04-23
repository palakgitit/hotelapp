import React, { useState } from "react";
import { useDispatch } from "react-redux";
import API from "../services/api";

const Login = () => {
    const dispatch = useDispatch();

    const [isRegister, setIsRegister] = useState(false);

    const [successMsg, setSuccessMsg] = useState("");

    const initialForm = {
        email: "",
        password: ""
    };

    const [form, setForm] = useState(initialForm);

    const handleLogin = async (e) => {
        e.preventDefault();

        const res = await API.get("/users");

        const user = res.data.find(
            (u) =>
                u.email === form.email &&
                u.password === form.password
        );

        if (user) {
            dispatch({
                type: "LOGIN",
                payload: user
            });

            setSuccessMsg("Logged in successfully!");

            setForm(initialForm);
        } else {
            setSuccessMsg("User not found. Please register first.");
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();

        const newUser = {
            id: Date.now(),
            email: form.email,
            password: form.password
        };

        await API.post("/users", newUser);

        setSuccessMsg("User registered successfully! Now login.");

        setForm(initialForm);
        setIsRegister(false);
    };

    return (
        <div className="container mt-3">
            <h2>{isRegister ? "Register" : "Login"}</h2>

            <form
                onSubmit={
                    isRegister ? handleRegister : handleLogin
                }
            >
                <input
                    className="form-control mb-2"
                    placeholder="Email"
                    value={form.email}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            email: e.target.value
                        })
                    }
                />

                <input
                    type="password"
                    className="form-control mb-2"
                    placeholder="Password"
                    value={form.password}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            password: e.target.value
                        })
                    }
                />

                <button className="btn btn-primary">
                    {isRegister ? "Register" : "Login"}
                </button>
            </form>

            <p
                style={{ cursor: "pointer", marginTop: "10px" }}
                onClick={() => setIsRegister(!isRegister)}
            >
                {isRegister
                    ? "Already have an account? Login"
                    : "New user? Register here"}
            </p>

            {successMsg && (
                <div
                    style={{
                        position: "fixed",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        backgroundColor: "black",
                        color: "white",
                        padding: "20px",
                        borderRadius: "8px",
                        textAlign: "center",
                        minWidth: "250px"
                    }}
                >
                    {successMsg}
                </div>
            )}
        </div>
    );
};

export default Login;