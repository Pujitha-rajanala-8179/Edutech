/* EduTech Global JavaScript File */

// Filter technology cards on Home page
function filterHomeCards() {
    const input = document.getElementById("homeSearchInput");
    if (!input) return;
    const query = input.value.toLowerCase().trim();
    document.querySelectorAll(".tech-card").forEach(card => {
        const text = card.innerText.toLowerCase();
        if (query === "" || text.includes(query)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// Toggle technology card details on Home page
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".tech-card").forEach(card => {
        card.addEventListener("click", (e) => {
            if (e.target.classList.contains("learn-btn")) return;

            // Close all other card details
            document.querySelectorAll(".tech-details").forEach(detail => {
                if (detail !== card.querySelector(".tech-details")) {
                    detail.style.display = "none";
                }
            });

            // Toggle clicked card details
            let details = card.querySelector(".tech-details");
            if (details) {
                details.style.display = details.style.display === "block" ? "none" : "block";
            }
        });
    });
});
