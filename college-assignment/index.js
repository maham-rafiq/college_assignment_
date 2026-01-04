// local storage array with object__________________________________
function userRegister(e){
    e.preventDefault();
    let fname = document.getElementById("fname").value.trim();
    console.log(fname);
    let lname = document.getElementById("lname").value.trim();
    console.log(lname);
    let email = document.getElementById("email").value.trim();
    console.log(email);
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value.trim();
    let dateofbirth = document.getElementById("dateOfBirth").value;
      if (!fname) {
    alert("First name is required");
    return;
  }
// ______________________________empty validations___________________________
  if (!lname) {
    alert("Last name is required");
    return;
  }

  if (!email) {
    alert("Email is required");
    return;
  }

  if (!password) {
    alert("Password is required");
    return;
  }

  if (!confirmPassword) {
    alert("Confirm Password is required");
    return;
  }

  if (!dateofbirth) {
    alert("Date of Birth is required");
    return;
  }
  console.log("All fields are filled");
  // __________________________ email validation__________________________________
  if (!email.includes("@") || !email.includes(".")) {
    alert("Invalid email");
    return;
  }
// ______________  password validation____________________________________________
let passUpper = /[A-Z]/.test(password);
let passLower = /[a-z]/.test(password);
let passNumber = /[0-9]/.test(password);
let passSpecial = /[^a-zA-Z0-9]/.test(password);
if(password.length<=6 ){
    alert("invalid your password is less 6");
    return;
    }

    if(!passUpper){
    alert("missing uppercase");
    return;

} 
    if(!passLower) {
        alert("missing lowercase");
        return;

}
    if(!passNumber) {
            alert("missing number");
            return;
    }
        if(!passSpecial) {
                alert("missing special character");
                return;
        }
          if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }
    let birthYear= dateofbirth.substring(0, 4);
    birthYear = Number(birthYear);
    let currentYear= 2026;
    if(currentYear - birthYear< 14){
        alert("age must be 14+")
        return;
    }else {
    console.log("Age is okay");
}
let users = JSON.parse(localStorage.getItem("users")) || [];
let alreadyExist = users.find(usr => usr.email === email);
if(alreadyExist){
    alert("user already exits");
    return;
}

let user = {
    id: Date.now(),
    fname: fname,
    lname: lname,
    email: email,
    password: hashPassword(password),
    dateOfBirth: dateofbirth
  }
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
  alert("Registration Successfully");
  window.location.href = "login.html";
  }
  function hashPassword(password){
    let hash= "";
    for(let i=0; i< password.length; i++){
        hash += password.charCodeAt(i);
    }
    return hash;
}
function togglePassword(inputId, icon) {
    let input = document.getElementById(inputId);

    if (input.type === "password") {
        input.type = "text";
        icon.innerText = "🙈";
    } else {
        input.type = "password";
        icon.innerText = "👁";
    }
}

// __________________________________login___________________________
  function loginUser(e) {
  e.preventDefault();

  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];
  let hashedPass = hashPassword(password);

  let user = users.find(
    u => u.email === email && u.password === hashedPass
  );
  if(!user){
    alert ("user not found");
  }
  if (!user) {
    alert("Invalid email or password");
    return;
  }
  localStorage.setItem("isLogin", "true");
  localStorage.setItem("loginUserId", user.id);

  window.location.href = "dashboard.html";
}
if(window.location.pathname.includes("dashboard")){
    let isLogin = localStorage.getItem("isLogin");
    if(!isLogin){
            window.location.href = "login.html";
    }
        let users = JSON.parse(localStorage.getItem("users")) || [];
        let userId = localStorage.getItem("loginUserId");
        let loginUser = users.find(u => u.id == userId);
        document.getElementById("welcome").innerText =
        "Welcome " + loginUser.fname;
}
if(window.location.pathname.includes("login")|| window.location.pathname.includes("register")){
    if(localStorage.getItem("isLogin")){
        window.location.href= "dashboard.html";
    }
}
function logout() {
  localStorage.removeItem("isLogin");
  localStorage.removeItem("loginUserId");
  window.location.href = "login.html";
}

