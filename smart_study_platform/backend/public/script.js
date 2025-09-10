document.getElementById("materialForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const studentId = document.getElementById("studentId").value;
  const email = document.getElementById("email").value;
  const messageEl = document.getElementById("message");
  const materialsEl = document.getElementById("materials");
  const response = await fetch("/api/students/get-materials", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ studentId, email })
});


  messageEl.textContent = "";
  materialsEl.innerHTML = "";

  try {
    const response = await fetch("http://localhost:5000/api/students/get-materials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ studentId, email })
    });
    const data = await response.json();
    if (response.ok) {
      messageEl.textContent = data.message || "Materials sent successfully. Check your email.";
      if (Array.isArray(data.materials)) {
        data.materials.forEach((link) => {
          const li = document.createElement("li");
          const a = document.createElement("a");
          a.href = link;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = link;
          li.appendChild(a);
          materialsEl.appendChild(li);
        });
      }
    } else {
      messageEl.textContent = data.message || "Failed to send materials.";
    }
  } catch (err) {
    messageEl.textContent = "An error occurred while sending materials.";
  }
});
