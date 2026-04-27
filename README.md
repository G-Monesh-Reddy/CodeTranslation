# 🚀 Smart Code Translator  
### 🔥 AI-Powered Full Stack Developer Tool

<p align="center">
  <img src="https://img.shields.io/badge/Frontend-React%20(Vite)-blue?style=for-the-badge&logo=react" />
  <img src="https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-green?style=for-the-badge&logo=node.js" />
  <img src="https://img.shields.io/badge/Database-MongoDB-brightgreen?style=for-the-badge&logo=mongodb" />
  <img src="https://img.shields.io/badge/AI-Google%20Gemini-orange?style=for-the-badge&logo=google" />
  <img src="https://img.shields.io/badge/Auth-JWT%20%2B%20Google%20OAuth-red?style=for-the-badge" />
</p>

<p align="center">
  <b>Break the language barrier in programming. Write once. Run anywhere.</b>
</p>

---

## 🌐 Live Demo  
https://code-translation.vercel.app

---

## 📌 Overview  
Smart Code Translator is a production-ready full-stack AI application that enables developers to seamlessly work across programming languages.  
It goes beyond simple translation by providing code intelligence, performance insights, and learning assistance — powered by Google Gemini AI.

---

## ⚡ Features  

💡 Core AI  
- Code Translation (C, C++, C#, Java, Python)  
- Complexity Analysis (Big-O)  
- Code Optimization  
- Code Explanation  

🔐 Authentication  
- Email/Password  
- Google OAuth  
- JWT Sessions  
- Protected Routes  

📜 History  
- Save operations  
- Pagination  
- Delete / Clear  

💻 Developer Experience  
- Monaco Editor (VS Code-like UI)  
- Syntax Highlighting  
- Smooth UX  

---

## 🏗️ Tech Stack  

Frontend: React (Vite), Router, Axios, Monaco  
Backend: Node.js, Express, MongoDB, JWT  
AI: Google Gemini (gemini-2.5-flash)  
Deployment: Vercel + Render + MongoDB Atlas  

---

## 🧠 Architecture  

Frontend → API → Auth Middleware → Controllers → Service Layer → Gemini/MongoDB → Response → UI  

---

## 🔐 Authentication Flow  

Login/Register → JWT Generated → Stored in LocalStorage → Axios Interceptor → Protected Routes  

---

## 📡 API Endpoints  

## Auth  
POST /api/auth/register  
POST /api/auth/login  
POST /api/auth/google  
GET  /api/auth/me  

## Code  
POST /api/code/translate  
POST /api/code/analyze  
POST /api/code/optimize  
POST /api/code/explain  

## History  
GET    /api/history  
DELETE /api/history/:id  
DELETE /api/history/clear  

---

## 🛠️ Setup  

## Clone  
git clone https://github.com/G-Monesh-Reddy/CodeTranslation.git  
cd CodeTranslation  

## Backend  
cd server  
npm install  

# .env  
PORT=5000  
CLIENT_URL=http://localhost:5173  
MONGODB_URI=your_uri  
JWT_SECRET=your_secret  
JWT_EXPIRES_IN=7d  
GOOGLE_CLIENT_ID=your_client_id  
GEMINI_API_KEY=your_key  

# Run  
npm start  

## Frontend  
cd client  
npm install  

# .env  
VITE_API_URL=http://localhost:5000/api  
VITE_GOOGLE_CLIENT_ID=your_client_id  

# Run  
npm run dev  

---

## 🎯 Highlights  
- Cross-language transformation  
- Secure authentication  
- Real-time AI processing  
- Handles mixed AI outputs  
- Scalable architecture  

---

## 🚀 Future Scope  
- Code execution sandbox  
- Multi-file translation  
- Multi-language UI  
- Performance benchmarking  
- Collaboration features  

---

## 👨‍💻 Author  
Gurram Monesh Reddy  
Full Stack Developer | AI Enthusiast  

---

## ⭐ Support  
Give it a ⭐ if you like it!
