const refresh = document.querySelector("#refreshBtn");
refresh.addEventListener("click", () => {
  const cpu = 28 + Math.floor(Math.random() * 22);
  const memory = 61 + Math.floor(Math.random() * 16);
  document.querySelector("#cpuValue").innerHTML = `${cpu}<span>%</span>`;
  document.querySelector("#memoryValue").innerHTML = `${memory}<span>%</span>`;
  document.querySelector("#cpuValue").closest(".metric-card").querySelector(".meter i").style.width = `${cpu}%`;
  document.querySelector("#memoryValue").closest(".metric-card").querySelector(".meter i").style.width = `${memory}%`;
  refresh.textContent = "✓ Updated";
  setTimeout(() => refresh.textContent = "↻ Refresh", 1200);
});
document.querySelector("#period").addEventListener("change", (event) => {
  document.querySelector(".chart-panel .muted").textContent =
    `CPU utilization across your environment · ${event.target.value}`;
});
