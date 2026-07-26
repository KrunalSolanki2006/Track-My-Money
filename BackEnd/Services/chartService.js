import { ChartJSNodeCanvas } from "chartjs-node-canvas";

const width = 700;
const height = 550;

const chartCanvas = new ChartJSNodeCanvas({
    width,
    height,
    backgroundColour: "#FFFFFF",
});

// ===================================================
// Category Doughnut Chart (Primary Blue Palette)
// ===================================================

export const generateCategoryChart = async (categories) => {

    const configuration = {
        type: "doughnut",
        data: {
            labels: (categories || []).map(c => c.category || c.name || "Other"),
            datasets: [
                {
                    data: (categories || []).map(c => c.amount),
                    backgroundColor: [
                        "#2563EB", // Primary Blue
                        "#F97316", // Orange (Food & Dining)
                        "#14B8A6", // Teal (Transportation)
                        "#8B5CF6", // Purple (Entertainment)
                        "#EC4899", // Pink (Shopping)
                        "#EF4444", // Red (Health / Insurance)
                        "#06B6D4", // Cyan (Travel)
                        "#6366F1", // Indigo (Education)
                        "#16A34A"  // Green (Income / Savings)
                    ],
                    borderWidth: 3,
                    borderColor: "#FFFFFF"
                }
            ]
        },
        options: {
            responsive: false,
            cutout: "55%",
            plugins: {
                legend: {
                    display: true,
                    position: "bottom",
                    labels: {
                        boxWidth: 18,
                        boxHeight: 18,
                        padding: 16,
                        usePointStyle: false,
                        font: {
                            size: 22,
                            weight: "bold",
                            family: "Helvetica"
                        },
                        color: "#0F172A"
                    }
                },
                tooltip: {
                    enabled: false
                }
            },
            layout: {
                padding: {
                    top: 10,
                    bottom: 15,
                    left: 10,
                    right: 10
                }
            }
        }
    };

    return await chartCanvas.renderToBuffer(configuration);
};

// ===================================================
// Daily Spending Line Chart
// ===================================================

export const generateDailyTrendChart = async (trend) => {

    const configuration = {
        type: "line",
        data: {
            labels: (trend || []).map(t => t.date),
            datasets: [
                {
                    label: "Daily Spending",
                    data: (trend || []).map(t => t.amount),
                    borderColor: "#2563EB",
                    backgroundColor: "rgba(37,99,235,0.12)",
                    fill: true,
                    tension: 0.35,
                    pointRadius: 4,
                    pointBackgroundColor: "#2563EB"
                }
            ]
        },
        options: {
            responsive: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    }
                },
                y: {
                    beginAtZero: true,
                    grid: {
                        color: "#F1F5F9"
                    }
                }
            }
        }
    };

    return await chartCanvas.renderToBuffer(configuration);
};

// ===================================================
// Monthly Comparison Bar Chart
// ===================================================

export const generateComparisonChart = async (comparison) => {

    const configuration = {
        type: "bar",
        data: {
            labels: [
                "Previous Month",
                "Current Month"
            ],
            datasets: [
                {
                    data: [
                        comparison?.previousMonth || 0,
                        comparison?.currentMonth || 0
                    ],
                    backgroundColor: [
                        "#CBD5E1",
                        "#2563EB"
                    ],
                    borderRadius: 4
                }
            ]
        },
        options: {
            responsive: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: "#F1F5F9"
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    };

    return await chartCanvas.renderToBuffer(configuration);
};