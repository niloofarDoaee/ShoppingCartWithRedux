import { createSlice } from '@reduxjs/toolkit'
import { toast } from 'react-toastify';

const loadState = () => {
    const cart = localStorage.getItem("cart");
    return cart ? JSON.parse(cart) : [];
}


const saveState = (state) => {
    localStorage.setItem("cart", JSON.stringify(state))
}

export const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        items: loadState(),
    },
    reducers: {
        addToCart: (state, action) => {
            const product = action.payload;
            const existing = state.items.find((item) => item.id === product.id);
            // console.log(product, existing);

            if (existing) {
                existing.qty += 1;
            } else {
                state.items.push({ ...product, qty: 1 })
            }
            toast.success('Product Adeded');
            saveState(state.items)
        },
        increment: (state, action) => {
            const id = action.payload;
            const product = state.items.find((item) => item.id === id);

            if (product) {
                product.qty += 1;
            }
            saveState(state.items)
        },
        decrement: (state, action) => {
            const id = action.payload;
            const product = state.items.find((item) => item.id === id);

            if (product && product.qty > 1) {
                product.qty -= 1;
            } else {
                state.items = state.items.filter((item) => item.id !== id);
            }
            saveState(state.items)
        },
        removeFromCart: (state, action) => {
            const id = action.payload;
            state.items = state.items.filter((item) => item.id !== id);
            toast.warning('Cart Updated')
            saveState(state.items)
        },
        clearCart: (state) => {
            state.items = [];
            saveState(state.items)
        }
    },
})

export const { addToCart, increment, decrement, removeFromCart, clearCart } = cartSlice.actions

export default cartSlice.reducer