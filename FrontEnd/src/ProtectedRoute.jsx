import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, isLoggedIn })
{

   if (isLoggedIn === null)
  { 
    return null;  
  }
 
  if(!isLoggedIn)
  {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;