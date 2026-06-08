import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import api from '../services/api' 
import type { User } from '../types'

interface UsersState {
    data: User[]
    loading: boolean
    error: string | null
}

const initialState: UsersState = {
    data: [],
    loading: false,
    error: null,
}

export const fetchUsersThunk = createAsyncThunk('users/fetch', async () => {
    const response = await api.get<User[]>('/users')
    return response.data
})

export const updateUserRolesThunk = createAsyncThunk(
    'users/updateRoles',
    async ({ userId, roleIds }: { userId: number, roleIds: number[] }) => {
        // El endpoint del backend espera UserCreateDTO o similar para update
        // Según UserRestController.java: @PutMapping("/{id}") con UserCreateDTO
        const response = await api.put<User>(`/users/${userId}`, { roleIds })
        return response.data
    }
)

export const deleteUserThunk = createAsyncThunk('users/delete', async (id: number) => {
    await api.delete(`/users/${id}`)
    return id
})

const usersSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {
        reset: () => initialState,
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchUsersThunk.pending, (state) => {
                state.loading = true
            })
            .addCase(fetchUsersThunk.fulfilled, (state, action) => {
                state.loading = false
                state.data = action.payload
            })
            .addCase(updateUserRolesThunk.fulfilled, (state, action) => {
                const index = state.data.findIndex(u => u.id === action.payload.id)
                if (index !== -1) state.data[index] = action.payload
            })
            .addCase(deleteUserThunk.fulfilled, (state, action) => {
                state.data = state.data.filter(u => u.id !== action.payload)
            })
    },
})

export const usersReducer = usersSlice.reducer
export const { reset: resetUsers } = usersSlice.actions
