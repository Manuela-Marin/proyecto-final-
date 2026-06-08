import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchNotifications, markNotificationAsRead, markAllNotificationsAsRead } from '../services/dataService'
import type { Notification } from '../types'

interface NotificationsState {
    data: Notification[]
    loading: boolean
    error: string | null
}

const initialState: NotificationsState = {
    data: [],
    loading: false,
    error: null,
}

export const fetchNotificationsThunk = createAsyncThunk('notifications/fetch', async () => {
    return await fetchNotifications()
})

export const markAsReadThunk = createAsyncThunk('notifications/markAsRead', async (id: number) => {
    await markNotificationAsRead(id)
    return id
})

export const markAllAsReadThunk = createAsyncThunk('notifications/markAllAsRead', async () => {
    await markAllNotificationsAsRead()
})

const notificationsSlice = createSlice({
    name: 'notifications',
    initialState,
    reducers: {
        reset: () => initialState,
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchNotificationsThunk.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(fetchNotificationsThunk.fulfilled, (state, action) => {
                state.loading = false
                state.data = action.payload
            })
            .addCase(fetchNotificationsThunk.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message || 'Error al cargar notificaciones'
            })
            .addCase(markAsReadThunk.fulfilled, (state, action) => {
                const note = state.data.find(n => n.id === action.payload)
                if (note) note.isRead = true
            })
            .addCase(markAllAsReadThunk.fulfilled, (state) => {
                state.data.forEach(n => n.isRead = true)
            })
    },
})

export const notificationsReducer = notificationsSlice.reducer
export const { reset: resetNotifications } = notificationsSlice.actions
