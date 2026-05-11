// SIGNUP
function signup(){
  let email = document.getElementById("email").value;
  let pass = document.getElementById("password").value;
  let confirm = document.getElementById("confirm").value;

  if(!email || !pass){
    alert("Fill all fields");
    return;
  }

  if(pass !== confirm){
    alert("Passwords not match");
    return;
  }

  localStorage.setItem("email", email);
  localStorage.setItem("pass", pass);

  alert("Signup successful");
  window.location.href = "index.html";
}


// LOGIN
function login(){
  let email = document.getElementById("loginEmail").value;
  let pass = document.getElementById("loginPassword").value;

  let savedEmail = localStorage.getItem("email");
  let savedPass = localStorage.getItem("pass");

  if(email === savedEmail && pass === savedPass){
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid login");
  }
}


// ANALYZE
function analyze(){
  let text = document.getElementById("headline").value;

  if(!text){
    alert("Enter headline");
    return;
  }

  let score = 50;
  let reasons = [];

  let t = text.toLowerCase();

  if(t.includes("shocking")) score += 20;
  if(t.includes("you won't believe")) score += 30;
  if(text.includes("!!!")) score += 10;

  score = Math.max(0, Math.min(100, score));

  let result = score > 60 ? "⚠️ Manipulated" : "✅ Normal";

  document.getElementById("score").innerText = "Score: " + score;
  document.getElementById("result").innerText = result;
  document.getElementById("reason").innerText = reasons.join(" | ");
}


// CLEAR
function clearText(){
  document.getElementById("headline").value = "";
  document.getElementById("score").innerText = "";
  document.getElementById("result").innerText = "";
  document.getElementById("reason").innerText = "";
}

// LOGIN
function login(){

let btn = document.getElementById("loginBtn");
btn.classList.add("loading");

let email = document.getElementById("loginEmail").value.trim();
let pass = document.getElementById("loginPassword").value;

document.getElementById("loginEmailError").innerText = "";
document.getElementById("loginPassError").innerText = "";

if(!email){
  document.getElementById("loginEmailError").innerText = "Email required";
  btn.classList.remove("loading");
  return;
}

if(!pass){
  document.getElementById("loginPassError").innerText = "Password required";
  btn.classList.remove("loading");
  return;
}

let savedEmail = localStorage.getItem("email");
let savedPass = localStorage.getItem("pass");

if(email === savedEmail && pass === savedPass){
  window.location.href = "dashboard.html";
}
else{
  document.getElementById("loginPassError").innerText = "Invalid login";
  btn.classList.remove("loading");
}

}


// SIGNUP
function signup(){

let btn = document.getElementById("signupBtn");
btn.classList.add("loading");

let email = document.getElementById("email").value.trim();
let pass = document.getElementById("password").value;
let confirm = document.getElementById("confirm").value;

document.getElementById("emailError").innerText = "";
document.getElementById("passError").innerText = "";
document.getElementById("confirmError").innerText = "";

if(!email){
  document.getElementById("emailError").innerText = "Email required";
  btn.classList.remove("loading");
  return;
}

if(pass.length < 4){
  document.getElementById("passError").innerText = "Min 4 characters";
  btn.classList.remove("loading");
  return;
}

if(pass !== confirm){
  document.getElementById("confirmError").innerText = "Passwords do not match";
  btn.classList.remove("loading");
  return;
}

localStorage.setItem("email", email);
localStorage.setItem("pass", pass);

alert("Account created 🚀");
window.location.href = "index.html";

}


// TOGGLES (same)
function togglePassword(){
let p = document.getElementById("password");
let c = document.getElementById("confirm");
p.type = p.type === "password" ? "text" : "password";
c.type = c.type === "password" ? "text" : "password";
}

function toggleLoginPassword(){
let p = document.getElementById("loginPassword");
p.type = p.type === "password" ? "text" : "password";
}
function signup(){

let email = document.getElementById("email").value.trim();
let pass = document.getElementById("password").value;
let confirm = document.getElementById("confirm").value;

document.getElementById("emailError").innerText = "";
document.getElementById("passError").innerText = "";
document.getElementById("confirmError").innerText = "";

if(!email){
  document.getElementById("emailError").innerText = "Email required";
  return;
}

if(pass.length < 4){
  document.getElementById("passError").innerText = "Minimum 4 characters";
  return;
}

if(pass !== confirm){
  document.getElementById("confirmError").innerText = "Passwords not match";
  return;
}

localStorage.setItem("email", email);
localStorage.setItem("pass", pass);

alert("Account created 🚀");
window.location.href = "index.html";
}