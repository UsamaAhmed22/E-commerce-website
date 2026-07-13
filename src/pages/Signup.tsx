import { useState } from "react";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";

const Signup = () => {
    const navigate = useNavigate();
    const isLoggedIn = useSelector((state) => state.auth)

    const [ formData, setFormData ] = useState({
        username: "",
        email: "",
        password: "",
    });
    const [errors, setErrors] = useState({});

    // if(isLoggedIn) return <Navigate to="/" replace />

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: ""})
        }
    };
    const handleSubmit = () => {
        const newErrors = {};
        if (!formData.username) newErrors.username = "Username is required";
        if (!formData.email) newErrors.email = "Email is required";
        if (!formData.password) newErrors.password = "Password is required";

        setErrors(newErrors);
        if(Object.keys(newErrors).length > 0 ) return;

        const users = JSON.parse(localStorage.getItem("registeredUsers")) || [];
        
        const exists = users.find((u) => u.username === formData.username);
        if(exists) {
            toast.error("Username already exists")
            return;
        }
        const newUser = {
            id: Date.now(),
            username: formData.username,
            email: formData.email,
            password: formData.password,
        }
        users.push(newUser);

        localStorage.setItem("registeredUsers",JSON.stringify(users));
        toast.success("Account created successfully!")
        navigate("/login")
    }
    return (
        <div className="login-container">
            <div className="login-card">
                <h2>Create Account</h2>
                <p className="login-subtitle">Fill in the details to get started</p>

                <div className="login-form">
                <div className="input-group">
                <input 
                type="text"
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleChange}
                className={errors.username ? "input-error" : ""}
                />
                {errors.username && <span className="error-msg">{errors.username}</span>}
                </div>
                <div className="input-group">
                <input 
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className={errors.username ? "input-error" : ""}
                />
                {errors.username && <span className="error-msg">{errors.username}</span>}
                </div>
                <div className="input-group">
                <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className={errors.username ? "input-error" : ""}
                />
                {errors.username && <span className="error-msg">{errors.username}</span>}
                </div>
                <button className="login-btn" onClick={handleSubmit}>
                    Sign Up
                </button>
                <p>Already have an account?{" "}
                        <span
                            className="link-text"
                            onClick={() => navigate("/login")}>
                            Login
                        </span>
                    </p>
                </div>
            </div>
        </div>
    )
};

export default Signup;