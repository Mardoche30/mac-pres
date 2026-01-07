// --- Données locales 
let commandes = JSON.parse(localStorage.getItem("commades")) || [];

const form = document.getElementById("formCommande");
const tbody = document.querySelector("tbody");

// --- Ajout d'une commande
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const client = document.getElementById("client").value;
    const article = document.getElementById("article").value;
    const kilos = parseFloat(document.getElementById("kilos").value);
    const paye = parseFloat(document.getElementById("paye").value);
    const prixTotal = kilos * 1; // Peut être modifié selon le prix du kilo
    const reste = prixTotal - paye;

    commandes.push({ client, article, kilos, paye, reste });
    localStorage.setItem("commandes", JSON.stringify(commandes));

    afficherCommandes();
    form.reset();
});

// --- Affichage des commandes dans le tableau
function afficherCommandes() {
    tbody.innerHTML = "";
    commandes.forEach((cmd, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${cmd.client}</td>
          <td>${cmd.article}</td>
          <td>${cmd.kilos}</td>
          <td>${cmd.paye}$</td>
          <td>${cmd.reste}$</td>
        `;
        row.style.cursor = "pointer";
        row.addEventListener("click", () => {
            afficherConfirmation(index);
        });
        tbody.appendChild(row);
    });
}

// --- Confirmation de suppression
function afficherConfirmation(index) {
    const box = document.getElementById("confirmBox");
    const yes = document.getElementById("confirmYes");
    const no = document.getElementById("confirmNo");

    box.style.display = "flex";

    yes.onclick = () => {
        commandes.splice(index, 1);
        localStorage.setItem("commades", JSON.stringify(commandes));
        afficherCommandes();
        box.style.display = "none";
    };

    no.onclick = () => {
        box.style.display = "none";
    };
}

// --- Mot de passe pour accéder à la page commades
window.addEventListener("DOMContentLoaded", () => {
    const motDePasse = "macpress2025"; // à personnaliser
    const autorise = sessionStorage.getItem("autorise");

    if (!autorise) {
        const essai = prompt("Page protégée.Entrez le mot mot de passe :");
        if (essai === motDePasse) {
            sessionStorage.setItem("autorise", true);
            afficherCommandes();
        } else {
            alert("Mot de passe incorrect !");
            window.location.href = "index.html";
        }
    } else {
        afficherCommandes();
    }
});