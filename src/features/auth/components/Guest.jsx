import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../hooks/useAuth';
import Loader from '../../../components/Loader';

const Guest = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <Loader />;
  }

  // Agar user logged-in hai toh home ya dashboard par redirect karein
  if (user) {
    return <Navigate to="/" replace />;
  }

  // Agar children pass kiya hai to wo render hoga, warna Outlet
  return children ? children : <Outlet />;
};

export default Guest;