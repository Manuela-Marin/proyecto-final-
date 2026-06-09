import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { type RootState } from '../context/store';

interface ProtectedRouteProps {
  allowedRoles?: ('ADMIN' | 'COACH' | 'USER')[];
}

const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps) => {
  const { isAuthenticated, role } = useSelector((state: RootState) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  console.warn('PROTECTED ROUTE', {
  path: window.location.pathname,
  isAuthenticated,
  role,
  allowedRoles,
});
  

  if (allowedRoles && (!role || !allowedRoles.includes(role))) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;