import { addUser } from "../Model/Data.js";
const nameinput=document.getElementById("fullname");
const passwordinput=document.getElementById("password");
const emailinput=document.getElementById("mail");
const result=document.getElementById("result");

const Signinbtn=document.getElementById("signupbtn");
Signinbtn.addEventListener("click",handlesignin);
function handlesignin(){
    let name=nameinput.value;
    let password=passwordinput.value;
    let email=emailinput.value;
   if( !name || !password || !email ){
     result.textContent = "email ou password invalide!!";
                result.style.color = "red";
                return;
   }
   addUser(name,password,email);
result.textContent = "Successfully added";
                result.style.color = "green";
}


