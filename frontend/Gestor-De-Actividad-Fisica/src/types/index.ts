export interface Exercise {
    id: number
    name: string
    description: string
    duration: number
    difficultyLevel: number
    urlVideo: string
    exerciseType: string
}

export interface Routine {
    id: number
    name: string
    description: string
    creationDate: string
    isPredefined: boolean
    exerciseCount: number
}

export interface SportEvent {
    id: number
    name: string
    description: string
    date: string
    capacity: number
    placeName: string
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
    routineName: string
}

export interface CurrentUser {
    id: number
    name: string
    email: string
}