import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Dynamically import ApexCharts to avoid SSR issues
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

interface LineChartProps {
    labels: string[];
    data: number[];
    title?: string;
}

const LineChart = ({ labels, data, title = "Monthly Data Overview" }: LineChartProps) => {
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        // Detect initial theme
        const isDark = document.documentElement.classList.contains('dark') ||
            window.matchMedia('(prefers-color-scheme: dark)').matches;
        setIsDarkMode(isDark);

        // Optional: Listen for theme changes if you use a theme switcher that toggles 'dark' class
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.attributeName === 'class') {
                    setIsDarkMode(document.documentElement.classList.contains('dark'));
                }
            });
        });

        observer.observe(document.documentElement, { attributes: true });

        return () => observer.disconnect();
    }, []);

    const options = {
        chart: {
            id: "basic-line-chart",
            toolbar: {
                show: false,
            },
            zoom: {
                enabled: false,
            },
            background: 'transparent',
            foreColor: isDarkMode ? '#94a3b8' : '#64748b' // slate-400 : slate-500
        },
        theme: {
            mode: (isDarkMode ? 'dark' : 'light') as 'dark' | 'light',
        },
        xaxis: {
            categories: labels,
            axisBorder: {
                show: false
            },
            axisTicks: {
                show: false
            }
        },
        yaxis: {
            labels: {
                formatter: (val: number) => val.toLocaleString()
            }
        },
        stroke: {
            curve: "smooth" as const,
            width: 3,
        },
        colors: ["#3b82f6"], // Modern blue
        grid: {
            borderColor: isDarkMode ? "#334155" : "#f1f1f1", // slate-700 : light gray
            strokeDashArray: 4,
        },
        title: {
            text: title,
            align: "left" as const,
            style: {
                fontSize: "18px",
                color: isDarkMode ? "#f8fafc" : "#1e293b", // slate-50 : slate-800
                fontWeight: 600
            },
        },
        tooltip: {
            theme: isDarkMode ? "dark" : "light",
        },
        markers: {
            size: 4,
            colors: ["#3b82f6"],
            strokeColors: isDarkMode ? "#0f172a" : "#fff",
            strokeWidth: 2,
        }
    };

    const series = [
        {
            name: "Value/Count",
            data: data,
        },
    ];

    return (
        <div className="w-full max-w-2xl mx-auto p-6 bg-white dark:bg-zinc-900 rounded-xl shadow-lg border border-zinc-100 dark:border-zinc-800 transition-colors duration-200">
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
