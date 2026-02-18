"use client";

import React from "react";
import dynamic from "next/dynamic";

// Dynamically import ApexCharts to avoid SSR issues
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const LineChart = () => {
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
            categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"],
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
            text: "Monthly Data Overview",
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
            name: "Performance",
            data: [30, 40, 35, 50, 49, 60, 70, 91, 125],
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
