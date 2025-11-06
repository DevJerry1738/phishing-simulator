# PhishGuard NG – Web-Based Phishing Simulation Platform

**PhishGuard NG** is a cybersecurity awareness and training platform built for organizations to test and strengthen their employees’ resilience against phishing attacks.  
It was developed as part of my **Master’s in Cybersecurity** at the **Nigerian Defence Academy (Postgraduate School)**.

The system allows administrators to launch simulated phishing campaigns, monitor user engagement, and automatically direct users who “fall” for the test to a training page that educates them on how to identify phishing attempts.

---

## Features

- **Campaign Management** – Create and manage phishing simulation campaigns.  
- **User Management** – Add, edit, and assign roles to users (Admin, Analyst, Viewer).  
- **Click Tracking** – Automatically track user interactions (who clicked, who reported, etc.).  
- **Awareness Training** – Directs users who fail a simulation to an awareness video page.  
- **Role-Based Access (RBAC)** – Restricts page access based on user roles.  
- **Secure Authentication** – JWT-based login, bcrypt password hashing, and protected routes.  

---

## Tech Stack

| Layer | Technology Used |
|-------|------------------|
| Frontend | React.js, Axios, React Router, Toastify |
| Backend | Node.js, Express.js |
| Database | MongoDB (via Mongoose) |
| Authentication | JWT + bcrypt password hashing |
| Styling | CSS3 (custom responsive layout) |
| Hosting | MongoDB Atlas + Node environment (local/cloud ready) |

---

## ⚙️ Installation Guide

# 1️⃣ Clone the Repository

git clone https://github.com/DevJerry1738/phishing-simulator.git
cd phishing-simulator

# 2️⃣ Install Dependencies
# Frontend (root directory)
npm install

# Backend (server directory)
cd server
npm install

# 3️⃣ Environment Setup

A .env.example file has been provided in the server directory.
Duplicate it as .env and update it with your own credentials.

cd server
cp .env.example .env

# Ethical Disclaimer

This project is designed strictly for ethical and educational purposes — to improve cybersecurity awareness in organizations.
It must not be used for unauthorized or malicious activities.
By using this codebase, you agree to comply with all local cybersecurity and data protection laws.

# Future Improvements

Integration with awareness quiz modules.

Real-time dashboards for analysts.

Email template builder for dynamic simulations.

Deployment to cloud (e.g., Vercel + Render + MongoDB Atlas).

# Contact

Jeremiah Jideofor
MSc Cybersecurity | Nigerian Defence Academy (Postgraduate School)
LinkedIn: www.linkedin.com/in/onyeka-jeremiah-jideofor-46154736b

Project Repository: https://github.com/DevJerry1738/phishing-simulator.git