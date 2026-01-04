// user.js

// Tableau de 3 utilisateurs simulant la base de données
const users = [
  {
    numCompte:"11111",
    email: "Ahmed@example.com",
    password: "test",
    name: "Ahmed ",
    balance: 12650.00,
    transactions: [
      { type: "-", title: "Achat en ligne", date: "1 Sep 9:29", amount: 120, status: "success" },
      { type: "-", title: "À : Ali", date: "1 Sep 9:29", amount: 2000, status: "failed" },
      { type: "-", title: "Restaurant", date: "1 Sep 9:29", amount: 80, status: "success" }
    ],
    cards: [
      { cardNumber: "C1001", password: "1111", balance: 250.00, transactions: [] },
      { cardNumber: "C1002", password: "2222", balance: 50.00, transactions: [] }
    ]
  },
  {
    numCompte:"22222",
    email: "Ali@example.com",
    password: "abcd",
    name: "Ali ",
    balance: 5600.00,
    transactions: [
      { type: "+", title: "Salaire", date: "5 Sep 12:00", amount: 3000, status: "success" },
      { type: "-", title: "Restaurant", date: "6 Sep 20:10", amount: 25, status: "failed" }
    ],
    cards: [
      { cardNumber: "C2001", password: "3333", balance: 10.00, transactions: [] },
      { cardNumber: "C2002", password: "4444", balance: 5.00, transactions: [] }
    ]
  },
  {
     numCompte:"33333",
    email: "mouna@example.com",
    password: "pass123",
    name: " mouna",
    balance: 8750.50,
    transactions: [
      { type: "+", title: "Virement reçu", date: "2 Sep 10:15", amount: 5000, status: "success" },
      { type: "-", title: "Shopping", date: "3 Sep 16:45", amount: 200, status: "failed" },
      { type: "-", title: "Restaurant", date: "4 Sep 20:00", amount: 150, status: "failed" }
    ],
    cards: [
      { cardNumber: "C3001", password: "5555", balance: 100.00, transactions: [] },
      { cardNumber: "C3002", password: "6666", balance: 0.00, transactions: [] }
    ]
  }
];

function finduser(email, password){
  let user =null; 
  user=users.find(u=>u.email===email && u.password===password);
  return user;
}

function findtransactions(email){
  let user =users.find((u)=>u.email===email);
  return user.transactions;
}

function finduserbyaccount(numCompte){
   return users.find((u)=>u.numCompte===numCompte);
}

export {finduser,findtransactions,finduserbyaccount};