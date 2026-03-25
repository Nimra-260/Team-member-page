
function filterTeam(role) {
    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        if (role === "all" || card.dataset.role === role) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}



function openModal(card) {
    document.getElementById("modal").style.display = "block";

    document.getElementById("modal-img").src = card.querySelector("img").src;
    document.getElementById("modal-name").innerText = card.querySelector("h3").innerText;
    document.getElementById("modal-role").innerText = card.querySelector("span").innerText;
    document.getElementById("modal-bio").innerText = card.querySelector("p").innerText;
    document.getElementById("modal-linkedin").href =
        card.querySelector(".linkedin").href;
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}



const glow = document.querySelector(".cursor-glow");

if (glow) {
    document.addEventListener("mousemove", (e) => {
        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
    });
} 