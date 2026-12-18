
document.addEventListener("DOMContentLoaded", function () {

    const notificationList = document.getElementById("notificationList");

    const totalNotifications = document.getElementById("totalNotifications");
    const unreadNotifications = document.getElementById("unreadNotifications");
    const readNotifications = document.getElementById("readNotifications");

    const markAllReadBtn = document.getElementById("markAllReadBtn");
    const clearNotificationsBtn = document.getElementById("clearNotificationsBtn");

    const filterButtons = document.querySelectorAll("[data-filter]");

   
    let notifications =
        JSON.parse(localStorage.getItem("notifications")) || [];

    let currentFilter = "all";


    function saveNotifications() {
        localStorage.setItem(
            "notifications",
            JSON.stringify(notifications)
        );
    }


    function updateStats() {

        const total = notifications.length;

        const unread = notifications.filter(
            notification => !notification.read
        ).length;

        const read = total - unread;

        totalNotifications.textContent = total;
        unreadNotifications.textContent = unread;
        readNotifications.textContent = read;
    }


    function displayNotifications() {

        notificationList.innerHTML = "";

        let filteredNotifications = notifications;

        if (currentFilter === "unread") {
            filteredNotifications = notifications.filter(
                notification => !notification.read
            );
        }

        else if (currentFilter === "emergency") {
            filteredNotifications = notifications.filter(
                notification => notification.type === "emergency"
            );
        }

        else if (currentFilter === "credit") {
            filteredNotifications = notifications.filter(
                notification => notification.type === "credit"
            );
        }

        else if (currentFilter === "transaction") {
            filteredNotifications = notifications.filter(
                notification => notification.type === "transaction"
            );
        }


        if (filteredNotifications.length === 0) {

            const emptyMessage = document.createElement("div");
            emptyMessage.className = "empty-state";

            const message = document.createElement("p");
            message.textContent = "No notifications found.";

            emptyMessage.appendChild(message);
            notificationList.appendChild(emptyMessage);

            updateStats();
            return;
        }


      
        filteredNotifications.forEach(function (notification) {

            const card = document.createElement("div");

            card.className = "notification-card";

            if (!notification.read) {
                card.classList.add("unread");
            }

            const icon = document.createElement("div");
            icon.className = "notification-icon";

            if (notification.type === "emergency") {
                icon.textContent = "🚨";
            }

            else if (notification.type === "credit") {
                icon.textContent = "⚡";
            }

            else if (notification.type === "transaction") {
                icon.textContent = "💳";
            }

            else {
                icon.textContent = "🔔";
            }


            const content = document.createElement("div");
            content.className = "notification-content";

            const title = document.createElement("h3");
            title.textContent = notification.title || "Notification";

            const message = document.createElement("p");
            message.textContent = notification.message || "";

            const date = document.createElement("small");
            date.textContent = notification.date || "Recently";


            content.appendChild(title);
            content.appendChild(message);
            content.appendChild(date);


            if (!notification.read) {

                const dot = document.createElement("span");
                dot.className = "notification-dot";
                dot.textContent = "New";

                content.appendChild(dot);
            }


            card.appendChild(icon);
            card.appendChild(content);

            card.addEventListener("click", function () {

                notification.read = true;

                saveNotifications();
                displayNotifications();

            });


            notificationList.appendChild(card);

        });


        updateStats();

    }

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            currentFilter = button.dataset.filter;

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            displayNotifications();

        });

    });


    markAllReadBtn.addEventListener("click", function () {

        notifications.forEach(function (notification) {
            notification.read = true;
        });

        saveNotifications();
        displayNotifications();

    });


    // Clear all notifications
    clearNotificationsBtn.addEventListener("click", function () {

        const confirmClear = confirm(
            "Are you sure you want to clear all notifications?"
        );

        if (confirmClear) {

            notifications = [];

            saveNotifications();
            displayNotifications();

        }

    });


    window.addNotification = function (title, message, type) {

        const newNotification = {
            id: Date.now(),
            title: title,
            message: message,
            type: type,
            date: new Date().toLocaleString(),
            read: false
        };

        notifications.unshift(newNotification);

        saveNotifications();
        displayNotifications();

    };


    displayNotifications();

});
