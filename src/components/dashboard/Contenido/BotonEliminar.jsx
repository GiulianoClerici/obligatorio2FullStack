import React from "react";
import api from "../../../data/api";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { setReviews, setContador } from "../../../features/user.slice";

const BotonEliminar = ({ reviewId }) => {
  const dispatch = useDispatch();
  const contadorActual = useSelector((state) => state.user.contador);
  const reviews = useSelector((state) => state.user.reviews);

  const handleEliminar = () => {

    if (!window.confirm("¿Seguro que querés eliminar esta review?")) {
      toast.info("Operación cancelada");
      return;
    }

    
    api.delete(`/v1/review/eliminarReview/${reviewId}`)
      .then((response) => {
        if (response.status === 200) {
          toast.success("Review eliminada");
          const nuevasReviews = reviews.filter(r => r._id !== reviewId);
          dispatch(setReviews(nuevasReviews));
          dispatch(setContador(contadorActual - 1));
        } else {
          toast.error(response.data.message || "No se pudo eliminar");
        }
      })
      .catch((err) => {
        toast.error("Error al eliminar la review");
        console.error(err);
      });
  };

  return <button className="btn-small" onClick={handleEliminar}>Eliminar</button>;
};

export default BotonEliminar;