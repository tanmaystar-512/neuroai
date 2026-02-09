// Google Charts Integration
google.charts.load('current', {'packages':['corechart', 'gauge', 'geochart']});

google.charts.setOnLoadCallback(initializeCharts);

function initializeCharts() {
    drawNeuralActivityChart();
    drawCognitiveLoadChart();
    drawSynapseChart();
    drawPredictiveChart();
}

// Neural Activity Patterns Chart
function drawNeuralActivityChart() {
    const data = google.visualization.arrayToDataTable([
        ['Time', 'Neural Activity', 'Cognitive Load', 'Data Processing'],
        ['00:00', 1000, 400, 200],
        ['06:00', 1170, 460, 250],
        ['12:00', 660, 1120, 300],
        ['18:00', 1030, 540, 350],
        ['24:00', 1000, 400, 400]
    ]);

    const options = {
        title: 'Neural Activity Patterns Over Time',
        curveType: 'function',
        legend: { position: 'bottom' },
        backgroundColor: 'transparent',
        titleTextStyle: { color: '#ffffff' },
        legendTextStyle: { color: '#ffffff' },
        hAxis: { textStyle: { color: '#ffffff' } },
        vAxis: { textStyle: { color: '#ffffff' } },
        colors: ['#00ff88', '#ff006e', '#0088ff']
    };

    const chart = new google.visualization.LineChart(document.getElementById('neuralChart'));
    chart.draw(data, options);
}

// Cognitive Load Gauge
function drawCognitiveLoadChart() {
    const data = google.visualization.arrayToDataTable([
        ['Label', 'Value'],
        ['Cognitive Load', 85]
    ]);

    const options = {
        width: 400,
        height: 200,
        redFrom: 90,
        redTo: 100,
        yellowFrom: 75,
        yellowTo: 90,
        minorTicks: 5,
        backgroundColor: 'transparent',
        greenColor: '#00ff88'
    };

    const chart = new google.visualization.Gauge(document.getElementById('cognitiveChart'));
    chart.draw(data, options);

    // Animate gauge
    setInterval(() => {
        data.setValue(0, 1, 40 + Math.round(60 * Math.random()));
        chart.draw(data, options);
    }, 3000);
}

// Synapse Connection Chart
function drawSynapseChart() {
    const data = google.visualization.arrayToDataTable([
        ['Connection Type', 'Strength'],
        ['Excitatory', 65],
        ['Inhibitory', 25],
        ['Modulatory', 10]
    ]);

    const options = {
        title: 'Synapse Connection Types',
        pieHole: 0.4,
        backgroundColor: 'transparent',
        titleTextStyle: { color: '#ffffff' },
        legendTextStyle: { color: '#ffffff' },
        colors: ['#00ff88', '#ff006e', '#0088ff']
    };

    const chart = new google.visualization.PieChart(document.getElementById('synapseChart'));
    chart.draw(data, options);
}

// Predictive Insights Chart
function drawPredictiveChart() {
    const data = google.visualization.arrayToDataTable([
        ['Metric', 'Current', 'Predicted'],
        ['Processing Speed', 85, 95],
        ['Accuracy', 92, 98],
        ['Efficiency', 78, 88],
        ['Neural Density', 65, 85],
        ['Learning Rate', 88, 95]
    ]);

    const options = {
        title: 'Predictive Neural Insights',
        chartArea: { width: '50%' },
        backgroundColor: 'transparent',
        titleTextStyle: { color: '#ffffff' },
        legendTextStyle: { color: '#ffffff' },
        hAxis: { textStyle: { color: '#ffffff' } },
        vAxis: { textStyle: { color: '#ffffff' } },
        colors: ['#00ff88', '#0088ff']
    };

    const chart = new google.visualization.BarChart(document.getElementById('predictiveChart'));
    chart.draw(data, options);
}

// Real-time data simulation
function simulateRealTimeData() {
    // Simulate neural activity
    const neuralData = [];
    for (let i = 0; i < 24; i++) {
        neuralData.push([
            `${i}:00`,
            Math.floor(Math.random() * 1000),
            Math.floor(Math.random() * 500),
            Math.floor(Math.random() * 400)
        ]);
    }
    
    return neuralData;
}

// Update charts with new data
function updateCharts() {
    const newData = simulateRealTimeData();
    
    // Update neural activity chart
    const neuralChartData = google.visualization.arrayToDataTable([
        ['Time', 'Neural Activity', 'Cognitive Load', 'Data Processing'],
        ...newData
    ]);
    
    const neuralChart = new google.visualization.LineChart(document.getElementById('neuralChart'));
    neuralChart.draw(neuralChartData, {
        title: 'Real-Time Neural Activity',
        curveType: 'function',
        legend: { position: 'bottom' },
        backgroundColor: 'transparent',
        colors: ['#00ff88', '#ff006e', '#0088ff']
    });
}

// Auto-update charts every 5 seconds
setInterval(updateCharts, 5000);
