document.addEventListener("DOMContentLoaded", () => {
    const typingCanvas = document.getElementById("typingCanvas");
    const pageNameInput = document.getElementById("pageName");
    const themeToggle = document.getElementById("themeToggle");

    /* ---------------- COOKIE HELPERS ---------------- */
    function setCookie(name, value, days = 365) {
        const expires = new Date(Date.now() + days * 86400000).toUTCString();
        document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/`;
    }

    function getCookie(name) {
        const cookies = document.cookie.split("; ");
        for (let c of cookies) {
            const [key, value] = c.split("=");
            if (key === name) return decodeURIComponent(value);
        }
        return "";
    }

    /* ---------------- THEME HANDLING ---------------- */
    const savedTheme = getCookie("theme") || "light";
    document.body.className = savedTheme;
    themeToggle.textContent = savedTheme === "dark" ? "☀️" : "🌙";

    themeToggle.addEventListener("click", () => {
        const newTheme = document.body.classList.contains("dark") ? "light" : "dark";
        document.body.className = newTheme;
        themeToggle.textContent = newTheme === "dark" ? "☀️" : "🌙";
        setCookie("theme", newTheme);
    });

    /* ---------------- PAGE STORAGE ---------------- */
    pageNameInput.value = getCookie("currentPage") || "";

    function loadPageContent() {
        const pageName = pageNameInput.value.trim();
        if (!pageName) return;
        typingCanvas.value = getCookie(`page_${pageName}`) || "";
        setCookie("currentPage", pageName);
    }

    pageNameInput.addEventListener("change", loadPageContent);

    typingCanvas.addEventListener("input", () => {
        const pageName = pageNameInput.value.trim();
        if (!pageName) return;
        setCookie(`page_${pageName}`, typingCanvas.value);
    });

    // Load previous page if exists
    loadPageContent();
    const downloadBtn = document.getElementById("downloadBtn");

downloadBtn.addEventListener("click", () => {
    const pageName = pageNameInput.value.trim() || "typehere";
    const textContent = typingCanvas.value;

    if (!textContent) {
        alert("Nothing to download!");
        return;
    }

    const blob = new Blob([textContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `${pageName}.txt`;
    document.body.appendChild(a);
    a.click();

    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});

});
