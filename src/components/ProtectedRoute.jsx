import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";   
import Login from "../pages/Login";                     

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useContext(AuthContext);

  if (!isAuthenticated) return <Login />;

  return children;
};

export default ProtectedRoute;
