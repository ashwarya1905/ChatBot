AI Chatbot (Frontend)

A modern, responsive AI Chatbot frontend built with React + Vite, featuring chat history, dark mode, local storage persistence, and a clean UI inspired by modern AI products.

✨ Features

💬 Real-time AI chat interface

🧠 Multiple chat sessions (chat history sidebar)

💾 Auto-save chats using LocalStorage

🔍 Search chat history

🗑 Delete individual chats

🌙 Dark / Light mode toggle (with gradient dark theme)

📱 Fully responsive UI

⚡ Fast performance with Vite

🛠 Tech Stack

React (Hooks)

Vite

CSS (custom modern UI)

Google Gemini API

📂 Project Structure
src/
├─ Ai/
│  └─ AskAi.js
├─ App.jsx
├─ App.css
├─ main.jsx
└─  index.css

🚀 Getting Started (Local Setup)
1️⃣ Clone the repository
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name

2️⃣ Install dependencies
npm install

3️⃣ Start development server
npm run dev


App will run at:

http://localhost:5173

🔐 Environment Variables

⚠️ Never expose your Gemini API key in frontend code

If using Vercel (recommended), add this environment variable:

GEMINI_API_KEY=your_api_key_here


The frontend communicates with the AI using a serverless API route.

🌐 Deployment (Vercel)

Push project to GitHub

Go to https://vercel.com

Import your repository

Framework preset: Vite

Build command:

npm run build


Output directory:

dist


Add GEMINI_API_KEY in Vercel → Settings → Environment Variables

Deploy 🎉

🖼 UI Highlights

Gradient-based dark theme

ChatGPT-style sidebar

Smooth animations & auto-scroll

Minimal, modern design

⚠️ Common Issues & Fixes

404 Error on deploy
→ Check file paths & case sensitivity

Gemini API error
→ Ensure API is called from backend (/api/ask)

Env variable not working
→ Redeploy after adding variables on Vercel

📌 Future Improvements

Streaming AI responses

User authentication

Cloud chat sync

Voice input

Chat export (PDF / TXT)

📄 License

This project is licensed under the MIT License.

🙌 Author

Ashwarya Dhote
Frontend Developer | React Enthusiast