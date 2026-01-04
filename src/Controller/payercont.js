import { payer } from "../Services/payerService.js";

const titleInput = document.getElementById('paymentTitle');
const amountInput = document.getElementById('paymentAmount');
const payerBtn = document.getElementById('payerBtn');
const messageEl = document.getElementById('message');

let user = JSON.parse(sessionStorage.getItem('user'));
if(!user){
  showMessage('error', 'Utilisateur non connecté.');
  setTimeout(()=>{ window.location.href = '/src/View/index.html'; }, 1000);
}

payerBtn.addEventListener('click', handlePayer);

function showMessage(type, text){
  if(!messageEl) return;
  messageEl.className = `message ${type}`;
  messageEl.textContent = text;
  messageEl.style.display = 'block';
}

function clearMessage(){
  if(!messageEl) return;
  messageEl.style.display = 'none';
  messageEl.textContent = '';
  messageEl.className = 'message';
}

async function handlePayer(){
  clearMessage();
  const title = titleInput.value.trim();
  const amount = Number(amountInput.value);
  if(!title){
    showMessage('error', 'Veuillez entrer un titre/description');
    return;
  }
  if(isNaN(amount) || amount <= 0){
    showMessage('error', 'Montant invalide');
    return;
  }

  try{
    const result = await payer(user, amount, title);
    showMessage('success', result.message);
    user = JSON.parse(sessionStorage.getItem('user'));
    setTimeout(()=>{ window.location.href = '/src/View/dashboard.html'; }, 1000);
  }catch(err){
    showMessage('error', err);
  }
}