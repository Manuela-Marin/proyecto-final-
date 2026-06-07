import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import MainLayout from '../wrappers/MainLayout'
import HomeView from '../views/HomeView'
import ExercisesView from '../views/ExercisesView'
import RoutinesView from '../views/RoutinesView'
import EventsView from '../views/EventsView'
import ProgressView from '../views/ProgressView'
import ProfileView from '../views/ProfileView'
import NotFoundView from '../views/NotFoundView'
import Login from '../views/Login'

const router = createBrowserRouter([
    {
        path: '/login',
        element: <Login/>,
    },
    {
        path: '/',
        element: <MainLayout/>,
        children: [
            {index: true, element: <HomeView/>},
            {path: 'ejercicios', element: <ExercisesView/>},
            {path: 'rutinas', element: <RoutinesView/>},
            {path: 'eventos', element: <EventsView/>},
            {path: 'progreso', element: <ProgressView/>},
            {path: 'perfil', element: <ProfileView/>},
            {path: '*', element: <NotFoundView/>},
        ],
    },
])

export default function AppRouter() {
    return <RouterProvider router={router}/>
}