import { createContext, useContext, useState, type ReactNode, } from "react";
import type { CurrentUser } from '../types'

interface AppContextValue {
    user: CurrentUser
    updateUser: (user: CurrentUser) => void
}

const AppContext = createContext<AppContextValue | undefined>(undefined)

const defaultUser: CurrentUser = {
    id: 1,
    name: 'Manuela Marin',
    email: 'manuela@fitapp.com',
    roles: ['USER'],
}

export function AppProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<CurrentUser>(defaultUser)

    const updateUser = (newUser: CurrentUser) => setUser(newUser)

    return (
        <AppContext.Provider value={{
        user, updateUser }}>
            {children}
        </AppContext.Provider>
    )
}

export function useAppContext() {
    const context = useContext(AppContext)
    if (!context) {
        throw new Error('useAppContext debe ser usado dentro de un <AppProvider>')
    }
    return context
}