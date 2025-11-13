import React, { useState } from "react";
import { useSelector } from "react-redux";
import ReviewItem from "./Contenido/ReviewItem";

const Contenido = () => {
  const reviews = useSelector((state) => state.user.reviews || []);
  const [filtro, setFiltro] = useState("todo");

  const ahora = new Date();
  const unaSemanaAtras = new Date(ahora);
  unaSemanaAtras.setDate(ahora.getDate() - 7);

  const unMesAtras = new Date(ahora);
  unMesAtras.setMonth(ahora.getMonth() - 1);

  const reviewsFiltradas = reviews.filter((r) => {
    const fecha = new Date(r.fechaCreacion);
    if (filtro === "semana") return fecha >= unaSemanaAtras;
    if (filtro === "mes") return fecha >= unMesAtras;
    return true;
  });

  return (
    <main className="main-content">
      <div className="reviews-header" style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
        <h2 style={{ flex: "1 1 auto" }}>Mis Reviews</h2>
        <label htmlFor="filterDate" style={{ fontSize: "0.9rem" }}>Filtrar:</label>
        <select id="filterDate" className="rating-select"
          style={{ width: "160px", padding: "4px 8px", fontSize: "0.9rem",
          }} value={filtro} onChange={(e) => setFiltro(e.target.value)} >
          <option value="todo">Histórico</option>
          <option value="mes">Último mes</option>
          <option value="semana">Última semana</option>
        </select>
      </div>

      <div className="reviews-list">
        {reviewsFiltradas.length > 0 ? (
          reviewsFiltradas.map((review) => (
            <ReviewItem key={review._id} review={review} />
          ))
        ) : (
          <p className="no-reviews">No hay reviews en este rango.</p>
        )}
      </div>
    </main>
  );
};

export default Contenido;