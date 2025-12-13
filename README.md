✍️ TypeHere — Minimal Distraction-Free Writing App

A lightweight, browser-based writing application inspired by typehere.cc, designed for distraction-free typing. Users can create page-wise notes, auto-save content using cookies, switch between dark and light modes, and download their work as a .txt file — all without logging in or using a backend.

🚀 Live Features

📝 Instant Writing Interface – Start typing immediately after entering a page name

💾 Auto-Save Using Cookies – Text is saved automatically and restored on refresh

📄 Page-Wise Storage – Different page names store independent content

🌗 Dark / Light Mode Toggle – Theme preference is saved and restored

🎨 Dynamic Text Color – White text in dark mode, black in light mode

⬇️ Download as .txt – Export your content instantly

⚡ No Backend Required – Fully client-side application

🖥️ Tech Stack
Technology	Usage
HTML5	Page structure
CSS3	Styling & theming
JavaScript (Vanilla)	Logic, cookies, UI behavior
Browser Cookies	Persistent storage

📁 Project Structure
typehere/
├── index.html      # Main HTML structure
├── style.css       # Styling and themes
├── script.js       # Application logic
└── README.md       # Project documentation

🧠 How It Works

User enters a page name
The page name acts as a unique key
Typed content is automatically saved in browser cookies
Theme preference (dark/light) is also saved
On refresh, both text and theme are restored
Content can be downloaded as a .txt file anytime

📸 UI Preview 

<img width="1919" height="1199" alt="image" src="https://github.com/user-attachments/assets/ddb5902c-6204-4bbe-80cb-0a498c2c69df" />

⬇️ Download Feature Explained

Converts typed text into a Blob
Generates a temporary object URL
Triggers a download with the filename:
<page-name>.txt


No server, API, or authentication is required.
