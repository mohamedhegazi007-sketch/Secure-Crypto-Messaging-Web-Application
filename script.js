/**
 * Caesar Cipher encryption function.
 * Shifts alphabetical characters by the given shift value.
 * Supporting English characters only (A-Z, a-z).
 */
function encryptCaesar(text, shift) {
    let result = "";
    for (let i = 0; i < text.length; i++) {
        let char = text[i];
        if (char.match(/[a-z]/i)) {
            let code = text.charCodeAt(i);
            // Uppercase letters (A-Z)
            if (code >= 65 && code <= 90) {
                char = String.fromCharCode(((code - 65 + parseInt(shift)) % 26) + 65);
            } 
            // Lowercase letters (a-z)
            else if (code >= 97 && code <= 122) {
                char = String.fromCharCode(((code - 97 + parseInt(shift)) % 26) + 97);
            }
        }
        result += char;
    }
    return result;
}

/**
 * Caesar Cipher decryption function.
 * Reverses the encryption shift.
 */
function decryptCaesar(text, shift) {
    let backwardShift = (26 - (parseInt(shift) % 26)) % 26;
    return encryptCaesar(text, backwardShift);
}

// In-memory data store simulated using localStorage
let db_users = JSON.parse(localStorage.getItem('users')) || [];
let db_messages = JSON.parse(localStorage.getItem('messages')) || [];

/**
 * Handles new user registration.
 * Hashes the password using bcryptjs and stores it.
 */
function registerUser() {
    const user = document.getElementById('regUser').value.trim();
    const pass = document.getElementById('regPass').value;
    const resBox = document.getElementById('regResult');

    if (!user || !pass) return alert("Please fill in all fields.");

    // Check if user already exists
    if (db_users.some(u => u.username.toLowerCase() === user.toLowerCase())) {
        return alert("Username already taken. Please choose another one.");
    }

    // Generate random salt and hash password
    const salt = dcodeIO.bcrypt.genSaltSync(10);
    const hashedPassword = dcodeIO.bcrypt.hashSync(pass, salt);

    // Save user credentials hash
    db_users.push({ username: user, password_hash: hashedPassword });
    localStorage.setItem('users', JSON.stringify(db_users));

    resBox.innerHTML = `Registration successful!<br>Saved password hash in Database:<br><small>${hashedPassword}</small>`;
    resBox.classList.remove('hidden');
}

/**
 * Authenticates user credentials.
 * Compares password against stored bcrypt hash.
 */
function loginUser() {
    const user = document.getElementById('logUser').value.trim();
    const pass = document.getElementById('logPass').value;
    const resBox = document.getElementById('logResult');

    const foundUser = db_users.find(u => u.username.toLowerCase() === user.toLowerCase());

    if (foundUser) {
        // Secure comparison using bcrypt compareSync
        const isMatch = dcodeIO.bcrypt.compareSync(pass, foundUser.password_hash);
        
        if (isMatch) {
            resBox.innerHTML = "Login successful! Hashes match.";
            resBox.style.borderLeftColor = "#1abc9c";
            resBox.classList.remove('hidden');
            
            // Show messaging interface and welcome user
            document.getElementById('messageSection').classList.remove('hidden');
            document.getElementById('currentUser').innerText = foundUser.username;
        } else {
            resBox.innerHTML = "Incorrect password!";
            resBox.style.borderLeftColor = "#e74c3c";
            resBox.classList.remove('hidden');
        }
    } else {
        resBox.innerHTML = "User not found!";
        resBox.style.borderLeftColor = "#e74c3c";
        resBox.classList.remove('hidden');
    }
}

/**
 * Encrypts and saves messages in the local storage database.
 */
function sendMessage() {
    const msg = document.getElementById('msgText').value; 
    const shift = document.getElementById('shiftValue').value;
    const receiver = document.getElementById('receiverUser').value.trim();
    const resBox = document.getElementById('msgResult');

    if (!msg || !receiver) return alert("Please fill in the message and recipient username.");

    // Encrypt plaintext using Caesar Cipher
    const cipherText = encryptCaesar(msg, shift);

    // Save encrypted message record
    db_messages.push({ 
        sender: document.getElementById('currentUser').innerText,
        receiver: receiver, 
        ciphertext: cipherText, 
        encryption_type: "Caesar",
        timestamp: new Date().toLocaleString()
    });
    localStorage.setItem('messages', JSON.stringify(db_messages));

    resBox.innerHTML = `<strong>Sent to ${receiver}!</strong> <br>
                        <strong>Encrypted Ciphertext Saved:</strong> ${cipherText}`;
    resBox.classList.remove('hidden');
}

/**
 * Loads and decrypts messages for the logged-in user.
 */
function loadMessages() {
    const currentUser = document.getElementById('currentUser').innerText;
    const inboxDiv = document.getElementById('inbox');
    inboxDiv.innerHTML = "";

    // Fetch messages sent to the current user
    const myMessages = db_messages.filter(m => m.receiver.toLowerCase() === currentUser.toLowerCase());

    if (myMessages.length === 0) {
        inboxDiv.innerHTML = "<p>No messages found in your inbox.</p>";
        return;
    }

    myMessages.forEach((msg) => {
        const msgDiv = document.createElement('div');
        msgDiv.className = "result-box";
        msgDiv.style.marginBottom = "10px";
        
        // Decrypt ciphertext using the shift key
        const shift = document.getElementById('shiftValue').value; 
        const decryptedMsg = decryptCaesar(msg.ciphertext, shift);

        msgDiv.innerHTML = `
            <small style="color: gray;">From: ${msg.sender} | Sent: ${msg.timestamp}</small><br>
            <strong>Encrypted Ciphertext:</strong> ${msg.ciphertext}<br>
            <strong style="color: var(--secondary);">Decrypted Plaintext:</strong> ${decryptedMsg}
        `;
        inboxDiv.appendChild(msgDiv);
    });
}