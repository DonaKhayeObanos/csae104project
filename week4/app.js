
const authModal = document.querySelector("#authModal");
const loginScreen = document.querySelector("#loginScreen");
const registerScreen = document.querySelector("#registerScreen");

const loginButton = document.querySelector("#loginButton");
const logoutButton = document.querySelector("#logoutButton");
const closeModal = document.querySelector("#closeModal");
const welcomeText = document.querySelector("#welcomeText");

const regForm = document.querySelector("#regForm");
const logForm = document.querySelector("#logForm");

const regMsg = document.querySelector("#regMsg");
const logMsg = document.querySelector("#logMsg");

const getUsers = () => {
    try {
        return JSON.parse(localStorage.getItem("users")) ?? [];
    } catch {
        return [];
    }
};

const openModal = (screen) => {
    authModal.classList.remove("hidden");
    loginScreen.classList.toggle("hidden", screen !== "login");
    registerScreen.classList.toggle("hidden", screen !== "register");
    regMsg.textContent = "";
    logMsg.textContent = "";
};

const hideModal = () => {
    authModal.classList.add("hidden");
};

const updateHeader = () => {
    const user = JSON.parse(sessionStorage.getItem("currentUser"));

    loginButton.classList.toggle("hidden", Boolean(user));
    logoutButton.classList.toggle("hidden", !user);
    welcomeText.classList.toggle("hidden", !user);

    if (user) {
        welcomeText.textContent = `Welcome, ${user.name}`;
    }
};

loginButton.addEventListener("click", () => openModal("login"));

closeModal.addEventListener("click", hideModal);

authModal.addEventListener("click", (e) => {
    if (e.target === authModal) {
        hideModal();
    }
});

document.querySelector("#toRegister").addEventListener("click", (e) => {
    e.preventDefault();
    openModal("register");
});

document.querySelector("#toLogin").addEventListener("click", (e) => {
    e.preventDefault();
    openModal("login");
});

regForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const f = regForm.elements;

    if (f.password.value.length < 8) {
        regMsg.textContent = "Password must be at least 8 characters.";
        return;
    }

    if (f.password.value !== f.confirm.value) {
        regMsg.textContent = "Passwords do not match.";
        return;
    }

    const email = f.email.value.trim().toLowerCase();
    const users = getUsers();

    if (users.some((u) => u.email === email)) {
        regMsg.textContent = "Email already used.";
        return;
    }

    users.push({
        name: f.name.value.trim(),
        email,
        password: f.password.value
    });

    localStorage.setItem("users", JSON.stringify(users));

    regForm.reset();
    openModal("login");
    logMsg.textContent = "Account created! Please log in.";
});

logForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const f = logForm.elements;
    const email = f.email.value.trim().toLowerCase();

    const user = getUsers().find((u) =>
        u.email === email && u.password === f.password.value
    );

    if (!user) {
        logMsg.textContent = "Wrong email or password.";
        return;
    }

    sessionStorage.setItem("currentUser", JSON.stringify({
        name: user.name,
        email: user.email
    }));

    logForm.reset();
    hideModal();
    updateHeader();
});

logoutButton.addEventListener("click", () => {
    sessionStorage.removeItem("currentUser");
    updateHeader();
});

const themeToggle = document.querySelector("#themeToggle");
const root = document.documentElement;

const systemDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
).matches;

const savedTheme = localStorage.getItem("theme");

const setTheme = (name) => {
    root.dataset.theme = name;
    themeToggle.textContent = name === "dark" ? "Light" : "Dark";
    localStorage.setItem("theme", name);
};

setTheme(savedTheme ?? (systemDark ? "dark" : "light"));

themeToggle.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
});

updateHeader();

document.body.classList.add("loading");

window.addEventListener("load", () => {
    setTimeout(() => {
        document.querySelector("#splash").classList.add("hidden");
        document.body.classList.remove("loading");
    }, 1500);
});

const searchInput = document.querySelector("#searchInput");

searchInput.addEventListener("input", () => {
    const searchValue = searchInput.value.toLowerCase().trim();

    document.querySelectorAll(".notice").forEach((notice) => {
        const matches = notice.textContent.toLowerCase().includes(searchValue);
        notice.classList.toggle("hidden", !matches);
    });

    document.querySelectorAll("#deadlines tbody tr").forEach((row) => {
        const matches = row.textContent.toLowerCase().includes(searchValue);
        row.classList.toggle("hidden", !matches);
    });
});
