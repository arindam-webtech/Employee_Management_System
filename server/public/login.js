const loginForm = document.getElementById("loginForm");
const messageEl = document.getElementById("message");

const setMessage = (text, type) => {
  messageEl.textContent = text;
  messageEl.className = `message ${type || ""}`.trim();
};

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  try {
    const response = await fetch("/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      setMessage(data.error || "Login failed.", "error");
      return;
    }

    setMessage(data.message || "Login successful.", "success");
    window.location.href = "/dashboard.html";
  } catch (error) {
    setMessage("Unable to connect to server.", "error");
  }
});
