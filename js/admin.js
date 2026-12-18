
let users = JSON.parse(localStorage.getItem("users")) || [];
let requests = JSON.parse(localStorage.getItem("assistanceRequests")) || [];
let offers = JSON.parse(localStorage.getItem("creditOffers")) || [];
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];


function saveData() {
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("assistanceRequests", JSON.stringify(requests));
    localStorage.setItem("creditOffers", JSON.stringify(offers));
    localStorage.setItem("transactions", JSON.stringify(transactions));
}


function loadStats() {
    document.getElementById("totalUsers").textContent = users.length;

    document.getElementById("totalRequests").textContent =
        requests.length;

    document.getElementById("totalOffers").textContent =
        offers.length;

    document.getElementById("totalTransactions").textContent =
        transactions.length;
}


function displayUsers(list = users) {
    const table = document.getElementById("usersTable");

    table.innerHTML = "";

    if (list.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="4">No users found.</td>
            </tr>
        `;
        return;
    }

    list.forEach((user, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${user.name || "Unknown"}</td>
            <td>${user.email || "No email"}</td>
            <td>${user.role || user.accountType || "User"}</td>
            <td>
                <button class="admin-btn delete-btn"
                    onclick="deleteUser(${index})">
                    Delete
                </button>
            </td>
        `;

        table.appendChild(row);
    });
}


function searchUsers() {
    const search = document
        .getElementById("userSearch")
        .value.toLowerCase();

    const filteredUsers = users.filter(user =>
        (user.name || "").toLowerCase().includes(search) ||
        (user.email || "").toLowerCase().includes(search)
    );

    displayUsers(filteredUsers);
}


function deleteUser(index) {
    if (!confirm("Are you sure you want to delete this user?")) {
        return;
    }

    users.splice(index, 1);

    saveData();
    loadStats();
    displayUsers();

    alert("User deleted successfully.");
}



function displayRequests() {
    const table = document.getElementById("requestsTable");

    table.innerHTML = "";

    if (requests.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="5">No assistance requests available.</td>
            </tr>
        `;
        return;
    }

    requests.forEach((request, index) => {
        const status = request.status || "Pending";

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${request.name || request.userName || "Unknown"}</td>

            <td>${request.amount || request.credit || 0}</td>

            <td>${request.reason || "Not specified"}</td>

            <td>
                <span class="status ${status.toLowerCase()}">
                    ${status}
                </span>
            </td>

            <td>
                <button class="admin-btn approve-btn"
                    onclick="updateRequest(${index}, 'Approved')">
                    Approve
                </button>

                <button class="admin-btn reject-btn"
                    onclick="updateRequest(${index}, 'Rejected')">
                    Reject
                </button>
            </td>
        `;

        table.appendChild(row);
    });
}



function updateRequest(index, status) {
    requests[index].status = status;

    saveData();
    displayRequests();

    alert("Request " + status.toLowerCase() + " successfully.");
}



function displayOffers() {
    const table = document.getElementById("offersTable");

    table.innerHTML = "";

    if (offers.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="4">No credit offers available.</td>
            </tr>
        `;
        return;
    }

    offers.forEach(offer => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${offer.name || offer.userName || "Unknown"}</td>

            <td>${offer.amount || offer.credit || 0}</td>

            <td>${offer.message || offer.description || "No message"}</td>

            <td>
                <span class="status ${(
                    offer.status || "Pending"
                ).toLowerCase()}">
                    ${offer.status || "Pending"}
                </span>
            </td>
        `;

        table.appendChild(row);
    });
}


function displayTransactions() {
    const table = document.getElementById("transactionsTable");

    table.innerHTML = "";

    if (transactions.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="4">No transactions available.</td>
            </tr>
        `;
        return;
    }

    transactions.forEach(transaction => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${transaction.sender || "Unknown"}</td>

            <td>${transaction.receiver || "Unknown"}</td>

            <td>${transaction.amount || transaction.credit || 0}</td>

            <td>${transaction.date || transaction.createdAt || "N/A"}</td>
        `;

        table.appendChild(row);
    });
}

function logout() {
    if (confirm("Are you sure you want to logout?")) {
        window.location.href = "login.html";
    }
}

function initializeAdminDashboard() {
    loadStats();
    displayUsers();
    displayRequests();
    displayOffers();
    displayTransactions();
}

initializeAdminDashboard();
