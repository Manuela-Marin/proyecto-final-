import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { fetchEvents, createEvent, updateEvent, deleteEvent } from '../services/dataService'
import type { SportEvent, SportEventCreate } from '../types'

interface EventsState {
    data: SportEvent[]
    loading: boolean
    error: string | null
    submitting: boolean
}

const initialState: EventsState = {
    data: [],
    loading: false,
    error: null,
    submitting: false,
}

export const fetchEventsThunk = createAsyncThunk('events/fetch', async () => {
    return await fetchEvents()
})

export const createEventThunk = createAsyncThunk('events/create', async (event: SportEventCreate) => {
    return await createEvent(event)
})

export const updateEventThunk = createAsyncThunk('events/update', async ({ id, event }: { id: number, event: SportEventCreate }) => {
    return await updateEvent(id, event)
})

export const deleteEventThunk = createAsyncThunk('events/delete', async (id: number) => {
    await deleteEvent(id)
    return id
})

const eventsSlice = createSlice({
    name: 'events',
    initialState,
    reducers: {
        reset: () => initialState,
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchEventsThunk.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(fetchEventsThunk.fulfilled, (state, action) => {
                state.loading = false
                state.data = action.payload
            })
            .addCase(fetchEventsThunk.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message || 'Error al cargar eventos'
            })
            .addCase(createEventThunk.pending, (state) => {
                state.submitting = true
            })
            .addCase(createEventThunk.fulfilled, (state, action: PayloadAction<SportEvent>) => {
                state.submitting = false
                state.data.push(action.payload)
            })
            .addCase(updateEventThunk.fulfilled, (state, action: PayloadAction<SportEvent>) => {
                const index = state.data.findIndex(e => e.id === action.payload.id)
                if (index !== -1) state.data[index] = action.payload
            })
            .addCase(deleteEventThunk.fulfilled, (state, action: PayloadAction<number>) => {
                state.data = state.data.filter(e => e.id !== action.payload)
            })
    },
})

export const eventsReducer = eventsSlice.reducer
export const { reset: resetEvents } = eventsSlice.actions
