import { useState, ChangeEvent } from "react";
import { fetchUsers, loginUser } from "../api/products";
import { Navigate, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../features/authSlice";
import type { RootState } from "../store";
import toast from "react-hot-toast";

interface LoginFormData {
  username: string;
  password: string;
}

interface LoginErrors {
  username?: string;
  password?: string;
}

interface LoginResponse {
  token: string;
}

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoggedIn } = useSelector((state: RootState) => state.auth);

  const [formData, setFormData] = useState<LoginFormData>({
    username: "",
    password: "",
  });
  const [errors, setErrors] = useState<LoginErrors>({});

  const mutation = useMutation({
    mutationFn: (credentials: LoginFormData): Promise<LoginResponse> =>
      loginUser(credentials),
    onSuccess: async (data: LoginResponse) => {
      const users = await fetchUsers();
      const matchedUser = users.find((u) => u.username === formData.username);
      dispatch(
        login({
          token: data.token,
          user: formData.username,
          userId: matchedUser?.id ?? 0,
        })
      );
      toast.success("Login Successful! 🎉");
      navigate("/");
    },
    onError: () => {
      toast.error("Invalid username or password!");
    },
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name as keyof LoginErrors]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleSubmit = () => {
    const newErrors: LoginErrors = {};
    if (!formData.username) newErrors.username = "Username is required";
    if (!formData.password) newErrors.password = "Password is required";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    mutation.mutate({
      username: formData.username,
      password: formData.password,
    });
  };

  if (isLoggedIn) return <Navigate to="/" replace />;

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Welcome 👋</h2>
        <p className="login-subtitle">Please enter your details to login</p>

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
            {errors.username && (
              <span className="error-msg">{errors.username}</span>
            )}
          </div>

          <div className="input-group">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className={errors.password ? "input-error" : ""}
            />
            {errors.password && (
              <span className="error-msg">{errors.password}</span>
            )}
          </div>

          <button
            className="login-btn"
            onClick={handleSubmit}
            disabled={mutation.isPending}
          >
            {mutation.isPending ? "Logging in..." : "Login"}
          </button>

          <h4>Don't have an account?</h4>
          <button
            className="login-btn"
            onClick={() => navigate("/signup")}>
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;