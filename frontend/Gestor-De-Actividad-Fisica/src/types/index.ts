export interface Exercise {
    id: number
    name: string
    description: string
    duration: number
    difficultyLevel: number
    urlVideo: string
    exerciseType: ExerciseType | null
}

export interface ExerciseType {
    id: number
    name: string
}

export interface ExerciseCreate {
    name: string
    description: string
    duration: number
    difficultyLevel: number
    urlVideo?: string
    exerciseTypeId: number
}

export interface Routine {
    id: number
    name: string
    description: string
    creationDate: string
    isPredefined: boolean
    exercises?: WorkoutRoutine[]
}

export interface RoutineCreate {
    name: string
    description: string
    isPredefined: boolean
}

export interface WorkoutRoutine {
    exercise: Exercise
    repetitions: number
    sets: number
    timeGoal: number
}

export interface WorkoutRoutineRequest {
    exerciseId: number
    repetitions: number
    sets: number
    timeGoal: number
}

export interface SportEvent {
    id: number
    name: string
    description: string
    date: string
    capacity: number
    place: PlaceSummary | null
}

export interface SportEventCreate {
    name: string
    description: string
    date: string
    capacity: number
    placeId: number
}

export interface PlaceSummary {
    id: number
    name: string
}

export interface Place {
    id: number
    name: string
    type: string
    address: string
    capacity: number
}

export interface Progress {
    id: number
    date: string
    repetitions: number
    realTime: number
    effort: number
    notes: string
    routine: Pick<Routine, 'id' | 'name'> | null
    user: Pick<User, 'id' | 'name'> | null
}

export interface ProgressCreate {
    routineId: number
    repetitions: number
    realTime: number
    effort: number
    notes: string
}

export interface Notification {
    id: number
    content: string
    date: string
    isRead: boolean
}

export interface Message {
    id: number
    content: string
    date: string
    sender: UserSummary
    receiver: UserSummary
}

export interface MessageCreate {
    content: string
    receiverId: number
}

export interface UserSummary {
    id: number
    name: string
}

export interface User {
    id: number
    name: string
    email: string
    roles: string[]
}

export interface CurrentUser {
    id: number
    name: string
    email: string
    roles: string[]
}