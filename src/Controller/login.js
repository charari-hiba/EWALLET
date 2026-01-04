import { finduser } from "../Model/Data.js";
const submitbtn=document.getElementById("submitbtn");
const inputemail=document.getElementById("mail");
const passwordinput=document.getElementById("password")
const result =document.getElementById("result");
submitbtn.addEventListener("click", Handlesubmit);
const display=document.getElementById("display");
display.addEventListener("click",displaypass);
function displaypass(){
 let password= passwordinput.value;
 console.log(password);
  passwordinput.type = passwordinput.type === "password" ? "text" : "password";
}

function Handlesubmit(){
    const mail=inputemail.value;
    const password=passwordinput.value;
    result.textContent = "Vérification...";
      result.style.color = "black";
      //simulation d'appel le serveur backend 
  setTimeout(()=>{
  let  user=finduser(mail,password);
      if(user){
        console.log(user);
                result.textContent = "success";
                result.style.color = "green";
                sessionStorage.setItem("user",JSON.stringify(user));
                setTimeout(()=>{
                  window.location.href="/src/View/dashboard.html"
                },1000);
      }
      else{
        result.textContent = "email ou password invalide!!";
                result.style.color = "red";
      }},1000);
}



