# 🧩 2048 Game — React + Vite

A modern version of the classic **2048 puzzle game**, built using **React** and **Vite**.  
Combine tiles with the same number to reach **2048** — or push your limits beyond!

---

## 🎮 Game Controls

- ▶️ **Arrow keys** or **W / A / S / D** — Move tiles  
- 🔄 **Restart** — Start a new game  
- ⚙️ **Size selector** — Choose 3×3, 4×4, or 5×5 grid  

---

## ✨ Features

- ✅ Default **4×4** board (configurable)  
- ✅ Random starting tiles (2 or 4)  
- ✅ Functional programming logic — no side effects  
- ✅ Real-time score updates  
- ✅ Win (2048) and Game Over detection  
- ✅ Fully modular React components  
- ✅ Keyboard controls  
- ✅ Restart & grid resize via GUI  

---

## ⚙️ Tech Stack

| Layer | Technology |
|-------|-------------|
| **Frontend** | React + Vite |
| **Language** | JavaScript (ES6) |
| **State Management** | React `useReducer` |
| **Styling** | Custom CSS Grid |
| **Testing** | Jest *(or Vitest optional)* |

---

## 📁 Folder Structure

src/
├─ main.jsx
├─ App.jsx
├─ index.css
├─ components/
│ ├─ Game.jsx
│ ├─ Board.jsx
│ └─ Tile.jsx
└─ gameLogic/
├─ gameLogic.js
└─ gameLogic.test.js

yaml
Copy code

---

## 🚀 Installation & Run

### 1️⃣ Clone or Create the Project
```bash
git clone https://github.com/<your-username>/2048-react.git
cd 2048-react
2️⃣ Install Dependencies
bash
Copy code
npm install
3️⃣ Run Development Server
bash
Copy code
npm run dev
Then open: http://localhost:5173

🧪 Testing (Game Logic)
Unit tests are located in src/gameLogic/gameLogic.test.js

Run them using:

bash
Copy code
npm test
Tests include:

✅ Merge logic

✅ Score updates

✅ Move detection

✅ Game-over condition

Example:

js
Copy code
[2, 2, 0, 0] → [4, 0, 0, 0] and scoreDelta = 4
🧠 Functional Programming Notes
Pure functions: Each move returns a new board — no mutation

Reducer pattern: MOVE and RESET actions manage state

Predictable updates: React rerenders based on board changes

🌐 Deployment
Build the production version:

bash
Copy code
npm run build
Then deploy the dist/ folder to:

Vercel

Netlify

or GitHub Pages

🧩 Future Enhancements
🔄 Undo / Redo

💾 LocalStorage best score

📱 Touch swipe support

🎨 Tile animations

🤖 Auto-play AI mode

👨‍💻 Author
Amarnaath P
Frontend / MERN Stack Developer
📧 [amarnaathamarnaath12@gmail.com]


📜 License
This project is open-source under the MIT License.

yaml
Copy code

---

Would you like me to include a **Vitest setup section** at the bottom (so you can run tests without installing 