
document.addEventListener("DOMContentLoaded", function () {

    // Update the footer year automatically
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetId = this.getAttribute("href");

            if (targetId && targetId.length > 1) {
                const target = document.querySelector(targetId);

                if (target) {
                    event.preventDefault();
                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }
            }
        });
    });

    // Show a message when placeholder buttons are clicked
    document.querySelectorAll("button").forEach(function (button) {
        button.addEventListener("click", function () {
            if (
                !button.type ||
                button.type === "button"
            ) {
                if (
                    button.textContent.trim().toLowerCase().includes("get started") ||
                    button.textContent.trim().toLowerCase().includes("request support")
                ) {
                    alert("Welcome to PowerShare! This feature will be available soon.");
                }
            }
        });
    });

    // Mobile navigation toggle (if these elements exist)
    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".nav-links");

    if (menuButton && navigation) {
        menuButton.addEventListener("click", function () {
            navigation.classList.toggle("active");
        });
    }

});
