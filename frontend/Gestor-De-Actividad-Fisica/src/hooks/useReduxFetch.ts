import {useEffect} from "react";
import {useDispatch, useSelector, type TypedUseSelectorHook} from 'react-redux'
import {createAsyncThunk, createSlice, type AsyncThunk,} from '@reduxjs/toolkit'
import type { AppDispatch, RootState } from '../context/store.ts'

export interface FetchState<T extends object> {
    data: T | null
    loading: boolean
    error: string | null
}

type SelectorFn<T extends object> = (state: RootState) => FetchState<T>

export function useReduxFetch<T extends object>(selector: SelectorFn<T>, thunk: AsyncThunk<T, void, object>, deps: unknown[] = [],): FetchState<T> {
    const dispatch = useDispatch<AppDispatch>()
    const state = (useSelector as TypedUseSelectorHook<RootState>)(selector)

    useEffect(() => {
        dispatch(thunk())
    }, [dispatch, thunk, ...deps])
    return state
}

export function createFetchSlice<T extends object>(
    name: string,
    fetchFn: () => Promise<T>,
) {
    const thunk = createAsyncThunk<T, void>(`${name}/fetch`, async () => {
        return await fetchFn()
    },)

    const initialState: FetchState<T> = {
        data: null,
        loading: false,
        error: null,
    }

    const slice = createSlice({
        name,
        initialState,
        reducers: {
            reset: () => initialState,
        },
        extraReducers: (builder) => {
            builder
                .addCase(thunk.pending, (state) => {
                    state.loading = true
                    state.error = null
                })
                .addCase(thunk.fulfilled, (state, action) => {
                    state.loading = false
                    state.data = action.payload as typeof state.data
                    state.error = null
                })
                .addCase(thunk.rejected, (state, action) => {
                    state.loading = false
                    state.error = action.error.message ?? 'Ocurrio un error al cargar los datos.'
                })
        },
    })
    return { slice, thunk, resetAction: slice.actions.reset}
}
