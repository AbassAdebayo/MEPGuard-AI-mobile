// Simple chart demo (usage trends)
const canvas = document.getElementById("usageChart");
if (canvas) {
  const ctx = canvas.getContext("2d");

  function drawChart(data) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Set canvas size
    canvas.width = 400;
    canvas.height = 200;

    const max = Math.max(...data);
    const stepX = canvas.width / data.length;

    ctx.beginPath();
    ctx.moveTo(0, canvas.height - (data[0] / max) * canvas.height);

    data.forEach((val, i) => {
      ctx.lineTo(i * stepX, canvas.height - (val / max) * canvas.height);
    });

    ctx.strokeStyle = "#4a6cf7";
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  // Generate random live data
  let usageData = [10, 20, 15, 30, 25, 40];
  drawChart(usageData);

  setInterval(() => {
    usageData.push(Math.floor(Math.random() * 50) + 10);
    if (usageData.length > 10) usageData.shift();
    drawChart(usageData);
  }, 2000);
}
