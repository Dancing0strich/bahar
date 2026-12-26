
// MOBILE MENU
const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", function() {
        navigation.classList.toggle("active");
    });
}

// LOAD POSTS FROM GITHUB
const postsContainer = document.getElementById("latest-posts");

async function loadPosts() {
    if (!postsContainer) return;

    try {
        const response = await fetch(
            "https://api.github.com/repos/Dancing0strich/bahar/contents/content/posts"
        );

        if (!response.ok) {
            throw new Error("Could not load posts");
        }

        const files = await response.json();

        const posts = files.filter(file => file.name.endsWith(".md"));

        if (posts.length === 0) {
            postsContainer.innerHTML = "<p>New stories are coming soon...</p>";
            return;
        }

        postsContainer.innerHTML = "";

        for (const file of posts) {
            const postResponse = await fetch(file.download_url);
            const content = await postResponse.text();

            const titleMatch = content.match(/title:\s*(.+)/);
            const categoryMatch = content.match(/category:\s*(.+)/);
            const body = content.split("---").slice(2).join("---").trim();

            const title = titleMatch ? titleMatch[1].trim() : "Untitled";
            const category = categoryMatch ? categoryMatch[1].trim() : "";

            const article = document.createElement("article");
            article.className = "post-card";

          const heading = document.createElement("h3");
const titleLink = document.createElement("a");

titleLink.href = `post.html?post=${encodeURIComponent(file.name)}`;
titleLink.textContent = title;

heading.appendChild(titleLink);

            const label = document.createElement("p");
            label.textContent = category;

            const description = document.createElement("p");
            description.textContent = body.slice(0, 160) + "...";

            article.append(heading, label, description);
            postsContainer.appendChild(article);
        }

    } catch (error) {
        postsContainer.innerHTML = "<p>Posts could not be loaded.</p>";
        console.error(error);
    }
}

loadPosts();
