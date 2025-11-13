import { useSelector, useDispatch } from "react-redux";
import { Navigate, Outlet } from "react-router";
import { useEffect, useState } from "react";
import api from "../data/api";
import { desloguear, loguear } from "../features/user.slice";

const ProtectedRoute = () => {
  const [checking, setChecking] = useState(true);
  const isAuth = useSelector((state) => state.user.logged);
  const dispatch = useDispatch();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      dispatch(desloguear());
      setChecking(false);
      return;
    }

  api.post("/v1/auth/validate", { token })
      .then(() => {
        dispatch(loguear(token));
      })
      .catch(() => {
        dispatch(desloguear());
      })
      .finally(() => setChecking(false));
  }, [dispatch]);

  if (checking) return <p>Verificando cuenta</p>;

  if (!isAuth) return <Navigate to="/login" replace />;
  return <Outlet />;
};

export default ProtectedRoute;