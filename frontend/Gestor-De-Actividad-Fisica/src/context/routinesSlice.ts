import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { fetchRoutines, fetchRoutineById, addExerciseToRoutine, updateRoutineExercise, removeExerciseFromRoutine, updateRoutine, deleteRoutine, createRoutine } from '../services/dataService'
import type { Routine, RoutineCreate, WorkoutRoutineRequest } from '../types'

interface RoutinesState {
    data: Routine[]
    currentRoutine: Routine | null
    loading: boolean
    error: string | null
    submitting: boolean
}

const initialState: RoutinesState = {
    data: [],
    currentRoutine: null,
    loading: false,
    error: null,
    submitting: false,
}

export const fetchRoutinesThunk = createAsyncThunk('routines/fetch', async () => {
    return await fetchRoutines()
})

export const fetchRoutineByIdThunk = createAsyncThunk('routines/fetchById', async (id: number) => {
    return await fetchRoutineById(id)
})

export const createRoutineThunk = createAsyncThunk('routines/create', async (routine: RoutineCreate) => {
    return await createRoutine(routine)
})

export const updateRoutineThunk = createAsyncThunk('routines/update', async ({ id, routine }: { id: number, routine: RoutineCreate }) => {
    return await updateRoutine(id, routine)
})
export const deleteRoutineThunk = createAsyncThunk('routines/delete', async (id: number) => {
    await deleteRoutine(id)
    return id
})


export const addExerciseToRoutineThunk = createAsyncThunk(
    'routines/addExercise',
    async ({ routineId, data }: { routineId: number, data: WorkoutRoutineRequest }) => {
        return await addExerciseToRoutine(routineId, data)
    }
)

export const updateRoutineExerciseThunk = createAsyncThunk(
    'routines/updateExercise',
    async ({ routineId, exerciseId, data }: { routineId: number, exerciseId: number, data: WorkoutRoutineRequest }) => {
        return await updateRoutineExercise(routineId, exerciseId, data)
    }
)

export const removeExerciseFromRoutineThunk = createAsyncThunk(
    'routines/removeExercise',
    async ({ routineId, exerciseId }: { routineId: number, exerciseId: number }) => {
        return await removeExerciseFromRoutine(routineId, exerciseId)
    }
)

const routinesSlice = createSlice({
    name: 'routines',
    initialState,
    reducers: {
        reset: () => initialState,
        clearCurrentRoutine: (state) => {
            state.currentRoutine = null
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchRoutinesThunk.pending, (state) => {
                state.loading = true
            })
            .addCase(fetchRoutinesThunk.fulfilled, (state, action) => {
                state.loading = false
                state.data = action.payload
            })
            .addCase(fetchRoutineByIdThunk.fulfilled, (state, action) => {
                state.currentRoutine = action.payload
            })
            // Actualizadores de sub-recursos (todos devuelven la rutina actualizada)
            .addMatcher(
                (action) => action.type.endsWith('/addExercise/fulfilled') || 
                            action.type.endsWith('/updateExercise/fulfilled') || 
                            action.type.endsWith('/removeExercise/fulfilled'),
                (state, action: PayloadAction<Routine>) => {
                    state.currentRoutine = action.payload
                    const index = state.data.findIndex(r => r.id === action.payload.id)
                    if (index !== -1) state.data[index] = action.payload
                }
            )
    },
})

export const routinesReducer = routinesSlice.reducer
export const { reset: resetRoutines, clearCurrentRoutine } = routinesSlice.actions