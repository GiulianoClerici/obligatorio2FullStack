import React from 'react'
import { useSelector } from "react-redux";

const Porcentaje = () => {
    const contador = useSelector((state) => state.user.contador);
    const esPremium = useSelector((state) => state.user.premium);

    const limite = 10;
    const porcentaje = esPremium ? 100 : Math.min((contador / limite) * 100, 100);



    return (
        <div className="usage-info">
            <p>Documentos creados: {contador}</p>
            <div className="usage-bar">
                <div
                    className="usage-fill"
                    style={{ width: `${porcentaje}%` }}
                />
            </div>
            <p className="usage-percent">{Math.round(porcentaje)}%</p>
            <p className="usage-max">
                {esPremium
                    ? "Máximo: Ilimitado (premium)"
                    : `Máximo: ${limite} reviews (no premium)`}
            </p>
        </div>
    );
};

export default Porcentaje;