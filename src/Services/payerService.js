
function checkUser(user){
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      if(!user) reject('Utilisateur introuvable');
      else resolve(user);
    },500);
  });
}


function checksolde(user, amount){
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      const m = Number(amount);
      if(isNaN(m) || m <= 0) return reject('Montant invalide');
      if(m > Number(user.balance)) return reject('Solde insuffisant');
      resolve(m);
    },500);
  });
}


function updatesolde(user, amount, title){
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      user.balance = Number(user.balance) - Number(amount);
      const tx = {
        type: '-',
        title: title || 'Paiement',
        date: new Date().toLocaleString(),
        amount: Number(amount),
        status: 'success'
      };
      user.transactions.push(tx);
      sessionStorage.setItem('user', JSON.stringify(user));
      resolve('Paiement effectué avec succès');
    },500);
  });
}

async function payer(user, amount, title){
  await checkUser(user);
  const m = await checksolde(user, amount);
  await updatesolde(user, m, title);
  return { success: true, message: `Paiement de ${m} MAD effectué : ${title || 'Paiement'}` };
}

export { payer };
