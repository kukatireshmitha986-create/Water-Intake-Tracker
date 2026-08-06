# 💧 Water Intake Tracker

A full-stack **Water Intake Tracker** web application that helps users monitor daily water consumption, track progress, maintain hydration goals, and visualize intake history.

## 🚀 Features

### 🔐 User Authentication
- User Signup and Login
- JWT-based authentication
- Secure user sessions

### 💧 Water Tracking
- Add water intake (250ml, 500ml, 1000ml)
- Add custom water amounts
- Track daily water consumption
- View water intake history

### 📊 Dashboard
- Today's water intake
- Daily hydration goal
- Remaining water amount
- Progress percentage
- Weekly water intake chart

### 👤 Profile Management
- Username display
- Profile photo support
- Daily goal customization

### 🔔 Additional Features
- Daily streak tracking
- Water reminders
- Browser notifications
- Dark mode
- Export water report
- Reset water history

---

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript
- Chart.js

### Backend
- Node.js
- Express.js
- JWT Authentication

### Database
- JSON File Database

---

## 📂 Project Structure

```
Water-Tracker
│
├── frontend
│   │
│   ├── index.html
│   ├── login.html
│   ├── signup.html
│   ├── profile.html
│   ├── style.css
│   └── script.js
│
├── backend
│   │
│   ├── server.js
│   ├── routes
│   │   ├── authRoutes.js
│   │   └── waterRoutes.js
│   │
│   ├── middleware
│   │   └── authMiddleware.js
│   │
│   └── data
│       ├── users.json
│       └── water.json
│
└── README.md
```

---

## ⚙️ Installation & Setup

### Clone Repository

```bash
git clone https://github.com/kukatireshmitha986-create/Water-Intake-Tracker.git
```

Go into project folder:

```bash
cd Water-Intake-Tracker
```

---

## Backend Setup

Open backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Start server:

```bash
node server.js
```

Backend runs on:

```
http://localhost:5000
```

---

## Frontend Setup

Open the frontend folder.

Run:

```
signup.html
```

or use VS Code Live Server.

---

## 🔄 Application Flow

```
User
 |
 | Signup/Login
 |
Frontend
 |
 | API Requests
 |
Node.js Express Server
 |
 | 
JSON Database
 |
Water History & User Data
```

---

## 📸 Screenshots

(Add your project screenshots here)

Example:

```
screenshots/
├── login.png
├── dashboard.png
├── profile.png
└── graph.png
```

---

## 🎯 Future Improvements

- Cloud database integration
- Mobile application
- Email reminders
- AI hydration recommendations
- Advanced analytics dashboard

---

## 👩‍💻 Developed By

**K. Reshmitha**

GitHub:
https://github.com/kukatireshmitha986-create

---

⭐ If you like this project, consider giving it a star!
