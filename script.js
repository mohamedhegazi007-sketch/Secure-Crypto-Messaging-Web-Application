function encryptCaesar(text, shift) {
    let result = "";
    for (let i = 0; i < text.length; i++) {
        let char = text[i];
        if (char.match(/[a-z]/i)) {
            let code = text.charCodeAt(i);
            if (code >= 65 && code <= 90) {
                char = String.fromCharCode(((code - 65 + parseInt(shift)) % 26) + 65);
            } else if (code >= 97 && code <= 122) {
                char = String.fromCharCode(((code - 97 + parseInt(shift)) % 26) + 97);
            }
        }
        result += char;
    }
    return result;
}

function decryptCaesar(text, shift) {
    let backwardShift = (26 - (parseInt(shift) % 26)) % 26;
    return encryptCaesar(text, backwardShift);
}

let db_users = JSON.parse(localStorage.getItem('users')) || []; // الاري بتاعت اليورز
let db_messages = JSON.parse(localStorage.getItem('messages')) || []; // الاراي بتاعت الماسج

function registerUser() {
    const user = document.getElementById('regUser').value;
    const pass = document.getElementById('regPass').value;
    const resBox = document.getElementById('regResult');

    if(!user || !pass) return alert("الرجاء إدخال البيانات");

    const salt = dcodeIO.bcrypt.genSaltSync(10); //عملية الـ Hashing باستخدام مكتبة bcrypt واضافه (Salt) لزيادة الأمان
    const hashedPassword = dcodeIO.bcrypt.hashSync(pass, salt);

    db_users.push({ username: user, password_hash: hashedPassword }); //الحفظ في قاعدة البيانات اداخل الكاش
    localStorage.setItem('users', JSON.stringify(db_users));

    resBox.innerHTML = `تم التسجيل بنجاح!<br>الهاش المحفوظ في القاعدة:<br><small>${hashedPassword}</small>`;
    resBox.classList.remove('hidden');
}

function loginUser() {
    const user = document.getElementById('logUser').value;
    const pass = document.getElementById('logPass').value;
    const resBox = document.getElementById('logResult');

    const foundUser = db_users.find(u => u.username === user);

    if (foundUser) {
        const isMatch = dcodeIO.bcrypt.compareSync(pass, foundUser.password_hash); // التحقق من كلمة المرور باستخدام bcrypt باستخدام مقارنه الهاش
        
        if (isMatch) {
            resBox.innerHTML = "تم تسجيل الدخول بنجاح! التطابق صحيح.";
            resBox.style.borderLeftColor = "#1abc9c";
            resBox.classList.remove('hidden');
            
            document.getElementById('messageSection').classList.remove('hidden');
            document.getElementById('currentUser').innerText = user;
        } else {
            resBox.innerHTML = "كلمة المرور خاطئة!";
            resBox.style.borderLeftColor = "#e74c3c";
            resBox.classList.remove('hidden');
        }
    } else {
        resBox.innerHTML = "المستخدم غير موجود!";
        resBox.style.borderLeftColor = "#e74c3c";
        resBox.classList.remove('hidden');
    }
}

function sendMessage() {
    const msg = document.getElementById('msgText').value; 
    const shift = document.getElementById('shiftValue').value;
    const receiver = document.getElementById('receiverUser').value; // المستلم
    const resBox = document.getElementById('msgResult');

    if(!msg || !receiver) return alert("الرجاء كتابة الرسالة واسم المستلم");

    const cipherText = encryptCaesar(msg, shift);

    db_messages.push({ 
        sender: document.getElementById('currentUser').innerText,
        receiver: receiver, 
        ciphertext: cipherText, 
        encryption_type: "Caesar",
        timestamp: new Date().toLocaleString() // إضافة وقت وتاريخ الإرسال
    });
    localStorage.setItem('messages', JSON.stringify(db_messages)); // حفظ الرسالة في قاعدة البيانات داخل الكاش

    resBox.innerHTML = `<strong>تم الإرسال إلى ${receiver}!</strong> <br>
                        <strong>النص المشفر المحفوظ:</strong> ${cipherText}`;
    resBox.classList.remove('hidden');
}

function loadMessages() {
    const currentUser = document.getElementById('currentUser').innerText;
    const inboxDiv = document.getElementById('inbox');
    inboxDiv.innerHTML = "";

    const myMessages = db_messages.filter(m => m.receiver === currentUser); // الفلتر

    if (myMessages.length === 0) {
        inboxDiv.innerHTML = "<p>لا توجد رسائل.</p>";
        return;
    }

    myMessages.forEach((msg) => {
        const msgDiv = document.createElement('div');
        msgDiv.className = "result-box";
        msgDiv.style.marginBottom = "10px";
        
        const shift = document.getElementById('shiftValue').value; 
        const decryptedMsg = decryptCaesar(msg.ciphertext, shift); // فك التشفير باستخدام نفس مقدار الإزاحة المستخدم في التشفير

        msgDiv.innerHTML = `
            <small style="color: gray;">من: ${msg.sender} | الوقت: ${msg.timestamp}</small><br> // عرض الرسالة مع النص المشفر والنص بعد فك التشفير
            <strong>النص المشفر:</strong> ${msg.ciphertext}<br>
            <strong style="color: var(--secondary);">النص بعد فك التشفير:</strong> ${decryptedMsg}
        `;
        inboxDiv.appendChild(msgDiv);
    });
}