const API = "http://127.0.0.1:8000";

async function login() {
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;
  const errEl = document.getElementById("login-error");

  try {
    const res = await fetch(`${API}/users/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    if (res.ok) {
      localStorage.setItem("user", JSON.stringify(data));
      location.href = "/";
    } else {
      errEl.textContent = data.detail || "Login failed.";
      errEl.classList.remove("hidden");
    }
  } catch (e) {
    errEl.textContent = "Could not connect to server.";
    errEl.classList.remove("hidden");
  }
}

async function register() {
  const name = document.getElementById("reg-name").value;
  const email = document.getElementById("reg-email").value;
  const password = document.getElementById("reg-password").value;
  const errEl = document.getElementById("reg-error");
  const successEl = document.getElementById("reg-success");

  try {
    const res = await fetch(`${API}/users/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();
    if (res.ok) {
      successEl.textContent = "Account created! Redirecting to login...";
      successEl.classList.remove("hidden");
      errEl.classList.add("hidden");
      setTimeout(() => location.href = "/login", 1500);
    } else {
      errEl.textContent = data.detail || "Registration failed.";
      errEl.classList.remove("hidden");
    }
  } catch (e) {
    errEl.textContent = "Could not connect to server.";
    errEl.classList.remove("hidden");
  }
}
