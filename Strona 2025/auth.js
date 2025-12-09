// =========================
// REJESTRACJA
// =========================
window.onload = () => {
  const logged = localStorage.getItem("loggedUser");

  if (logged) {
    // jeśli użytkownik już zalogowany → nie blokuj logowania!
    if (location.pathname.includes("login.html") || location.pathname.includes("register.html")) {
      // USUWAMY AUTOMATYCZNE PRZEKIEROWANIE — BLOKOWAŁO LOGOWANIE
      console.log("Już zalogowany — logowanie wyłączone.");
    }
  }
};

function register() {
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;

  if (!email || !password) {
    alert("Wypełnij wszystkie pola");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.find(u => u.email === email)) {
    alert("Konto już istnieje");
    return;
  }

  users.push({ email, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Konto utworzone! Możesz się zalogować.");
  window.location.href = "login.html";
}


// =========================
// LOGOWANIE
// =========================

function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const found = users.find(u => u.email === email && u.password === password);

  if (!found) {
    alert("Błędny email lub hasło");
    return;
  }

  // zapis sesji
  localStorage.setItem("loggedUser", email);

  // ZMIANA → zapisujemy *zawsze* loggedRole
  if (email === "zakupynatemu2137@gmail.com") {
    localStorage.setItem("loggedRole", "admin");
  } else {
    localStorage.setItem("loggedRole", "user");
  }

  alert("Zalogowano!");
  window.location.href = "index.html";
}


// =========================
// WYLOGOWYWANIE
// =========================

function logout() {
    localStorage.removeItem("loggedUser");
    localStorage.removeItem("loggedRole"); // poprawione

    alert("Wylogowano!");
    window.location.href = "index.html";
}


// =========================
// MENU DYNAMICZNE
// =========================

document.addEventListener("DOMContentLoaded", () => {
    const logged = localStorage.getItem("loggedUser");
    const role = localStorage.getItem("loggedRole");

    const loginNav = document.getElementById("loginNav");
    const adminNav = document.getElementById("adminNav");
    const logoutNav = document.getElementById("logoutNav");

    if (logged) {
        if (loginNav) loginNav.style.display = "none";
        if (logoutNav) logoutNav.style.display = "inline";

        // admin
        if (logged === "zakupynatemu2137@gmail.com" || role === "admin") {
            if (adminNav) adminNav.style.display = "inline";
        }
    } else {
        if (loginNav) loginNav.style.display = "inline";
        if (logoutNav) logoutNav.style.display = "none";
        if (adminNav) adminNav.style.display = "none";
    }
});
