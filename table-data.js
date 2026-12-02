fetch("dummy_data.json")
  .then((res) => res.json())
  .then((rows) => {
    const tbody = document.getElementById("table");

    rows.forEach((item) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${item.deviceName}</td>
        <td>${item.ipAddress}</td>
        <td>${item.type}</td>
        <td>${item.location}</td>
        <td>${item.status}</td>
        <td>${item.lastSeen}</td>
      `;
      tbody.appendChild(tr);
    });
  })
  .catch((err) => console.error("Failed to load JSON:", err));

// script template made with ai - modified to suit purpose