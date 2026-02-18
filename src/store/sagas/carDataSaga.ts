import { call, put, takeLatest, all } from 'redux-saga/effects';
import { supabase } from '@/lib/supabase';
import {
    fetchCarDataStart,
    fetchCarDataSuccess,
    fetchCarDataFailure,
    fetchMarksStart,
    fetchMarksSuccess,
    fetchMarksFailure
} from '../slices/carDataSlice';

function* fetchCarDataSaga(action: ReturnType<typeof fetchCarDataStart>) {
    try {
        let query = supabase
            .from('CarDataStat')
            .select('value, year, month, count')
            .eq('year', 2025);

        if (action.payload?.tag) {
            query = query.eq('tag', action.payload.tag);
        }

        const { data, error } = yield call(() => query);

        if (error) throw error;

        yield put(fetchCarDataSuccess(data || []));
    } catch (error: unknown) {
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        yield put(fetchCarDataFailure(errorMessage));
    }
}

function* fetchMarksSaga() {
    try {
        const { data, error } = yield call(() =>
            supabase
                .from('CarDataStat')
                .select('tag')
                .eq('category', 'mark')
                .eq('year', 2025)
        );

        if (error) throw error;

        // Group by tag (extract unique tags)
        const uniqueMarks = Array.from(new Set(data?.map((item: any) => item.tag).filter(Boolean)));
        yield put(fetchMarksSuccess(uniqueMarks as string[]));
    } catch (error: unknown) {
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        yield put(fetchMarksFailure(errorMessage));
    }
}

export default function* carDataSaga() {
    yield all([
        takeLatest(fetchCarDataStart.type, fetchCarDataSaga),
        takeLatest(fetchMarksStart.type, fetchMarksSaga),
    ]);
}
