import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setPremium } from "../../../features/user.slice"; 
import api from "../../../data/api";

const Premium = () => {
  const dispatch = useDispatch();
  const esPremium = useSelector((state) => state.user.premium); 

  const [mostrarConfirmacion, setMostrarConfirmacion] = useState(false);
  const mensaje = esPremium ? "Cambiar a Plan Gratis" : "Cambiar a Premium";


  const confirmar = () => {
    api
      .patch("/v1/usuario/premium")
      .then((response) => {
        if (response.status === 200) {
          dispatch(setPremium(response.data.premium));
          setMostrarConfirmacion(false);
        } else {
          console.log(response.data.message);
        }
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  };

  return (
    <>
      <button className="btn" onClick={() => setMostrarConfirmacion(true)}>
        {mensaje}
      </button>

      {mostrarConfirmacion && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>
              {esPremium
                ? "¿Confirmar cambio a Plan Gratis?"
                : "¿Confirmar cambio a Premium?"}
            </h3>
            <p>
              {esPremium
                ? "Volverás al plan básico con límite de reviews."
                : "Podrás crear reviews ilimitadas."}
            </p>
            <div className="modal-buttons">
              <button onClick={confirmar}>Sí</button>
              <button onClick={() => setMostrarConfirmacion(false)}>
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Premium;