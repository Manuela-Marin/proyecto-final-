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

const MockAdminDashboard = () => (
  <div style={{ padding: '2rem' }}>
    <h2>Panel de Administración de Actividad Física</h2>
    <p>Área exclusiva para usuarios con rol de administrador.</p>
  </div>
);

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
          { path: 'perfil', element: <ProfileView /> },
        ],
      },
      {
        element: <ProtectedRoute allowedRoles={['ADMIN']} />,
        children: [
          { path: 'admin/dashboard', element: <MockAdminDashboard /> },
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