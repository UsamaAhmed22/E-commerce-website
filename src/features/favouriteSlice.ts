import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "../api/products";

interface FavouriteState {
    favItems: Product[];
}
const initialState: FavouriteState = {
    favItems: []
};

const favouriteSlice = createSlice({
    name: "favItems",
    initialState,
    reducers: {
        addToFavourites: (state, action: PayloadAction<Product>) => {
            const existingfav = state.favItems.find(
                (item) => item.id === action.payload.id
            )
            if(existingfav) {
              return;
            } else {
                state.favItems.push(action.payload)
            }
        },
        removeFromFavourites: (state, action: PayloadAction<number>) => {
            state.favItems = state.favItems.filter(
                (item) => item.id !== action.payload);
        }
    }
});

export const { addToFavourites, removeFromFavourites} = favouriteSlice.actions;
export default favouriteSlice.reducer;