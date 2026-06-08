import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchProgress, createProgress, updateProgress, deleteProgress } from '../services/dataService'
import type { Progress, ProgressCreate } from '../types'

interface ProgressState {
    data: Progress[]
    loading: boolean
    error: string | null
    submitting: boolean
}

const initialState: ProgressState = {
    data: [],
    loading: false,
    error: null,
    submitting: false,
}

export const fetchProgressThunk = createAsyncThunk('progress/fetch', async (args?: {userId?: number, routineId?: number}) => {
    return await fetchProgress(args?.userId, args?.routineId)
})

export const createProgressThunk = createAsyncThunk('progress/create', async (data: ProgressCreate) => {
    return await createProgress(data)
})

export const updateProgressThunk = createAsyncThunk('progress/update', async ({id, data}: {id: number, data: ProgressCreate}) => {
    return await updateProgress(id, data)
})

export const deleteProgressThunk = createAsyncThunk('progress/delete', async (id: number) => {
    await deleteProgress(id)
    return id
})

const progressSlice = createSlice({
    name: 'progress',
    initialState,
    reducers: {
        reset: () => initialState,
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProgressThunk.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(fetchProgressThunk.fulfilled, (state, action) => {
                state.loading = false
                state.data = action.payload
            })
            .addCase(fetchProgressThunk.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message || 'Error al cargar progreso'
            })
            .addCase(createProgressThunk.pending, (state) => {
                state.submitting = true
            })
            .addCase(createProgressThunk.fulfilled, (state, action) => {
                state.submitting = false
                state.data.unshift(action.payload)
            })
            .addCase(updateProgressThunk.fulfilled, (state, action) => {
                const index = state.data.findIndex(p => p.id === action.payload.id)
                if (index !== -1) state.data[index] = action.payload
            })
            .addCase(deleteProgressThunk.fulfilled, (state, action) => {
                state.data = state.data.filter(p => p.id !== action.payload)
            })
    },
})

export const progressReducer = progressSlice.reducer
export const { reset: resetProgress } = progressSlice.actions
