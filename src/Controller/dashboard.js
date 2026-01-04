let user = JSON.parse(sessionStorage.getItem("user"));
const welcome_message = document.getElementById("welcome_message");
const balance = document.getElementById("balance");
const transactionsBody = document.querySelector("#transactions tbody");
const filterType = document.getElementById("filterType");
const transfertbtn=document.getElementById("transferer");
welcome_message.textContent = `Bienvenue ${user.name}`;
balance.textContent = `${user.balance} MAD`;
transfertbtn.addEventListener("click",handletransfer);
   //AFFICHAGE TRANSACTIONS
function afficherTransactions(list) {
  transactionsBody.innerHTML = "";

  if (!list || list.length === 0) {
    transactionsBody.innerHTML = `
      <tr>
        <td colspan="4" class="no-transactions">
          Aucune transaction disponible
        </td>
      </tr>
    `;
    return;
  }

  list.forEach(t => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${t.date}</td>
      <td>${t.title}</td>
      <td>
        <span class="badge ${t.type === "-" ? "debit" : "credit"}">
          ${t.type === "-" ? "Débit" : "Crédit"}
        </span>
      </td>
      <td class="${t.type === "-" ? "amount-debit" : "amount-credit"}">
        ${t.type === "-" ? "-" : "+"}${t.amount} MAD
      </td>
    `;

    transactionsBody.appendChild(row);
  });
}
   //FILTRAGE

filterType.addEventListener("change", () => {
  const value = filterType.value;
  if (value === "all") {
    afficherTransactions(user.transactions);
  } else if (value === "credit") {
    const credits = user.transactions.filter(t => t.type === "+");
    afficherTransactions(credits);
  } else if (value === "debit") {
    const debits = user.transactions.filter(t => t.type === "-");
    afficherTransactions(debits);
  }
});
  // AFFICHAGE INITIAL
afficherTransactions(user.transactions);
function handletransfer(){
   setTimeout(()=>{
                  window.location.href="/src/View/Transfer.html"
                },1000);
}


const rechargerBtn = document.getElementById("recharger");
const payerBtn = document.getElementById("payer");


  rechargerBtn.addEventListener("click", ()=>{
    setTimeout(()=>{
      window.location.href = "/src/View/recharger.html";
    },1000);
  });



  payerBtn.addEventListener("click", ()=>{
    setTimeout(()=>{
      window.location.href = "/src/View/Payer.html";
    },1000);
  });
