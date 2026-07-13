import { createSlice } from "@reduxjs/toolkit";

const initialState = "light";

const themeSlice = createSlice({
    name: "theme",
    initialState,
    reducers: {
        toggletheme: (state) => {
            return state === "light" ? "dark" : "light";
        }
    }
});
export const {toggletheme} = themeSlice.actions;
export default themeSlice.reducer;