document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // LOGOWANIE ADMINA
    if (email === "zakupynatemu2137@gmail.com" && password === "admin123") {
        localStorage.setItem("loggedUser", email);
        localStorage.setItem("loggedRole", "admin");
        window.location.href = "index.html";
        return;
    }

    // LOGOWANIE NORMALNEGO UŻYTKOWNIKA
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const found = users.find(u => u.email === email && u.password === password);

    if(found){
        localStorage.setItem("loggedUser", email);
        localStorage.setItem("loggedRole", found.role || "user");
        window.location.href = "index.html";
    } else {
        alert("Błędny login lub hasło");
    }
});
