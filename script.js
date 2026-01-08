function register() {
  let user = document.getElementById("regUser").value;
  let pass = document.getElementById("regPass").value;

  if (user === "" || pass === "") {
    alert("Please fill all fields");
    return;
  }

  localStorage.setItem(user, pass);
  alert("Registration successful");
}

function login() {
  let user = document.getElementById("loginUser").value;
  let pass = document.getElementById("loginPass").value;

  let storedPass = localStorage.getItem(user);

  if (storedPass === pass) {
    alert("Login successful");
  } else {
    alert("Invalid credentials");
  }
}
