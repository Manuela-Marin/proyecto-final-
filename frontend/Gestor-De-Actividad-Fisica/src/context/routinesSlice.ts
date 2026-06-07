import {createFetchSlice} from '../hooks/useReduxFetch'
import {fetchRoutines} from '../services/dataService'
import type {Routine} from '../types'

const {slice, thunk} = createFetchSlice<Routine[]>(
    'routines',
    fetchRoutines,
)

export const routinesReducer = slice.reducer
export const fetchRoutinesThunk = thunk
export const resetRoutines = slice.actions.reset