import {createFetchSlice} from '../hooks/useReduxFetch'
import {fetchProgress} from '../services/dataService'
import type {Progress} from '../types'

const {slice, thunk} = createFetchSlice<Progress[]>(
    'progress',
    fetchProgress,
)

export const progressReducer = slice.reducer
export const fetchProgressThunk = thunk
export const resetProgress = slice.actions.reset