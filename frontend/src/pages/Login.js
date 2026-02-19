import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContexet";

export default function Login() {
    const { login } = useContext(AuthContext);
    const [form, setForm] = useState({ email: "", password: "" });

    const submit = (e) => {
        e.preventDefault();
        login(form);
    };

    return (
        <form onSubmit={submit}>
            <input
                placeholder="Email"
                onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                }
            />
            <input
                placeholder="Password"
                type="password"
                onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                }
            />
            <button>Login</button>
        </form>
    );
}
