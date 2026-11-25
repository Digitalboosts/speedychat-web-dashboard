import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';
import AuthModal from 'src/components/authModal/authModal';

const ProtectedRoutes = ({ children }) => {
  const isAuth = useSelector((store) => store.AuthReducer.isAuth);
  const [authModalVisible, setAuthModalVisible] = useState(!isAuth);
  //   const is_valid = useSelector((store) => store.AuthReducer.user.is_valid);
  const location = useLocation();

  if (!isAuth && !authModalVisible) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  if (!isAuth) {
    // Not logged in, so redirect to the login page with the return URL
    return (
      <AuthModal
        heading="Login to continue"
        description="Log in or sign up to access premium tools, file chat, AI Assistant, and more"
        isAuth={isAuth}
        visible={authModalVisible}
        onClose={() => setAuthModalVisible(false)}
        setAuthModalVisible={setAuthModalVisible} // Explicitly pass it here
      />
    );
  }

  // Authorized and user is valid, so return child components
  return children;
};

export default ProtectedRoutes;
