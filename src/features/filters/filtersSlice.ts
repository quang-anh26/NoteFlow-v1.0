import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface FiltersState {
    searchText: string;
    tagFilter: string | null;
    viewMode: 'all' | 'pinned' | 'archived';
}

const initialState: FiltersState = {
    searchText: '',
    tagFilter: null,
    viewMode: 'all',
}

const filtersSlice = createSlice({
    name: 'filters',
    initialState,
    reducers: {
        searchTextChanged: (state, action: PayloadAction<string>) => {
            state.searchText = action.payload
        },
        tagFilterChanged: (state, action: PayloadAction<string | null>) => {
            state.tagFilter = action.payload
        },
        viewModeChanged: (state, action: PayloadAction<'all' | 'pinned' | 'archived'>) => {
            state.viewMode = action.payload
        },
    },
})

export const { searchTextChanged, tagFilterChanged, viewModeChanged } = filtersSlice.actions
export default filtersSlice.reducer