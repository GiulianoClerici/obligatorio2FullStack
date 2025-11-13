import React from 'react'
import Premium from './UsoAplicacion/Premium'
import Grafica from './UsoAplicacion/Grafica'
import Porcentaje from './UsoAplicacion/Porcentaje'
import GraficaPuntuacion from './UsoAplicacion/GraficaPuntuacion'

const Datos = () => {
    return (
        <aside className="sidebar-right">
            <div className="usage-card">
                <h2>Uso de la app</h2>
                <Porcentaje />
                <Premium />
                <Grafica />
                <GraficaPuntuacion/>
            </div>
        </aside>
    )
}

export default Datos