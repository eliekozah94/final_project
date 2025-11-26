let bookmarks = [];
let idCounter = 1;

const bookmarkForm = document.getElementById("bookmarkForm");
const bookmarksList = document.getElementById("bookmarksList");
const errorMessage = document.getElementById("errorMessage");
const themeToggle = document.getElementById("themeToggle");
const titleInput = document.getElementById("bookmarkTitle");
const urlInput = document.getElementById("bookmarkUrl");


function isValidUrl(url) {
    return url.startsWith("http://") || url.startsWith("https://");
}


function renderBookmarks() {
    bookmarksList.innerHTML = "";

    if (bookmarks.length === 0) {
        const msg = document.createElement("p");
        msg.textContent = "No bookmarks yet.";
        msg.style.textAlign = "center";
        msg.style.color = "#777";
        bookmarksList.appendChild(msg);
        return;
    }


    for (let i = 0; i < bookmarks.length; i++) {
        const item = bookmarks[i];

        const card = document.createElement("div");
        card.className = "bookmark-card";

        const header = document.createElement("div");
        header.className = "bookmark-header";

        const link = document.createElement("a");
        link.className = "bookmark-title";
        link.textContent = item.title;
        link.href = item.url;
        link.target = "_blank";

        const actions = document.createElement("div");
        actions.className = "bookmark-actions";

        const favBtn = document.createElement("button");
        favBtn.className = "btn-icon btn-favorite";
        if (item.isFavorite) {
            favBtn.textContent = "⭐";
            favBtn.classList.add("active");
        } else {
            favBtn.textContent = "☆";
        }

        favBtn.addEventListener("click", function () {
            item.isFavorite = !item.isFavorite;
            renderBookmarks();
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "btn-icon btn-delete";
        deleteBtn.textContent = "🗑";

        deleteBtn.addEventListener("click", function () {
            bookmarks = bookmarks.filter(function (b) {
                return b.id !== item.id;
            });
            renderBookmarks();
        });

        actions.appendChild(favBtn);
        actions.appendChild(deleteBtn);

        header.appendChild(link);
        header.appendChild(actions);

        const urlDiv = document.createElement("div");
        urlDiv.className = "bookmark-url";
        urlDiv.textContent = item.url;

        card.appendChild(header);
        card.appendChild(urlDiv);

        bookmarksList.appendChild(card);
    }
}


bookmarkForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const title = titleInput.value.trim();
    const url = urlInput.value.trim();

    errorMessage.style.display = "none";

    if (title === "") {
        errorMessage.textContent = "Please enter a title.";
        errorMessage.style.display = "block";
        return;
    }

    if (url === "") {
        errorMessage.textContent = "Please enter a URL.";
        errorMessage.style.display = "block";
        return;
    }

    if (!isValidUrl(url)) {
        errorMessage.textContent = "URL must start with http:// or https://";
        errorMessage.style.display = "block";
        return;
    }

    const newBookmark = {
        id: idCounter++,
        title: title,
        url: url,
        isFavorite: false
    };

    bookmarks.push(newBookmark);
    renderBookmarks();

    titleInput.value = "";
    urlInput.value = "";
});


themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    themeToggle.textContent = isDark ? "☀ Light Mode" : "🌙 Dark Mode";
});


renderBookmarks();