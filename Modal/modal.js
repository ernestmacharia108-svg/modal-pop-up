const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const modalOverlay = document.getElementById("modalOverlay");

// Open Modal
openBtn.addEventListener("click", () => {
    modalOverlay.classList.add("open-modal");
});

// Close Modal
closeBtn.addEventListener("click", () => {
    modalOverlay.classList.remove("open-modal");
});

// Close Modal if user clicks outside the container (on the overlay)
window.addEventListener("click", (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.classList.remove("open-modal");
    }
});
