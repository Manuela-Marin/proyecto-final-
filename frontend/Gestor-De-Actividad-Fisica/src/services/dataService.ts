import api from './api'
import type {Exercise, Routine, SportEvent, Progress} from '../types'

export async function fetchExercises(): Promise<Exercise[]> {
    const response = await api.get<Exercise[]>('/ejercicios')
    return response.data
}

export async function fetchRoutines(): Promise<Routine[]> {
    const response = await api.get<Routine[]>('/rutinas')
    return response.data
}

export async function fetchEvents(): Promise<SportEvent[]> {
    const response = await api.get<SportEvent[]>('/eventos')
    return response.data
}

export async function fetchProgress(userId?: number): Promise<Progress[]> {
    const url = userId ? `/progress?userId=${userId}` : '/progress'
    const response = await api.get<Progress[]>(url)
    return response.data

}