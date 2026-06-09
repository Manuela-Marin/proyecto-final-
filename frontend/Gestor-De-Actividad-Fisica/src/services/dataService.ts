import api from './api'
import type {
    Exercise, 
    Routine, 
    SportEvent, 
    Progress, 
    ExerciseCreate, 
    ExerciseType, 
    WorkoutRoutineRequest,
    ProgressCreate,
    Notification,
    SportEventCreate,
    Place,
    Message,
    MessageCreate,
    RoutineCreate
} from '../types'

// Exercises
export async function fetchExercises(): Promise<Exercise[]> {
    const response = await api.get<Exercise[]>('/ejercicios')
    return response.data
}

export async function fetchExerciseById(id: number): Promise<Exercise> {
    const response = await api.get<Exercise>(`/ejercicios/${id}`)
    return response.data
}

export async function createExercise(exercise: ExerciseCreate): Promise<Exercise> {
    const response = await api.post<Exercise>('/ejercicios', exercise)
    return response.data
}

export async function updateExercise(id: number, exercise: ExerciseCreate): Promise<Exercise> {
    const response = await api.put<Exercise>(`/ejercicios/${id}`, exercise)
    return response.data
}

export async function deleteExercise(id: number): Promise<void> {
    await api.delete(`/ejercicios/${id}`)
}

export async function fetchExerciseTypes(): Promise<ExerciseType[]> {
    const response = await api.get<ExerciseType[]>('/ejercicios/tipos')
    return response.data
}

// Routines
export async function fetchRoutines(): Promise<Routine[]> {
    const response = await api.get<Routine[]>('/rutinas')
    return response.data
}

export async function fetchRoutineById(id: number): Promise<Routine> {
    const response = await api.get<Routine>(`/rutinas/${id}`)
    return response.data
}

export async function createRoutine(routine: RoutineCreate): Promise<Routine> {
    const response = await api.post<Routine>('/rutinas', routine)
    return response.data
}

export async function updateRoutine(id: number, routine: RoutineCreate): Promise<Routine> {
    const response = await api.put<Routine>(`/rutinas/${id}`, routine)
    return response.data
}

export async function deleteRoutine(id: number): Promise<void> {
    await api.delete(`/rutinas/${id}`)
}

export async function addExerciseToRoutine(routineId: number, data: WorkoutRoutineRequest): Promise<Routine> {
    const response = await api.post<Routine>(`/rutinas/${routineId}/ejercicios`, data)
    return response.data
}

export async function updateRoutineExercise(routineId: number, exerciseId: number, data: WorkoutRoutineRequest): Promise<Routine> {
    const response = await api.put<Routine>(`/rutinas/${routineId}/ejercicios/${exerciseId}`, data)
    return response.data
}

export async function removeExerciseFromRoutine(routineId: number, exerciseId: number): Promise<Routine> {
    const response = await api.delete<Routine>(`/rutinas/${routineId}/ejercicios/${exerciseId}`)
    return response.data
}

// Events
export async function fetchEvents(): Promise<SportEvent[]> {
    const response = await api.get<SportEvent[]>('/eventos')
    return response.data
}


export async function createEvent(event: SportEventCreate): Promise<SportEvent> {
    const response = await api.post<SportEvent>('/eventos', event)
    return response.data
}

export async function updateEvent(id: number, event: SportEventCreate): Promise<SportEvent> {
    const response = await api.put<SportEvent>(`/eventos/${id}`, event)
    return response.data
}

export async function deleteEvent(id: number): Promise<void> {
    await api.delete(`/eventos/${id}`)
}

// Places
export async function fetchPlaces(): Promise<Place[]> {
    const response = await api.get<Place[]>('/lugares')
    return response.data
}

// Progress
export async function fetchProgress(userId?: number, routineId?: number): Promise<Progress[]> {
    let url = '/progress'
    const params = new URLSearchParams()
    if (userId) params.append('userId', String(userId))
    if (routineId) params.append('routineId', String(routineId))
    
    const queryString = params.toString()
    if (queryString) url += `?${queryString}`
    
    const response = await api.get<Progress[]>(url)
    return response.data
}

export async function createProgress(data: ProgressCreate): Promise<Progress> {
    const response = await api.post<Progress>('/progress', data)
    return response.data
}

export async function updateProgress(id: number, data: ProgressCreate): Promise<Progress> {
    const response = await api.put<Progress>(`/progress/${id}`, data)
    return response.data
}

export async function deleteProgress(id: number): Promise<void> {
    await api.delete(`/progress/${id}`)
}

// Notifications
export async function fetchNotifications(): Promise<Notification[]> {
    const response = await api.get<Notification[]>('/notifications')
    return response.data
}

export async function fetchUnreadNotifications(): Promise<Notification[]> {
    const response = await api.get<Notification[]>('/notifications/unread')
    return response.data
}

export async function markNotificationAsRead(id: number): Promise<void> {
    await api.patch(`/notifications/${id}/read`)
}

export async function markAllNotificationsAsRead(): Promise<void> {
    await api.patch('/notifications/read-all')
}

// Messages
export async function fetchInbox(): Promise<Message[]> {
    const response = await api.get<Message[]>('/messages/inbox')
    return response.data
}

export async function fetchSentMessages(): Promise<Message[]> {
    const response = await api.get<Message[]>('/messages/sent')
    return response.data
}

export async function fetchConversation(otherUserId: number): Promise<Message[]> {
    const response = await api.get<Message[]>(`/messages/conversation/${otherUserId}`)
    return response.data
}

export async function sendMessage(data: MessageCreate): Promise<Message> {
    const response = await api.post<Message>('/messages', data)
    return response.data
}

export async function deleteMessage(id: number): Promise<void> {
    await api.delete(`/messages/${id}`)
}
