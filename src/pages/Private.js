import { Navigate, Outlet} from 'react-router-dom';
import React from 'react';


const PrivateRoute = () => {
  const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';

  if(isLoggedIn){
    return <Outlet/>
  }
  else{
    return <Navigate to="/login" />
  }
 
};

export default PrivateRoute;
