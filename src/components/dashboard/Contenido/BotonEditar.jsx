import React, { useState } from "react";
import { useForm } from "react-hook-form";
import api from "../../../data/api";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { setReviews } from "../../../features/user.slice";

const BotonEditar = ({ reviewId }) => {
  const dispatch = useDispatch();
  const reviews = useSelector((state) => state.user.reviews);
  const review = reviews.find((r) => r._id === reviewId);

  const [editando, setEditando] = useState(false);

  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    if (!data.contenido.trim()) {
      toast.warning("El contenido no puede estar vacío");
      return;
    }

    api
      .patch(`/v1/review/editarReview/${reviewId}`, data)
      .then((response) => {
        if (response.status === 200) {
          toast.success("Review actualizada");
          const nuevasReviews = reviews.map((r) =>
            r._id === reviewId ? { ...r, contenido: data.contenido, puntuacion: data.puntuacion } : r
          );
          dispatch(setReviews(nuevasReviews));
          setEditando(false);
        } else {
          toast.error(response.data.message || "No se pudo editar");
        }
      })
      .catch((err) => {
        toast.error("Error al editar review");
        console.error(err);
      });
  };

  const cancelarEdicion = () => {
    setEditando(false);
  };

  return (
    <div className="review-actions">
      {editando ? (
        <form onSubmit={handleSubmit(onSubmit)} className="review-edit">
          <label htmlFor="contenido">Contenido:</label>
          <input type="text" id="contenido" className="edit-input" {...register("contenido")} placeholder="Editar review..."
          />

          <div className="edit-controls">
            <label htmlFor="puntuacion">Puntuación:</label>
            <select id="puntuacion" name="puntuacion" className="rating-select"
              {...register("puntuacion")}
            >
              {[...Array(10)].map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>

            <div className="edit-buttons">
              <button type="submit" className="btn-small">
                Guardar
              </button>
              <button type="button" className="btn-small" onClick={cancelarEdicion}>
                Cancelar
              </button>
            </div>
          </div>
        </form>
      ) : (
        <button className="btn-small" onClick={() => setEditando(true)}>
          Editar
        </button>
      )}
    </div>
  );
};

export default BotonEditar;