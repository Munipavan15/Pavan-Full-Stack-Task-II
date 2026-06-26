// Basic JavaScript for login, registration, and password toggle

function getStoredUsers() {
  var storedUsers = localStorage.getItem("users");

  if (storedUsers != null) {
    return JSON.parse(storedUsers);
  }

  return [];
}

function showMessage(element, color, message) {
  element.style.color = color;
  element.innerHTML = message;
}

var registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var mobile = document.getElementById("mobile").value.trim();
    var password = document.getElementById("password").value;
    var confirmPassword = document.getElementById("confirmPassword").value;
    var message = document.getElementById("registerMessage");

    if (!name || !email || !mobile || !password || !confirmPassword) {
      showMessage(message, "red", "Please fill all fields.");
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      showMessage(message, "red", "Enter a valid email.");
      return;
    }
    if (mobile.length !== 10 || isNaN(mobile)) {
      showMessage(message, "red", "Enter a valid 10-digit mobile number.");
      return;
    }
    if (password.length < 6) {
      showMessage(message, "red", "Password should be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      showMessage(message, "red", "Passwords do not match.");
      return;
    }

    var users = getStoredUsers();
    if (users.some(function (user) { return user.email === email; })) {
      showMessage(message, "red", "Email already registered.");
      return;
    }

    var selectedRole = document.querySelector('input[name="role"]:checked');
    var role = "User";

    if (selectedRole) {
      role = selectedRole.value;
    }

    users.push({
      name: name,
      email: email,
      mobile: mobile,
      password: password,
      role: role
    });

    localStorage.setItem("users", JSON.stringify(users));
    showMessage(message, "lightgreen", "Registration Successful!");
    registerForm.reset();

    setTimeout(function () {
      window.location.href = "index.html";
    }, 2000);
  });
}

var loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    var email = document.getElementById("loginEmail").value.trim();
    var password = document.getElementById("loginPassword").value;
    var message = document.getElementById("loginMessage");
    var users = getStoredUsers();
    var user = users.find(function (item) {
      return item.email === email && item.password === password;
    });

    if (user) {
      localStorage.setItem("loggedInUser", JSON.stringify(user));
      window.location.href = "home.html";
    } else {
      showMessage(message, "red", "Invalid Email or Password.");
    }
  });
}

var userName = document.getElementById("userName");
if (userName) {
  var currentUser = JSON.parse(localStorage.getItem("loggedInUser"));

  if (currentUser) {
    userName.textContent = currentUser.name;
  } else {
    userName.textContent = "User";
    window.location.href = "index.html";
  }
}

function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "index.html";
}

function updatePasswordIcon(icon, isVisible) {
  if (icon) {
    icon.textContent = isVisible ? "visibility_off" : "visibility";
  }
}

function togglePassword(id, element) {
  var input = document.getElementById(id);
  if (!input) return;
  var icon = element.querySelector(".material-icons");
  var show = input.type === "password";
  input.type = show ? "text" : "password";
  updatePasswordIcon(icon, show);
}

function toggleLoginPassword() {
  var input = document.getElementById("loginPassword");
  if (!input) return;
  var icon = document.querySelector(".eye .material-icons");
  var show = input.type === "password";
  input.type = show ? "text" : "password";
  updatePasswordIcon(icon, show);
}
