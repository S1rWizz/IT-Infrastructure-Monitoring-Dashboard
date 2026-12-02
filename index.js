const searchInput = document.getElementById("search-bar");
const tbody = document.getElementById("table");

function updateSummaryCounts() {
  if (!tbody) return;

  const rows = tbody.querySelectorAll("tr");
  let total = 0;
  let online = 0;
  let offline = 0;
  let warning = 0;

  rows.forEach((row) => {
    const cells = row.querySelectorAll("td");
    if (cells.length < 5) return;

    total++;
    const status = cells[4].textContent.trim().toLowerCase();

    if (status === "online") online++;
    else if (status === "offline") offline++;
    else if (status === "warning") warning++;
  });

  const totalEl = document.querySelector("#total p");
  const onlineEl = document.querySelector("#online p");
  const offlineEl = document.querySelector("#offline p");
  const warningEl = document.querySelector("#warning p");

  if (totalEl) totalEl.textContent = `Total: ${total}`;
  if (onlineEl) onlineEl.textContent = `Online: ${online}`;
  if (offlineEl) offlineEl.textContent = `Offline: ${offline}`;
  if (warningEl) warningEl.textContent = `Warning: ${warning}`;
}

function filterTable() {
  if (!searchInput || !tbody) return;

  const query = searchInput.value.trim().toLowerCase();
  const rows = tbody.querySelectorAll("tr");

  rows.forEach((row) => {
    const rowText = row.textContent.toLowerCase();
    row.style.display = rowText.includes(query) ? "" : "none";
  });
}

function renderRows(rows) {
  if (!tbody) return;
  tbody.innerHTML = "";

  rows.forEach((item) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${item.deviceName ?? ""}</td>
      <td>${item.ipAddress ?? ""}</td>
      <td>${item.type ?? ""}</td>
      <td>${item.location ?? ""}</td>
      <td>${item.status ?? ""}</td>
      <td>${item.lastSeen ?? ""}</td>
    `;
    tbody.appendChild(tr);
  });

  updateSummaryCounts();
  filterTable();
}

fetch("dummy_data.json")
  .then((res) => {
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  })
  .then((rows) => {
    renderRows(rows);
  })
  .catch((err) => console.error("Failed to load JSON:", err));

if (searchInput) {
  searchInput.addEventListener("input", filterTable);
}

//made with AI completely