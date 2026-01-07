const API_URL = "http://localhost:3000";

const tableCard = document.getElementById("tableCard");
const tableBody = document.getElementById("tableBody");
const message = document.getElementById("message");

function searchUser() {
  const id = document.getElementById("searchInput").value.trim();

  if (!id) {
    tableCard.style.display = "none";
    message.textContent = "Please search by User ID to view data";
    message.style.display = "block";
    return;
  }

  fetch(`${API_URL}/users/search/${id}`)
    .then(res => res.json())
    .then(data => {
      if (data.length === 0) {
        tableCard.style.display = "none";
        message.textContent = "No user found with this exact ID";
        message.style.display = "block";
      } else {
        renderTable(data);
      }
    });
}

function renderTable(data) {
  message.style.display = "none";
  tableCard.style.display = "block";
  tableBody.innerHTML = "";

  data.forEach(user => {
    tableBody.innerHTML += `
      <tr>
        <td>${user.ID}</td>
        <td>${user.Name}</td>
        <td>${user.Email}</td>
        <td>${user.Age}</td>
      </tr>
    `;
  });
}
