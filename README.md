# 🚀 CodePen Clone

A full-stack **CodePen clone** project built using **Node.js** (backend) and **Vite + React** (frontend).  
This project allows users to write Javascript,python and cpp code in real time, preview the output, and experiment with code snippets just like CodePen.

---
## ⚙️ Features
- 🖋 Live javascript,python and cpp editor  
- ⚡ Real-time preview of code output  
- 📦 Backend to handle API requests and code execution  
- 🎨 Simple and responsive UI built with Vite + React  
- 🔐 Secure backend with environment variables
- User Authentication 

---

## 🛠️ Tech Stack
**Frontend (client):**
- React + Vite  
- CodeMirror / Monaco Editor (for code editing)  
- CSS (for styling)

  **Backend (server):**
- Node.js  
- Express.js(for server)
- mongodb(for database)
- Packages: bcrypt(for password hashing),jsonwebtoken,joi(for validation)
- Piston API (for code execution)  



## 📂 Project Structure
codepen-io/
│── Frontend/ # client (Vite + React)
│── backend/ # server (Node.js + Express or similar)
│── .gitignore
│── README.md

## 🚀 Getting Started
- Setup frontend
  cd client
  npm install(to install necessary dependencies)
  npm run dev(to run the project)

- Setup backend
  cd server
  npm install(to install necessary dependencies)
  create .env file directly in server folder itself and add(same as it is)
    - PORT = 8000(or any accorinf to you)
    - MONGO_URI = (use mongodb atlas url or mongodb compass url your choice)
    - SECRET_KEY = (any name according to you ex. "Auth-12345")
  npm start

  The frontend will start (usually on http://localhost:5173),and the backend will run on http://localhost:5000(or your configured port).


🤝 Contributing
Contributions, issues, and feature requests are welcome!
Feel free to fork this repo and submit a PR.
