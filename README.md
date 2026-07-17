# Secure Messaging Application

**Course:** Security Two  
**University:** Borg Al Arab Technological University (BATU)  
**Developed by:** Mohamed Hegazi  

---

## 📌 Project Overview / نظرة عامة على المشروع

**Project Description:** A cybersecurity web app simulating a secure messaging system featuring password hashing and Caesar Cipher encryption. The project was evaluated by a university teaching assistant and awarded the full final grade.
**My Role:** I led a team of 5 engineers to build the application. I effectively managed the project timeline, delegated tasks, and contributed to the technical development of the system.

**وصف المشروع:** تطبيق ويب للأمن السيبراني يحاكي نظام مراسلة آمن يعتمد على تشفير كلمات المرور والمراسلات (باستخدام خوارزمية قيصر). تمت مناقشة المشروع وتقييمه من قِبل معيد بالجامعة وحصلنا فيه على الدرجة النهائية.
**دوري في المشروع:** قُدت فريقاً مكوناً من 5 مهندسين لتطوير التطبيق؛ حيث توليت إدارة المشروع، وتوزيع المهام، وتنظيم الوقت بكفاءة عالية، إلى جانب مشاركتي التقنية في برمجة النظام.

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