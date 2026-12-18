
document.addEventListener("DOMContentLoaded", () => {

    // ============================
    // DASHBOARD INITIALIZATION
    // ============================

    const year = document.getElementById("dashboardYear");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    const currentDate = document.getElementById("currentDate");

    if (currentDate) {
        currentDate.textContent = new Date().toLocaleDateString(
            "en-KE",
            {
                weekday: "short",
                day: "numeric",
                month: "long",
                year: "numeric"
            }
        );
    }


    // ============================
    // MOBILE SIDEBAR
    // ============================

    const sidebar = document.getElementById("dashboardSidebar");
    const sidebarToggle = document.getElementById("sidebarToggle");

    if (sidebarToggle && sidebar) {

        sidebarToggle.addEventListener("click", () => {

            sidebar.classList.toggle("open");

        });

        sidebar.querySelectorAll(".sidebar-link").forEach(link => {

            link.addEventListener("click", () => {
                sidebar.classList.remove("open");
            });

        });

    }


    // ============================
    // MODAL CONTROLS
    // ============================

    const supportModal = document.getElementById("supportModal");
    const shareModal = document.getElementById("shareModal");

    const requestSupportBtn = document.getElementById("requestSupportBtn");

    const closeModal = document.getElementById("closeModal");
    const closeShareModal = document.getElementById("closeShareModal");

    const shareCreditLinks = document.querySelectorAll(
        'a[href="#shareCredit"]'
    );

    const requestSupportLinks = document.querySelectorAll(
        'a[href="#requestSupport"]'
    );


    function openModal(modal) {

        if (modal) {
            modal.classList.add("active");
        }

    }


    function closeModalWindow(modal) {

        if (modal) {
            modal.classList.remove("active");
        }

    }


    if (requestSupportBtn) {

        requestSupportBtn.addEventListener("click", () => {

            openModal(supportModal);

        });

    }


    requestSupportLinks.forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();

            openModal(supportModal);

        });

    });


    shareCreditLinks.forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();

            openModal(shareModal);

        });

    });


    if (closeModal) {

        closeModal.addEventListener("click", () => {

            closeModalWindow(supportModal);

        });

    }


    if (closeShareModal) {

        closeShareModal.addEventListener("click", () => {

            closeModalWindow(shareModal);

        });

    }


    [supportModal, shareModal].forEach(modal => {

        if (!modal) return;

        modal.addEventListener("click", event => {

            if (event.target === modal) {

                closeModalWindow(modal);

            }

        });

    });


    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeModalWindow(supportModal);
            closeModalWindow(shareModal);

        }

    });


    // ============================
    // DASHBOARD DEMO DATA
    // ============================

    let activityCount = 0;
    let requestCount = 0;
    let sharedAmount = 0;
    let pendingCount = 0;

    const activities = [];
    const transactions = [];


    function updateStats() {

        document.getElementById("creditActivity").textContent =
            activityCount;

        document.getElementById("supportRequests").textContent =
            requestCount;

        document.getElementById("creditShared").textContent =
            "KSh " + sharedAmount.toLocaleString("en-KE");

        document.getElementById("pendingRequests").textContent =
            pendingCount;

    }


    function renderActivity() {

        const activityList = document.getElementById("activityList");

        if (!activityList) return;

        if (activities.length === 0) {

            activityList.innerHTML = `
                <div class="empty-state">
                    <span class="empty-icon">📋</span>
                    <h3>No activity yet</h3>
                    <p>Your assistance and sharing records will appear here.</p>
                </div>
            `;

            return;

        }

        activityList.innerHTML = activities.map(item => `

            <div class="activity-item"
                style="display:flex; gap:15px; padding:15px 0; border-bottom:1px solid #e5eaf2;">

                <div style="font-size:1.4rem;">
                    ${item.icon}
                </div>

                <div style="flex:1;">

                    <strong style="font-size:0.9rem;">
                        ${item.title}
                    </strong>

                    <p style="font-size:0.8rem; color:#64748b; margin:7px 0;">
                        ${item.description}
                    </p>

                    <small style="color:#94a3b8;">
                        ${item.date}
                    </small>

                </div>

            </div>

        `).join("");

    }


    function renderTransactions() {

        const table = document.getElementById("transactionTable");

        if (!table) return;

        if (transactions.length === 0) {

            table.innerHTML = `
                <tr>
                    <td colspan="5" class="table-empty">
                        No transactions recorded yet.
                    </td>
                </tr>
            `;

            return;

        }

        table.innerHTML = transactions.map(item => `

            <tr>

                <td>
                    ${item.id}
                </td>

                <td>
                    ${item.type}
                </td>

                <td>
                    KSh ${item.amount.toLocaleString("en-KE")}
                </td>

                <td>
                    ${item.date}
                </td>

                <td>
                    <span class="transaction-status status-pending">
                        Pending
                    </span>
                </td>

            </tr>

        `).join("");

    }


    function getDate() {

        return new Date().toLocaleDateString(
            "en-KE",
            {
                day: "numeric",
                month: "short",
                year: "numeric"
            }
        );

    }


    // ============================
    // EMERGENCY SUPPORT REQUEST
    // ============================

    const supportForm = document.getElementById("supportForm");

    if (supportForm) {

        supportForm.addEventListener("submit", event => {

            event.preventDefault();

            const meterNumber =
                document.getElementById("meterNumber").value.trim();

            const amount =
                Number(document.getElementById("supportAmount").value);

            const reason =
                document.getElementById("supportReason").value.trim();

            const message =
                document.getElementById("supportMessage");

            message.className = "form-message";

            if (!meterNumber || !reason || amount < 10 || amount > 5000) {

                message.textContent =
                    "Please provide valid request details.";

                message.classList.add("error");

                return;

            }

            requestCount++;
            pendingCount++;
            activityCount++;

            const date = getDate();

            activities.unshift({

                icon: "🆘",

                title: "Emergency Support Request",

                description: "KSh " + amount +
                    " assistance requested. Status: Pending.",

                date: date

            });


            transactions.unshift({

                id: "PS-" + Date.now(),

                type: "Support Request",

                amount: amount,

                date: date

            });


            updateStats();
            renderActivity();
            renderTransactions();

            message.textContent =
                "Demo request recorded successfully. No actual electricity credit has been transferred.";

            message.classList.add("success");

            supportForm.reset();

            setTimeout(() => {

                closeModalWindow(supportModal);

                message.textContent = "";

            }, 2500);

        });

    }


    // ============================
    // SHARE CREDIT
    // ============================

    const shareForm = document.getElementById("shareForm");

    if (shareForm) {

        shareForm.addEventListener("submit", event => {

            event.preventDefault();

            const recipient =
                document.getElementById("recipientEmail").value.trim();

            const amount =
                Number(document.getElementById("shareAmount").value);

            const message =
                document.getElementById("shareFeedback");

            message.className = "form-message";

            if (!recipient || amount < 10 || amount > 5000) {

                message.textContent =
                    "Please enter valid recipient details and an amount.";

                message.classList.add("error");

                return;

            }

            activityCount++;
            sharedAmount += amount;
            pendingCount++;

            const date = getDate();

            activities.unshift({

                icon: "⚡",

                title: "Credit Assistance Offer",

                description: "KSh " + amount +
                    " offered to " + recipient + ". Status: Pending.",

                date: date

            });


            transactions.unshift({

                id: "PS-" + Date.now(),

                type: "Credit Offer",

                amount: amount,

                date: date

            });


            updateStats();
            renderActivity();
            renderTransactions();

            message.textContent =
                "Demo offer recorded. No actual electricity credit has been transferred.";

            message.classList.add("success");

            shareForm.reset();

            setTimeout(() => {

                closeModalWindow(shareModal);

                message.textContent = "";

            }, 2500);

        });

    }


    // ============================
    // CSV EXPORT
    // ============================

    const exportBtn = document.getElementById("exportBtn");

    if (exportBtn) {

        exportBtn.addEventListener("click", () => {

            if (transactions.length === 0) {

                alert("No transaction records available to export.");

                return;

            }

            const rows = [

                ["Transaction ID", "Type", "Amount (KSh)", "Date", "Status"],

                ...transactions.map(item => [

                    item.id,
                    item.type,
                    item.amount,
                    item.date,
                    "Pending"

                ])

            ];


            const csv = rows.map(row =>

                row.map(value =>

                    '"' + String(value).replace(/"/g, '""') + '"'

                ).join(",")

            ).join("\n");


            const blob = new Blob(

                [csv],

                { type: "text/csv;charset=utf-8;" }

            );


            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = url;

            link.download = "powershare-transactions.csv";

            link.click();

            URL.revokeObjectURL(url);

        });

    }


    // ============================
    // PROFILE EDITING
    // ============================

    const editProfileBtn =
        document.getElementById("editProfileBtn");

    if (editProfileBtn) {

        editProfileBtn.addEventListener("click", () => {

            const currentName =
                document.getElementById("profileFullName").textContent;

            const newName = prompt(
                "Enter your full name:",
                currentName
            );

            if (!newName || !newName.trim()) return;

            const cleanName = newName.trim();

            document.getElementById("profileFullName").textContent =
                cleanName;

            document.getElementById("userName").textContent =
                cleanName;

            document.getElementById("welcomeName").textContent =
                cleanName.split(" ")[0];

            const initials = cleanName
                .split(" ")
                .filter(Boolean)
                .slice(0, 2)
                .map(part => part[0].toUpperCase())
                .join("");

            document.querySelectorAll(".profile-avatar").forEach(avatar => {

                avatar.textContent = initials;

            });

        });

    }

    const notificationBtn =
        document.getElementById("notificationBtn");

    const notificationsToggle =
        document.getElementById("notificationsToggle");

    if (notificationBtn) {

        notificationBtn.addEventListener("click", () => {

            if (notificationsToggle && !notificationsToggle.checked) {

                alert("Dashboard notifications are disabled.");

            } else {

                alert("You have no new notifications.");

            }

        });

    }


    const logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {

        logoutBtn.addEventListener("click", event => {

            event.preventDefault();

            const confirmLogout = confirm(
                "Are you sure you want to leave PowerShare?"
            );

            if (confirmLogout) {

                window.location.href = "index.html";

            }

        });

    }


    // INITIAL RENDER

    updateStats();
    renderActivity();
    renderTransactions();

});
