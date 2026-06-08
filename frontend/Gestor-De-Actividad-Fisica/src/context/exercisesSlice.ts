import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { fetchExercises, createExercise, updateExercise, deleteExercise } from '../services/dataService'
import type { Exercise, ExerciseCreate } from '../types'

interface ExercisesState {
    data: Exercise[]
    loading: boolean
    error: string | null
    submitting: boolean
}

const initialState: ExercisesState = {
    data: [],
    loading: false,
    error: null,
    submitting: false,
}

export const fetchExercisesThunk = createAsyncThunk('exercises/fetch', async () => {
    return await fetchExercises()
})

export const createExerciseThunk = createAsyncThunk('exercises/create', async (exercise: ExerciseCreate) => {
    return await createExercise(exercise)
})

export const updateExerciseThunk = createAsyncThunk('exercises/update', async ({ id, exercise }: { id: number, exercise: ExerciseCreate }) => {
    return await updateExercise(id, exercise)
})

export const deleteExerciseThunk = createAsyncThunk('exercises/delete', async (id: number) => {
    await deleteExercise(id)
    return id
})

const exercisesSlice = createSlice({
    name: 'exercises',
    initialState,
    reducers: {
        reset: () => initialState,
    },
    extraReducers: (builder) => {
        builder
            // Fetch
            .addCase(fetchExercisesThunk.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(fetchExercisesThunk.fulfilled, (state, action: PayloadAction<Exercise[]>) => {
                state.loading = false
                state.data = action.payload
            })
            .addCase(fetchExercisesThunk.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message || 'Error al cargar ejercicios'
            })
            // Create
            .addCase(createExerciseThunk.pending, (state) => {
                state.submitting = true
            })
            .addCase(createExerciseThunk.fulfilled, (state, action: PayloadAction<Exercise>) => {
                state.submitting = false
                state.data.push(action.payload)
            })
            .addCase(createExerciseThunk.rejected, (state, action) => {
                state.submitting = false
                state.error = action.error.message || 'Error al crear ejercicio'
            })
            // Update
            .addCase(updateExerciseThunk.fulfilled, (state, action: PayloadAction<Exercise>) => {
                const index = state.data.findIndex(e => e.id === action.payload.id)
                if (index !== -1) state.data[index] = action.payload
            })
            // Delete
            .addCase(deleteExerciseThunk.fulfilled, (state, action: PayloadAction<number>) => {
                state.data = state.data.filter(e => e.id !== action.payload)
            })
    },
})

export const exercisesReducer = exercisesSlice.reducer
export const { reset: resetExercises } = exercisesSlice.actions
