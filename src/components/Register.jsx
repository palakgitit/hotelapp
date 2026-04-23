import React, { useState } from "react";
import API from "../api/api";

const Register = () => {
    const [form, setForm] = useState({
        username: "",
        password: ""
    });

    const handleRegister = async (e) => {
        e.preventDefault();

        const newUser = {
            id: Date.now(),
            username: form.username,
            password: form.password
        };

        try {
            const res = await API.post("/users", newUser);
            console.log("USER SAVED:", res.data);
            alert("User registered successfully!");
        } catch (err) {
            console.log("ERROR SAVING USER:", err);
        }
    };

    return (
        <form onSubmit={handleRegister}>
            <input
                placeholder="Username"
                onChange={(e) =>
                    setForm({ ...form, username: e.target.value })
                }
            />

            <input
                type="password"
                placeholder="Password"
                onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                }
            />

            <button>Sign Up</button>
        </form>
    );
};

export default Register;