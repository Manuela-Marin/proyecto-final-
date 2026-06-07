import {createFetchSlice} from '../hooks/useReduxFetch'
import {fetchExercises} from '../services/dataService'
import type {Exercise} from '../types'

const {slice, thunk} = createFetchSlice<Exercise[]>(
    'exercises',
    fetchExercises,
)

export const exercisesReducer = slice.reducer
export const fetchExercisesThunk = thunk
export const resetExercises = slice.actions.reset