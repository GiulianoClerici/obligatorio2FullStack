import React from "react";
import { useSelector } from "react-redux";
import {
    Chart as ChartJS,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
} from "chart.js";
import { Radar } from "react-chartjs-2";

ChartJS.register(
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend
);

export function GraficaPuntuacion() {
    const reviews = useSelector((state) => state.user.reviews);

    const options = {
        scales: {
            r: { // r es la escala radial del radar
                ticks: {
                    display: false // oculta los números
                },
                grid: {
                    color: 'rgba(255,255,255,0.1)' // opcional, cambiar color de líneas
                }
            }
        }
    };


    const conteo = Array.from({ length: 10 }, (_, i) => 0);

    reviews.forEach((review) => {
        const puntuacion = review.puntuacion;
        if (puntuacion >= 1 && puntuacion <= 10) {
            conteo[puntuacion - 1] += 1;
        }
    });

    const data = {
        labels: Array.from({ length: 10 }, (_, i) => (i + 1).toString()),
        datasets: [
            {
                label: "Cantidad de reviews por puntuación",
                data: conteo,
                backgroundColor: "rgba(255, 238, 0, 1)",
                borderColor: "rgba(167, 21, 21, 1)",
                borderWidth: 1,
            },
        ],
    };

    return <Radar data={data} options={options} />;
}

export default GraficaPuntuacion;