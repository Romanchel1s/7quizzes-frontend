import { ReactNode } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

import { RootState } from "src/app/store";

type PublicRouteProps = {
  element?: ReactNode;
};

const PublicRoute = ({ element }: PublicRouteProps) => {
  const isAuthorized = useSelector(
    (state: RootState) => state.userReducer.authorized
  );

  return isAuthorized ? <Navigate to="/" replace /> : element;
};

export default PublicRoute;
