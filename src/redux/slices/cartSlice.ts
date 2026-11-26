import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../store';

export type CartItem = {
	id: string;
	title: string;
	type: string;
	size: number;
	price: number;
	imageUrl: string;
	count: number;
};

interface CartSliceState {
	totalPrice: number;
	items: CartItem[];
}

export const initialState: CartSliceState = {
	totalPrice: 0,
	items: [],
};

const calcTotalPrice = (items: CartItem[]): number =>
	items.reduce<number>((sum, obj) => obj.price * obj.count + sum, 0);

const removeById = (state: CartSliceState, id: string): void => {
	state.items = state.items.filter((obj: CartItem) => obj.id !== id);
	state.totalPrice = calcTotalPrice(state.items);
};

const cartSlice = createSlice({
	name: 'cart',
	initialState,
	reducers: {
		addItem(state, action: PayloadAction<CartItem>) {
			const findItem = state.items.find(obj => obj.id === action.payload.id);

			if (findItem) {
				findItem.count++;
			} else {
				state.items.push({ ...action.payload, count: 1 });
			}
			state.totalPrice = calcTotalPrice(state.items);
		},
		minusItem(state, action) {
			const findItem = state.items.find(obj => obj.id === action.payload);

			if (!findItem) return;

			if (findItem.count > 1) {
				findItem.count--;
				state.totalPrice = calcTotalPrice(state.items);
			} else {
				removeById(state, action.payload);
			}
		},
		removeItems(state, action) {
			removeById(state, action.payload);
		},
		clearItems(state) {
			state.items = [];
			state.totalPrice = 0;
		},
	},
});

export const selectCart = (state: RootState) => state.cart;
export const selectCartItemsById = (id: string) => (state: RootState) =>
	state.cart.items.find(obj => obj.id === id);

export const { addItem, minusItem, removeItems, clearItems } =
	cartSlice.actions;
export default cartSlice.reducer;
