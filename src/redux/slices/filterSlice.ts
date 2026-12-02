import { createSlice } from '@reduxjs/toolkit';
import { RootState } from '../store';

export type Sort = {
	order: 'desc' | 'asc';
	sortProperty: 'rating' | 'price' | 'title';
};

interface FilterSliceState {
	searchValue: string;
	categoryId: number;
	currentPage: number;
	sortBy: Sort;
}

export const initialState: FilterSliceState = {
	searchValue: '',
	categoryId: 0,
	currentPage: 1,
	sortBy: {
		order: 'desc',
		sortProperty: 'rating',
	},
};

const filterSlice = createSlice({
	name: 'filters',
	initialState,
	reducers: {
		setCategoryId(state, action) {
			state.categoryId = action.payload;
		},
		setSearchValue(state, action) {
			state.searchValue = action.payload;
		},
		setSort(state, action) {
			state.sortBy = action.payload;
		},
		setCurrentPage(state, action) {
			state.currentPage = action.payload;
		},
		setFilters(state, action) {
			state.currentPage = Number(action.payload.currentPage);
			state.sortBy = action.payload.sort;
			state.categoryId = Number(action.payload.categoryId);
		},
	},
});

export const selectorFilters = (state: RootState) => state.filters;

export const selectSort = (state: RootState) => state.filters.sortBy;

export const {
	setCategoryId,
	setSort,
	setCurrentPage,
	setFilters,
	setSearchValue,
} = filterSlice.actions;
export default filterSlice.reducer;
