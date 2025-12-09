// =======================================
//  ŁADOWANIE POSTÓW Z BACKENDU
// =======================================

async function loadPosts() {
    const container = document.getElementById("postsContainer");
    container.innerHTML = "<p>Ładowanie...</p>";

    const res = await fetch("http://localhost:3000/posts");
    const posts = await res.json();

    const loggedUser = localStorage.getItem("loggedUser");

    if (posts.length === 0) {
        container.innerHTML = "<p>Brak postów.</p>";
        return;
    }

    container.innerHTML = posts.reverse().map(post => `
        <div class="post">

            <h2>${post.title}</h2>
            <p>${post.content}</p>
            <small>Autor: ${post.author} • ${post.date}</small>

            <!-- LIKE -->
            <div class="like-box">
                ❤️ ${post.likes.length}
                <button onclick="toggleLike('${post.id}')"
                    class="btn-like ${post.likes.includes(loggedUser) ? "liked" : ""}">
                    ${post.likes.includes(loggedUser) ? "✓ Polubiono" : "Lubię to"}
                </button>
            </div>

            <!-- KOMENTARZE -->
            <div class="comments">
                <h3>Komentarze:</h3>

                ${post.comments.map(c => `
                    <div class="comment">
                        <b>${c.user}:</b> ${c.text}
                    </div>
                `).join("")}

                ${
                    loggedUser ?
                    `
                    <input id="comment-${post.id}" placeholder="Dodaj komentarz...">
                    <button onclick="addComment('${post.id}')">Wyślij</button>
                    `
                    :
                    `<p><i>Zaloguj się, aby komentować.</i></p>`
                }
            </div>
        </div>
    `).join("");
}

loadPosts();


// =======================================
//  DODAWANIE KOMENTARZA
// =======================================

async function addComment(postId) {
    const loggedUser = localStorage.getItem("loggedUser");
    if (!loggedUser) return alert("Musisz być zalogowany!");

    const input = document.getElementById(`comment-${postId}`);
    const text = input.value.trim();

    if (!text) return;

    await fetch(`http://localhost:3000/posts/${postId}/comment`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            user: loggedUser,
            text
        })
    });

    input.value = "";
    loadPosts();
}


// =======================================
//  LIKE / UNLIKE (1 like na konto)
// =======================================

async function toggleLike(postId) {
    const loggedUser = localStorage.getItem("loggedUser");
    if (!loggedUser) return alert("Musisz być zalogowany!");

    await fetch(`http://localhost:3000/posts/${postId}/like`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            user: loggedUser
        })
    });

    loadPosts();
}
