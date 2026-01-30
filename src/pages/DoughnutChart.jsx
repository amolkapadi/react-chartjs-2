import React from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

const DoughnutChart = () => {
  const data = {
    labels: ["React", "Angular", "Vue", "Svelte"],
    datasets: [
      {
        label: "Framework Usage",
        data: [45, 25, 20, 10],
        backgroundColor: [
          "#61dafb",
          "#dd1b16",
          "#41b883",
          "#ff3e00",
        ],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    cutout: "65%", // 🔥 doughnut thickness
    plugins: {
      legend: {
        position: "bottom",
      },
    },
  };

  return (
    <div className="chart-container">
      <Doughnut data={data} options={options} />
    </div>
  );
};

export default DoughnutChart;
