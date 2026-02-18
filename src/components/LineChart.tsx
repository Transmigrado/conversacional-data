"use client";

import React from "react";
import dynamic from "next/dynamic";

// Dynamically import ApexCharts to avoid SSR issues
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

interface LineChartProps {
    labels: string[];
    data: number[];
    title?: string;
}

const LineChart = ({ labels, data, title = "Monthly Data Overview" }: LineChartProps) => {
    const options = {
        chart: {
            id: "basic-line-chart",
            toolbar: {
                show: false,
            },
            zoom: {
                enabled: false,
            },
        },
        xaxis: {
            categories: labels,
        },
        stroke: {
            curve: "smooth" as const,
            width: 3,
        },
        colors: ["#3b82f6"], // Modern blue
        grid: {
            borderColor: "#f1f1f1",
        },
        title: {
            text: title,
            align: "left" as const,
            style: {
                fontSize: "18px",
                color: "#374151",
            },
        },
        tooltip: {
            theme: "light",
        },
    };

    const series = [
        {
            name: "Value/Count",
            data: data,
        },
    ];

    return (
        <div className="w-full max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-lg">
            <div className="chart-wrapper">
                <Chart
                    options={options}
                    series={series}
                    type="line"
                    height={350}
                />
            </div>
        </div>
    );
};

export default LineChart;
