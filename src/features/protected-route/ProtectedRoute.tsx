import { ReactNode } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

import { RootState } from "src/app/store";

type ProtectedRouteProps = {
  element?: ReactNode;
};

const ProtectedRoute = ({ element }: ProtectedRouteProps) => {
  const isAuthorized = useSelector(
    (state: RootState) => state.userReducer.authorized
  );

  return isAuthorized ? element : <Navigate to="/signin" replace />;
};

export default ProtectedRoute;
