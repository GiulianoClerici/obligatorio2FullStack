import {
    Chart as ChartJS,
    RadialLinearScale,
    ArcElement,
    Tooltip,
    Legend,
} from 'chart.js';
import { PolarArea } from 'react-chartjs-2';
import { useSelector } from 'react-redux';

ChartJS.register(RadialLinearScale, ArcElement, Tooltip, Legend);

export function Grafica() {

    const reviews = useSelector(state => state.user.reviews);

    const options = {
        scales: {
            r: { // la escala radial del polar area
                ticks: {
                    display: false
                }
            }
        }
    };

    // Contar cuántas reviews hay por tipo de artículo
    const conteoTipos = reviews.reduce((acc, review) => {
        acc[review.tipoArticulo] = (acc[review.tipoArticulo] || 0) + 1;
        return acc;
    }, {});

    // Labels y data para la gráfica
    const labels = Object.keys(conteoTipos);
    const dataValues = Object.values(conteoTipos);

    const colors = [
        'rgba(255, 99, 132, 0.5)',
        'rgba(54, 162, 235, 0.5)',
        'rgba(255, 206, 86, 0.5)',
        'rgba(75, 192, 192, 0.5)',
        'rgba(153, 102, 255, 0.5)',
        'rgba(255, 159, 64, 0.5)',
    ];

    const data = {
        labels,
        datasets: [
            {
                label: 'Cantidad de Reviews:',
                data: dataValues,
                backgroundColor: colors.slice(0, labels.length),
                borderWidth: 1,
            },
        ],
    };

    return <PolarArea data={data} options={options} />;
}

export default Grafica;