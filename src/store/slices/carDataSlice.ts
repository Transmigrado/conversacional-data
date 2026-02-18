import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CarDataStat {
    value: number;
    year: number;
    month: number;
    count: number;
}

interface CarDataState {
    data: CarDataStat[];
    loading: boolean;
    error: string | null;
}

const initialState: CarDataState = {
    data: [],
    loading: false,
    error: null,
};

const carDataSlice = createSlice({
    name: 'carData',
    initialState,
    reducers: {
        fetchCarDataStart: (state: CarDataState) => {
            state.loading = true;
            state.error = null;
        },
        fetchCarDataSuccess: (state: CarDataState, action: PayloadAction<CarDataStat[]>) => {
            state.loading = false;
            state.data = action.payload;
        },
        fetchCarDataFailure: (state: CarDataState, action: PayloadAction<string>) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});

export const { fetchCarDataStart, fetchCarDataSuccess, fetchCarDataFailure } = carDataSlice.actions;
export default carDataSlice.reducer;
