import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CarDataStat {
    value: number;
    year: number;
    month: number;
    count: number;
    tag?: string;
    category?: string;
}

interface CarDataState {
    data: CarDataStat[];
    marks: string[];
    loading: boolean;
    error: string | null;
}

const initialState: CarDataState = {
    data: [],
    marks: [],
    loading: false,
    error: null,
};

const carDataSlice = createSlice({
    name: 'carData',
    initialState,
    reducers: {
        fetchCarDataStart: (state: CarDataState, action: PayloadAction<{ tag?: string } | undefined>) => {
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
        fetchMarksStart: (state: CarDataState) => {
            state.loading = true;
            state.error = null;
        },
        fetchMarksSuccess: (state: CarDataState, action: PayloadAction<string[]>) => {
            state.loading = false;
            state.marks = action.payload;
        },
        fetchMarksFailure: (state: CarDataState, action: PayloadAction<string>) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});

export const {
    fetchCarDataStart,
    fetchCarDataSuccess,
    fetchCarDataFailure,
    fetchMarksStart,
    fetchMarksSuccess,
    fetchMarksFailure
} = carDataSlice.actions;
export default carDataSlice.reducer;
