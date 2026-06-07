import {createFetchSlice} from '../hooks/useReduxFetch'
import {fetchEvents} from '../services/dataService'
import type {SportEvent} from '../types'

const {slice, thunk} = createFetchSlice<SportEvent[]>(
    'events',
    fetchEvents,
)

export const eventsReducer = slice.reducer
export const fetchEventsThunk = thunk
export const resetEvents = slice.actions.reset