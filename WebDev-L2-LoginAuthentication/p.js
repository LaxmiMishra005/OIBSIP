// -------------------------
// SHA-256 Password Hashing
// -------------------------
async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);

    const hashBuffer = await crypto.subtle.digest("SHA-256", data);

    const hashArray = Array.from(new Uint8Array(hashBuffer));

    return hashArray
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}

// -------------------------
// Register
// -------------------------
const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const username = document
            .getElementById("registerEmail")
            .value
            .trim();

        const password = document
            .getElementById("registerPassword")
            .value;

        const message = document.getElementById("registerMessage");

        if (username === "" || password === "") {
            message.style.color = "red";
            message.textContent = "Please fill all fields.";
            return;
        }

        const passwordPattern = /^(?=.*\d).{8,}$/;

        if (!passwordPattern.test(password)) {
            message.style.color = "red";
            message.textContent =
                "Password must be at least 8 characters and contain at least one number.";
            return;
        }

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const exists = users.some(
            user => user.username.toLowerCase() === username.toLowerCase()
        );

        if (exists) {
            message.style.color = "red";
            message.textContent = "User already exists.";
            return;
        }

        const hashedPassword = await hashPassword(password);

        users.push({
            username,
            password: hashedPassword
        });

        localStorage.setItem("users", JSON.stringify(users));

        message.style.color = "green";
        message.textContent = "Registration successful! Redirecting...";

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1500);

    });

}

// -------------------------
// Login
// -------------------------
const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const username = document
            .getElementById("loginEmail")
            .value
            .trim();

        const password = document
            .getElementById("loginPassword")
            .value;

        const message = document.getElementById("loginMessage");

        if (username === "" || password === "") {
            message.style.color = "red";
            message.textContent = "Please fill all fields.";
            return;
        }

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const hashedPassword = await hashPassword(password);

        const user = users.find(
            u =>
                u.username.toLowerCase() === username.toLowerCase() &&
                u.password === hashedPassword
        );

        if (!user) {
            message.style.color = "red";
            message.textContent =
                "Invalid username/email or password.";
            return;
        }

        sessionStorage.setItem("loggedInUser", username);

        window.location.href = "sec.html";

    });

}

// -------------------------
// Dashboard Protection
// -------------------------
if (window.location.pathname.includes("sec.html")) {

    const currentUser = sessionStorage.getItem("loggedInUser");

    if (!currentUser) {
        window.location.href = "index.html";
    } else {

        const welcome = document.getElementById("welcomeMessage");

        if (welcome) {
            welcome.textContent =
                "Welcome, " + currentUser + "!";
        }

    }

}

// -------------------------
// Logout
// -------------------------
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function () {

        sessionStorage.removeItem("loggedInUser");

        window.location.href = "index.html";

    });

}