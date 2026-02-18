import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import carDataReducer from './slices/carDataSlice';
import carDataSaga from './sagas/carDataSaga';

const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
    reducer: {
        carData: carDataReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({ thunk: false }).concat(sagaMiddleware),
});

sagaMiddleware.run(carDataSaga);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
