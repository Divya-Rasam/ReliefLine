import { useAuth as useAuthContext } from '../context/AuthContext';

export const useAuth = () => {
  const { user, token, login, logout } = useAuthContext();
  
  const isAuthenticated = !!token;
  const isCoordinator = user?.role === 'coordinator';
  const isVolunteer = user?.role === 'volunteer';
  
  return { user, token, login, logout, isAuthenticated, isCoordinator, isVolunteer };
};