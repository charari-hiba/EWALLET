
const Loginbtn=document.getElementById("Loginbtn");
const Signinbtn=document.getElementById("Signinbtn");
Loginbtn.addEventListener("click",Handlelogin);
Signinbtn.addEventListener("click",handlesignin);
function Handlelogin(){
    Loginbtn.textContent="loading ..."
    setTimeout(() => {window.location.href="/src/View/login.html";},
     1000);
    
}


function handlesignin(){
Signinbtn.textContent="loading ..."
    setTimeout(() => {window.location.href="/src/View/Sign.html";},
     1000);
}