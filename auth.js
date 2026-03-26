// SIGNUP
function signup() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (!user || !pass) {
    alert("Fill all fields!");
    return;
  }

  localStorage.setItem(user, pass);
  alert("Signup successful!");
}

// LOGIN
function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  const storedPass = localStorage.getItem(user);

  if (storedPass === pass) {
    localStorage.setItem("loggedInUser", user);
    window.location.href = "index.html";
  } else {
    alert("Invalid credentials!");
  }
}