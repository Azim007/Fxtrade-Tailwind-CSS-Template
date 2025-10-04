
const ctx = document.getElementById('myChart').getContext('2d');

    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ["Mon 23","Tue 24","Wed 25","Thu 26","Fri 27","Sat 28","Sun 29","Mon 30","Tue 1","Wed 2"],
        datasets: [
          {
            label: 'Line Data',
            data: [280, 180, 160, 220, 210, 300, 160, 200, 190, 280],
            type: 'line',
            borderColor: '#d22a7e',
            borderWidth: 2,
            pointBackgroundColor: '#d22a7e',
            pointRadius: 6,
            fill: false,
            yAxisID: 'y1'
          },
          {
            label: 'Bar Data',
            data: [150, 90, 60, 90, 120, 180, 80, 50, 80, 170],
            backgroundColor: '#3ad6ff',
            borderRadius: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
            ticks: { color: "#3ad6ff" },
            grid: { color: "rgba(255,255,255,0.1)" }
          },
          y1: {
            beginAtZero: true,
            position: 'right',
            ticks: { color: "#f7c948" },
            grid: { drawOnChartArea: false }
          },
          x: {
            ticks: { color: "#fff" },
            grid: { display: false }
          }
        },
        plugins: {
          legend: { display: false }
        }
      }
    });