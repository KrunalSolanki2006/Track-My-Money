import { ChartJSNodeCanvas } from "chartjs-node-canvas";

const width = 900;
const height = 450;

const chartCanvas = new ChartJSNodeCanvas({
    width,
    height,
    backgroundColour: "#FFFFFF",
});

// ===================================================
// Category Doughnut Chart
// ===================================================

export const generateCategoryChart = async (categories) => {

    const configuration = {

        type: "doughnut",

        data: {

            labels: categories.map(c => c.name),

            datasets: [

                {

                    data: categories.map(c => c.amount),

                    backgroundColor: [

                        "#4F46E5",
                        "#06B6D4",
                        "#10B981",
                        "#F59E0B",
                        "#EF4444",
                        "#8B5CF6",
                        "#EC4899",
                        "#14B8A6",
                        "#64748B"

                    ],

                    borderWidth: 2,

                    borderColor: "#FFFFFF"

                }

            ]

        },

        options: {

            responsive: false,

            cutout: "60%",

            plugins: {

                legend: {

                    position: "right",

                    labels: {

                        font: {

                            size: 14

                        }

                    }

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

            labels: trend.map(t => t.date),

            datasets: [

                {

                    label: "Daily Spending",

                    data: trend.map(t => t.amount),

                    borderColor: "#4F46E5",

                    backgroundColor: "rgba(79,70,229,0.15)",

                    fill: true,

                    tension: 0.35,

                    pointRadius: 4,

                    pointBackgroundColor: "#4F46E5"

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

                        color: "#EEEEEE"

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

                "Previous",

                "Current"

            ],

            datasets: [

                {

                    data: [

                        comparison.previousMonth,

                        comparison.currentMonth

                    ],

                    backgroundColor: [

                        "#CBD5E1",

                        "#4F46E5"

                    ]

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

                    beginAtZero: true

                }

            }

        }

    };

    return await chartCanvas.renderToBuffer(configuration);

};