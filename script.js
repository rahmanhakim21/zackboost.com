// Handle fake login (no backend yet)
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      window.location.href = "dashboard.html"; // Redirect to dashboard
    });
  }

  // Handle order submission (dashboard)
  const orderForm = document.querySelector(".order-form form");
  if (orderForm) {
    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const service = document.getElementById("service").value;
      const link = document.getElementById("link").value;
      const quantity = document.getElementById("quantity").value;

      const ordersTable = document.getElementById("ordersTable");
      const newRow = document.createElement("tr");
      newRow.innerHTML = `
        <td>#${Math.floor(Math.random() * 10000)}</td>
        <td>${service}</td>
        <td>${link}</td>
        <td>${quantity}</td>
        <td>Pending</td>
      `;
      ordersTable.appendChild(newRow);

      alert("Order placed successfully!");
      orderForm.reset();
    });
  }
});
