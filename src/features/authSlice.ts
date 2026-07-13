import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
    token: string | null;
    isLoggedIn: boolean;
    user: string | null;
    userId: number | null;
}
interface LoginPayload {
    token: string;
    user: string;
    userId: number;
}
const initialState: AuthState = {
    token: localStorage.getItem("token"),
    isLoggedIn: !!localStorage.getItem("token"),
    user: localStorage.getItem("user"),
    userId: localStorage.getItem("userId")
    ? Number(localStorage.getItem("userId")) : null,
}
const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        login: (state, action: PayloadAction<LoginPayload>) => {
            state.token = action.payload.token;
            state.user = action.payload.user;
            state.userId = action.payload.userId;
            state.isLoggedIn = true;
            localStorage.setItem("token", action.payload.token);
            localStorage.setItem("user", action.payload.user);
            localStorage.setItem("userId", action.payload.userId.toString());
        },
        logout: (state) => {
            state.token = null;
            state.user = null;
            state.userId = null;
            state.isLoggedIn = false;
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            localStorage.removeItem("userId");
        }
    }
});
export const {login,logout} = authSlice.actions;
export default authSlice.reducer;