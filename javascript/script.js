document.getElementById("menuToggle").addEventListener("click", function () {
    const sidebar = document.getElementById("sidebar");
    sidebar.classList.toggle("close");
});

document.getElementById("menuToggleMobile").addEventListener("click", function () {
    const sidebar = document.getElementById("sidebar");
    sidebar.classList.toggle("open");
});

function goToMainPage() {
    window.location.href = "header.html"; 
}
let userInteracted = false;

document.addEventListener("click", () => {
    userInteracted = true;
});

setTimeout(() => {
    if (!userInteracted) {
        window.location.href = "standby.html";

    }
}, 20000);

