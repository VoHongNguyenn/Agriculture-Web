import { Navigate, useLocation } from "react-router-dom";
import ApiService from "./ApiService";

export const ProtectedRoute = ({ element: Component }) => {
  const location = useLocation();

  return ApiService.isAuthenticated() ? (
    Component
  ) : (
    <Navigate to="/loginCustomer" replace state={{ from: location }} />
  );
};

export const AdminRoute = ({ element: Component }) => {
  const location = useLocation();

  return ApiService.isAdmin() ? (
    Component
  ) : (
    <Navigate to="/loginAdmin" replace state={{ from: location }} />
  );
};

export const UserRoute = ({ element: Component }) => {
  const location = useLocation();

  return ApiService.isCustomer() ? (
    Component
  ) : (
    <Navigate to="/loginCustomer" replace state={{ from: location }} />
  );
};
