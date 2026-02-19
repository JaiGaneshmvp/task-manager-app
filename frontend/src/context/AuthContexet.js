import { createContext, useState } from "react";
import axios from "axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem("token"));

    const login = async (data) => {
        const res = await axios.post(
            "http://localhost:5000/api/auth/login",
            data
        );
        localStorage.setItem("token", res.data.token);
        setToken(res.data.token);
    };

    return (
        <AuthContext.Provider value={{ token, login }}>
            {children}
        </AuthContext.Provider>
    );
};
