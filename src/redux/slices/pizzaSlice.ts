import axios from 'axios'; // бібліотека (заінстальована) по запросам на сервер, зручніша заміна fetch
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../store';
import type { Sort } from './filterSlice';

interface FetchPizzasParams {
	currentPage: number;
	sortBy: Sort;
	category: string;
	search: string;
}

type Pizza = {
	id: string;
	title: string;
	types: number[];
	sizes: number[];
	price: number;
	count: number;
	imageUrl: string;
};


export const fetchPizzas = createAsyncThunk<Pizza[], FetchPizzasParams>(
	'pizzas/fetchPizzas Status',
	async params => {
		const { currentPage, sortBy, category, search } = params;

		const { data } = await axios.get(
			`https://6a819e35400f94b23c6f89a1.mockapi.io/items?page=${currentPage}&limit=4&${category}&sortBy=${sortBy.sortProperty}&order=${sortBy.order}&${search}`,
		);

		return data;
	},
);

export enum Status {
	LOADING = 'loading',
	SUCCESS = 'completed',
	ERROR = 'error',
}

interface PizzaSliceState {
	items: Pizza[];
	status: Status;
}

export const initialState: PizzaSliceState = {
	items: [],
	status: Status.LOADING,
};

const pizzaSlice = createSlice({
	name: 'pizzas',
	initialState,
	reducers: {
		setItems(state, action: PayloadAction<Pizza[]>) {
			state.items = action.payload;
		},
	},
	extraReducers: builder => {
		builder
			.addCase(fetchPizzas.pending, state => {
				state.status = Status.LOADING;
				state.items = [];
			})
			.addCase(fetchPizzas.fulfilled, (state, action) => {
				state.items = action.payload;
				state.status = Status.SUCCESS;
			})
			.addCase(fetchPizzas.rejected, state => {
				state.status = Status.ERROR;
				state.items = [];
			});
	},
});
export const selectorPizzaData = (state: RootState) => state.pizzas;

export const { setItems } = pizzaSlice.actions;
export default pizzaSlice.reducer;
