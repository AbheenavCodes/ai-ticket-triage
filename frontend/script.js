// run after page loads
window.onload = function () {
  document.getElementById("submitBtn").onclick = submitTicket;
  loadTickets();
};

async function submitTicket() {
  const message = document.getElementById("message").value;

  try {
    const res = await fetch("http://localhost:5000/tickets/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message })
    });

    const data = await res.json();

    // ✅ show result (will NOT disappear now)
    document.getElementById("result").innerText =
      JSON.stringify(data, null, 2);

    

  } catch (err) {
    console.error(err);
    document.getElementById("result").innerText = "Error occurred";
  }
}

async function loadTickets() {
  const res = await fetch("http://localhost:5000/tickets");
  const data = await res.json();

  const list = document.getElementById("tickets");
  list.innerHTML = "";

  data.forEach(ticket => {
    const li = document.createElement("li");
    li.innerText = `${ticket.message} → ${ticket.category} (${ticket.priority})`;
    list.appendChild(li);

  });
}

    loadTickets();