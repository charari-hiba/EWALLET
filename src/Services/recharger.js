

function checkuser(user){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (!user) {
                reject("Utilisateur introuvable");
            } else {
                resolve(user);
            }
        }, 500);
    });
}


function checkSolde(user, amount){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(Number(amount) <= Number(user.balance)) resolve("Solde suffisant");
            else reject("Solde eWallet insuffisant");
        },500);
    });
}


function checkCard(user,cardNumber){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(!user || !user.cards) return reject("Aucune carte trouvée pour cet utilisateur");
            const card = user.cards.find(c => c.cardNumber === cardNumber);
            if(card) resolve(card); else reject("Carte introuvable");
        },300);
    });
}

function checkCardPassword(card,password){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(card.password === password) resolve("Mot de passe correct");
            else reject("Mot de passe incorrect");
        },300);
    });
}



function updateSoldeForCard(user,card,amount){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(Number(amount) > 0){
                user.balance = Number(user.balance) - Number(amount);
                card.balance = Number(card.balance) + Number(amount);
                resolve("Solde mis à jour pour la carte");
            }else{
                reject("Montant invalide pour la recharge de carte");
            }
        },300);
    });
}

function addTransactionsForCard(user,card,amount){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            const debit = {
                type: "-",
                title: `Recharge carte ${card.cardNumber}`,
                date: new Date().toLocaleString(),
                amount: Number(amount),
                status: "success"
            };
           
            user.transactions.push(debit);
            sessionStorage.setItem("user",JSON.stringify(user));
            resolve("Transaction enregistrée");
        },300);
    });
}


async function rechargeCard(user,cardNumber,password,amount){
    await checkuser(user);
    const card = await checkCard(user,cardNumber);
    await checkCardPassword(card,password);
    await checkSolde(user,amount);
    await updateSoldeForCard(user,card,amount);
    await addTransactionsForCard(user,card,amount);
    return { success: true, message: `Carte ${cardNumber} rechargée de ${amount}` };
}

export{rechargeCard};