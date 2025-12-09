function addPost() {
    const title = document.getElementById("postTitle").value.trim();
    const content = document.getElementById("postContent").value.trim();

    if (!title || !content) {
        alert("Wypełnij wszystkie pola!");
        return;
    }

    const logged = localStorage.getItem("loggedUser");
    const role = localStorage.getItem("loggedRole");

    // Tylko admin i autorzy mogą publikować
    if (!logged || !["admin", "author"].includes(role)) {
        alert("Nie masz uprawnień do publikacji postów!");
        return;
    }

    let posts = JSON.parse(localStorage.getItem("posts")) || [];

    const newPost = {
        id: Date.now(),
        title,
        content,
        author: logged,
        date: new Date().toLocaleString("pl-PL")
    };

    posts.push(newPost);
    localStorage.setItem("posts", JSON.stringify(posts));

    alert("Post opublikowany!");
    location.reload();
}
