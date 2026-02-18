import { call, put, takeLatest } from 'redux-saga/effects';
import { supabase } from '@/lib/supabase';
import { fetchCarDataStart, fetchCarDataSuccess, fetchCarDataFailure } from '../slices/carDataSlice';

function* fetchCarDataSaga() {
    try {
        const { data, error } = yield call(() =>
            supabase
                .from('CarDataStat')
                .select('value, year, month, count')
        );

        if (error) throw error;

        yield put(fetchCarDataSuccess(data || []));
    } catch (error: unknown) {
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        yield put(fetchCarDataFailure(errorMessage));
    }
}

export default function* carDataSaga() {
    yield takeLatest(fetchCarDataStart.type, fetchCarDataSaga);
}
