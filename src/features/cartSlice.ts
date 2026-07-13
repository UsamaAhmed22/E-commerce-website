import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface CartItem {
    id: number;
    title: string;
    price: number;
    image: string;
    category: string;
    quantity: number;
    size?: string;
}
export interface Product {
    id: number;
    title: string;
    price: number;
    image: string;
    category: string;
    size?: string;
}
interface CartState {
    cartItems: CartItem[];
}
const initialState: CartState = {
    cartItems: []
};

const cartSlice = createSlice({
    name: "cartItems",
    initialState,
    reducers: {
        addToCart: (
            state, 
            action: PayloadAction<{product:Product; quantity:number}>) => {
            const { product, quantity } = action.payload;
            
            const existingitem = state.cartItems.find(
                (item) => item.id === product.id && item.size === product.size
            )
            if (existingitem) {
                existingitem.quantity += quantity;
            } else {
                state.cartItems.push({ ...product, quantity});
            }
        },
        removeFromCart : (
            state, 
            action: PayloadAction<{id: number; size?: string}>) => {
            state.cartItems = state.cartItems.filter(
            (item) => !(item.id === action.payload.id && item.size === action.payload.size)
            );
        },
        clearCart: (state) => {
            state.cartItems = []
        }
    }
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
