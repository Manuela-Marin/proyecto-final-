import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
    fetchExercises,
    createExercise,
    updateExercise,
    deleteExercise,
} from '../services/dataService'
import type { Exercise, ExerciseCreate } from '../types'

export const exercisesKey = ['exercises'] as const


export function useExercises() {
    return useQuery<Exercise[]>({
        queryKey: exercisesKey,
        queryFn: fetchExercises,
    })
}

export function useCreateExercise() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (exercise: ExerciseCreate) => createExercise(exercise),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: exercisesKey })
        },
    })
}

export function useUpdateExercise() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({ id, exercise }: { id: number; exercise: ExerciseCreate }) =>
            updateExercise(id, exercise),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: exercisesKey })
        },
    })
}

export function useDeleteExercise() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id: number) => deleteExercise(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: exercisesKey })
        },
    })
}
