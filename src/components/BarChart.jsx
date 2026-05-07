import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

// Register chart components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function BarChart() {

  const data = {
    labels: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun"
    ],

    datasets: [
      {
        label: "Student Growth",

        data: [50, 80, 120, 150, 180, 200],

        backgroundColor: "rgba(59,130,246,0.6)",
      }
    ]
  };

  const options = {
    responsive: true,

    plugins: {
      legend: {
        position: "top",
      },

      title: {
        display: true,
        text: "Student Growth Analytics",
      },
    },
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow mt-8">
      <Bar data={data} options={options} />
    </div>
  );
}

export default BarChart;