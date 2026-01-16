document.addEventListener('DOMContentLoaded', () => {
    const typingCanvas = document.getElementById('typingCanvas');
    const themeToggle = document.getElementById('themeToggle');
    const downloadBtn = document.getElementById('downloadBtn');
    const pageNameInput = document.getElementById('pageName');

    typingCanvas.value = localStorage.getItem('storedText') || '';

    typingCanvas.addEventListener('input', () => {
        localStorage.setItem('storedText', typingCanvas.value);
    });


    /* ---------------- THEME HANDLING ---------------- */
    const savedTheme = localStorage.getItem("theme") || "light";
    document.body.className = savedTheme;
    themeToggle.textContent = savedTheme === "dark" ? "☀️" : "🌙";

    themeToggle.addEventListener("click", () => {
        const newTheme = document.body.classList.contains("dark") ? "light" : "dark";
        document.body.className = newTheme;
        themeToggle.textContent = newTheme === "dark" ? "☀️" : "🌙";
        localStorage.setItem("theme", newTheme);
    });

    /* ---------------- PAGE STORAGE ---------------- */
    pageNameInput.value = localStorage.getItem('pageName') || '';
    pageNameInput.addEventListener('input', () => {
        localStorage.setItem('pageName', pageNameInput.value);
    });

    /* ---------------- DOWNLOAD FEATURE ---------------- */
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