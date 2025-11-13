import React from "react";
import BotonEliminar from "./BotonEliminar";
import BotonEditar from "./BotonEditar";

const ReviewItem = ({ review }) => {
  const { _id, contenido, puntuacion, articulo, tipoArticulo, username, fechaCreacion } = review;

  return (
    <div className="review-item">
      <div className="review-text">
        <h3>{articulo} <span className="tipo-articulo">({tipoArticulo})</span></h3>
        <p><strong>Comentario:</strong>{contenido}</p>
        <p><strong>Puntuación:</strong> {puntuacion}</p>
        <p><strong>Usuario:</strong> {username}</p>
        <p className="fecha-review">
          <strong>Fecha:</strong> {new Date(fechaCreacion).toLocaleString("es-ES", {
            day: "2-digit",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>

      <div className="review-actions">
        <BotonEditar reviewId={_id} />
        <BotonEliminar reviewId={_id} />
      </div>
    </div>
  );
};

export default ReviewItem;