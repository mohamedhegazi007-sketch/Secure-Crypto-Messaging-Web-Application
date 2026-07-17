# Secure Messaging Application

**Course:** Security Two  
**University:** Borg Al Arab Technological University (BATU)  
**Developed by:** Mohamed Hegazi  

---

## 📌 Project Overview
This project is a web-based secure messaging application that allows users to register, log in securely, and exchange encrypted messages. It is designed to demonstrate the practical application of cryptographic concepts, specifically secure password hashing and symmetric encryption.

---

## 🚀 How to Run the Project
To keep the project lightweight and focus on the cryptographic implementation, the application runs entirely in the browser using HTML, CSS, and JavaScript, utilizing the browser's `localStorage` to simulate the database.

**Steps to run:**
1. Extract all project files into a single directory.
2. Ensure you have the following file structure:
   - `index.html` (Main application interface)
   - `css/style.css` (Styling)
   - `script.js` / `sors code.js` (Cryptographic functions and logic)
3. Double-click the `index.html` file to open it in any modern web browser (e.g., Google Chrome, Edge).
4. **Note:** An active internet connection is required to load the `bcryptjs` library from the CDN.

---

## 🔐 Encryption Method Used
**Option A: Symmetric Encryption (Caesar Cipher)**

For message confidentiality, this project implements a mathematical **Caesar Cipher** algorithm.
- **Encryption Process:** Before a message is stored in the database, each alphabetical character is shifted forward in the ASCII table by a specific numeric value (Shift Value) chosen by the sender.
- **Decryption Process:** To read the message in the Inbox, the receiver must know and input the exact same "Shift Value" (Symmetric Key). The system then shifts the characters backward to reveal the original plain text.

---

## 🛡️ Password Hashing Implementation
To protect user credentials, passwords are **never** stored in plain text.

1. **Library Used:** The project uses the `bcryptjs` library.
2. **Registration:** When a new user creates an account, the system generates a random salt (`bcrypt.genSaltSync(10)`). The password is then combined with this salt and hashed using `bcrypt.hashSync()`. Only this final hash is stored in the simulated `Users` table.
3. **Login Authentication:** When a user attempts to log in, the system uses `bcrypt.compareSync()` to securely compare the entered password with the stored hash without ever decrypting it.