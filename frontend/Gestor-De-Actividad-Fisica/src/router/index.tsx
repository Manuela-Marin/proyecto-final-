import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainLayout from '../wrappers/MainLayout';
import LandingPage from '../views/LandingPage';
import HomeView from '../views/HomeView';
import ExercisesView from '../views/ExercisesView';
import RoutinesView from '../views/RoutinesView';
import EventsView from '../views/EventsView';
import ProgressView from '../views/ProgressView';
import ProfileView from '../views/ProfileView';
import NotFoundView from '../views/NotFoundView';
import Login from '../views/Login';
import Register from '../views/Register';
import ProtectedRoute from '../wrappers/ProtectedRoute';
import AdminUsersView from '../views/AdminUsersView';
import MessagesView from '../views/MessagesView';

const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/register',
    element: <Register />,
  },
  {
    path: '/app',
    element: <MainLayout />,
    children: [
      {
        element: <ProtectedRoute allowedRoles={['USER', 'ADMIN', 'COACH']} />,
        children: [
          { index: true, element: <HomeView /> },
          { path: 'ejercicios', element: <ExercisesView /> },
          { path: 'rutinas', element: <RoutinesView /> },
          { path: 'eventos', element: <EventsView /> },
          { path: 'progreso', element: <ProgressView /> },
          { path: 'mensajeria', element: <MessagesView /> },
          { path: 'perfil', element: <ProfileView /> },
        ],
      },
      {
        element: <ProtectedRoute allowedRoles={['ADMIN']} />,
        children: [
          { path: 'admin/dashboard', element: <AdminUsersView /> },
        ],
      },
    ],
  },
  {
    path: '/unauthorized',
    element: <NotFoundView />,
  },
  {
    path: '*',
    element: <NotFoundView />,
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}