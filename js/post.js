
const postContainer = document.getElementById("post-content");

async function loadSinglePost() {
    const params = new URLSearchParams(window.location.search);
    const postName = params.get("post");

    if (!postName) {
        postContainer.textContent = "No story was selected.";
        return;
    }

    try {
        const response = await fetch(
            `https://raw.githubusercontent.com/Dancing0strich/bahar/main/content/posts/${postName}`
        );

        if (!response.ok) {
            throw new Error("Story not found");
        }

        const content = await response.text();

        const title = content.match(/title:\s*(.+)/)?.[1]?.trim() || "Untitled";
        const category = content.match(/category:\s*(.+)/)?.[1]?.trim() || "";
        const body = content.split("---").slice(2).join("---").trim();

        postContainer.innerHTML = "";

        const heading = document.createElement("h1");
        heading.textContent = title;

        const label = document.createElement("p");
        label.textContent = category;

        const text = document.createElement("div");
        text.textContent = body;

        postContainer.append(heading, label, text);

        document.title = `${title} — BAHAR`;

    } catch (error) {
        postContainer.textContent = "Sorry, this story could not be loaded.";
        console.error(error);
    }
}

loadSinglePost();
