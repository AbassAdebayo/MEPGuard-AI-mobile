// Tab switching
function switchTab(tabId, element) {
  document.querySelectorAll(".tab-content").forEach(tab => tab.classList.remove("active"));
  document.getElementById(tabId).classList.add("active");

  document.querySelectorAll(".bottom-nav .nav-item").forEach(item => item.classList.remove("active"));
  element.classList.add("active");
}

// Reports Chart with auto-updating data
if (document.getElementById("usageChart")) {
  const ctx = document.getElementById("usageChart").getContext("2d");
  const usageChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      datasets: [{
        label: "System Usage (%)",
        data: [65, 72, 80, 75, 90, 95],
        borderColor: "#1e88e5",
        backgroundColor: "rgba(30,136,229,0.2)",
        tension: 0.4,
        fill: true,
        pointRadius: 5,
        pointBackgroundColor: "#1e88e5"
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: true } },
      animation: { duration: 800 }
    }
  });

  // Auto update every 3 seconds
  setInterval(() => {
    const newValue = Math.floor(Math.random() * 30) + 70; // 70–100 range
    const nextLabel = `+${usageChart.data.labels.length}`;
    usageChart.data.labels.push(nextLabel);
    usageChart.data.datasets[0].data.push(newValue);

    // Keep only last 8 points
    if (usageChart.data.labels.length > 8) {
      usageChart.data.labels.shift();
      usageChart.data.datasets[0].data.shift();
    }

    usageChart.update();
  }, 3000);
}

// Blinking critical alerts
function startBlinking() {
  const criticalAlerts = document.querySelectorAll(".card.critical");
  setInterval(() => {
    criticalAlerts.forEach(card => {
      card.classList.toggle("blink");
    });
  }, 800);
}

document.addEventListener("DOMContentLoaded", startBlinking);
