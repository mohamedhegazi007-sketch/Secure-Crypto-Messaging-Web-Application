# Secure Cryptographic Messaging Web Application

A lightweight, browser-based cybersecurity web application simulating a secure messaging system. It features client-side password hashing and Caesar Cipher message encryption to demonstrate core cryptographic concepts.

This project was developed for the **Security Two** course at **Borg Al Arab Technological University (BATU)**, evaluated by a university teaching assistant, and awarded the full final grade.

---

## 📸 Application Preview

![Secure Messaging Application Screenshot](screenshots/1.png)

---

## 📌 Project Overview & Role

* **Project Description:** A cybersecurity demonstration app that simulates a secure chat system. It utilizes `bcryptjs` for secure password hashing and a symmetric Caesar Cipher algorithm for message encryption and decryption. Database simulation is handled entirely in the browser using `localStorage`.
* **My Role:** Led a team of 5 engineers to develop the application. I effectively managed the project timeline, delegated tasks, and contributed to the technical development of the cryptographic system.

---

## 🔐 Cryptographic Implementations

### 1. Symmetric Encryption (Caesar Cipher)
For message confidentiality, this project implements a mathematical **Caesar Cipher** algorithm:
* **Encryption:** Before a message is stored in the simulated database, each alphabetical character is shifted forward in the ASCII table by a specific numeric value (Shift Value / Key) chosen by the sender.
* **Decryption:** To read the message in the Inbox, the recipient must input the correct numeric "Shift Value". The system shifts the characters backward to reveal the original plaintext.

### 2. Password Hashing (Bcrypt)
To protect user credentials against data breaches, passwords are never stored in plain text:
* **Library:** Powered by `bcryptjs` loaded via CDN.
* **Registration:** When a new user registers, the system generates a cryptographically secure random salt (`bcrypt.genSaltSync(10)`). The password is combined with this salt and hashed using `bcrypt.hashSync()`. Only the resulting hash is stored in the database.
* **Authentication:** During login, `bcrypt.compareSync()` is used to securely verify the entered password against the stored hash without ever decrypting it.

---

## 🚀 How to Run the Project

The application runs entirely client-side in the web browser. 

### Prerequisites
* A modern web browser (Google Chrome, Microsoft Edge, Mozilla Firefox, Safari).
* An active internet connection (required to load the `bcryptjs` library from the CDN).

### Run Steps
1. Clone or download this repository.
2. Ensure the following file structure is maintained:
   ```
   ├── index.html
   ├── script.js
   ├── css/
   │   └── style.css
   └── screenshots/
       └── 1.png
   ```
3. Double-click the `index.html` file to open it in your browser.