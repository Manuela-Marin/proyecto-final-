import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { fetchInbox, fetchSentMessages, fetchConversation, sendMessage, deleteMessage } from '../services/dataService'
import type { Message, MessageCreate } from '../types'

interface MessagesState {
    inbox: Message[]
    sent: Message[]
    activeConversation: Message[]
    loading: boolean
    error: string | null
    submitting: boolean
}

const initialState: MessagesState = {
    inbox: [],
    sent: [],
    activeConversation: [],
    loading: false,
    error: null,
    submitting: false,
}

export const fetchInboxThunk = createAsyncThunk('messages/fetchInbox', async () => {
    return await fetchInbox()
})

export const fetchSentMessagesThunk = createAsyncThunk('messages/fetchSent', async () => {
    return await fetchSentMessages()
})

export const fetchConversationThunk = createAsyncThunk('messages/fetchConversation', async (otherUserId: number) => {
    return await fetchConversation(otherUserId)
})

export const sendMessageThunk = createAsyncThunk('messages/send', async (data: MessageCreate) => {
    return await sendMessage(data)
})

export const deleteMessageThunk = createAsyncThunk('messages/delete', async (id: number) => {
    await deleteMessage(id)
    return id
})

const messagesSlice = createSlice({
    name: 'messages',
    initialState,
    reducers: {
        reset: () => initialState,
        clearActiveConversation: (state) => {
            state.activeConversation = []
        },
        messageReceived: (state, action: PayloadAction<Message>) => {
            const msg = action.payload
            const existsInConversation = state.activeConversation.some(m => m.id === msg.id)
            if (!existsInConversation) {
                state.activeConversation.push(msg)
            }
            const existsInInbox = state.inbox.some(m => m.id === msg.id)
            if (!existsInInbox) {
                state.inbox.unshift(msg)
            }
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchInboxThunk.fulfilled, (state, action) => {
                state.inbox = action.payload
            })
            .addCase(fetchSentMessagesThunk.fulfilled, (state, action) => {
                state.sent = action.payload
            })
            .addCase(fetchConversationThunk.pending, (state) => {
                state.loading = true
            })
            .addCase(fetchConversationThunk.fulfilled, (state, action) => {
                state.loading = false
                state.activeConversation = action.payload
            })
            .addCase(sendMessageThunk.pending, (state) => {
                state.submitting = true
            })
            .addCase(sendMessageThunk.fulfilled, (state, action: PayloadAction<Message>) => {
                state.submitting = false
                state.sent.unshift(action.payload)
                // Si el mensaje es para la conversación activa, añadirlo
                state.activeConversation.push(action.payload)
            })
            .addCase(deleteMessageThunk.fulfilled, (state, action) => {
                state.inbox = state.inbox.filter(m => m.id !== action.payload)
                state.sent = state.sent.filter(m => m.id !== action.payload)
                state.activeConversation = state.activeConversation.filter(m => m.id !== action.payload)
            })
    },
})

export const messagesReducer = messagesSlice.reducer
export const { reset: resetMessages, clearActiveConversation, messageReceived } = messagesSlice.actions
