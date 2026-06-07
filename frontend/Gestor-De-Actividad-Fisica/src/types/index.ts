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

export interface Routine {
    id: number
    name: string
    description: string
    creationDate: string
    isPredefined: boolean
}

export interface SportEvent {
    id: number
    name: string
    description: string
    date: string
    capacity: number
    place: Pick<Place, 'id' | 'name'> | null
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