import { rechargeCard } from "../Services/recharger.js";

const cardsContainer = document.getElementById("cardsContainer");
const cardPassword = document.getElementById("cardPassword");
const montantInput = document.getElementById("montantPayer");
const rechargerBtn = document.getElementById("recharger");

let user = JSON.parse(sessionStorage.getItem("user"));

if(!user){
    alert("Utilisateur non connecté. Veuillez vous connecter.");
    window.location.href = "/src/View/index.html";
}

function populateCards(){
    if(!user || !user.cards) return;
    cardsContainer.innerHTML = "";
    user.cards.forEach(c => {
        const wrapper = document.createElement("div");
        wrapper.className = "card-item";

        const input = document.createElement("input");
        input.type = "checkbox";
        input.name = "cardCheckbox";
        input.value = c.cardNumber;
        input.id = `card_${c.cardNumber}`;

        input.addEventListener("change", () => {
            if(input.checked){
                document.querySelectorAll('input[name="cardCheckbox"]').forEach(cb => {
                    if(cb !== input) cb.checked = false;
                });
            }
        });

        const label = document.createElement("label");
        label.htmlFor = input.id;
        label.textContent = `${c.cardNumber} (solde: ${c.balance} MAD)`;

        wrapper.appendChild(input);
        wrapper.appendChild(label);
        cardsContainer.appendChild(wrapper);
    });
}

populateCards();

rechargerBtn.addEventListener("click", handleRecharge);

async function handleRecharge(){
    const checked = document.querySelector('input[name="cardCheckbox"]:checked');
    const cardNumber = checked ? checked.value : null;
    const password = cardPassword.value;
    const amount = Number(montantInput.value);

    if(!cardNumber){
        alert("Veuillez sélectionner une carte");
        return;
    }
    if(!password){
        alert("Veuillez entrer le mot de passe de la carte");
        return;
    }
    if(isNaN(amount) || amount <= 0){
        alert("Montant invalide !");
        return;
    }

    try{
        const result = await rechargeCard(user, cardNumber, password, amount);
        alert(result.message);
        user = JSON.parse(sessionStorage.getItem("user"));
        populateCards();
        montantInput.value = "";
        cardPassword.value = ""; 
      window.location.href="../View/dashboard.html";

    }catch(error){
        alert(error);
    }
}
