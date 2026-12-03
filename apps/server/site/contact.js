const form = document.getElementById("contact");
const status = document.getElementById("contactStatus");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  status.textContent = "Envoi...";
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error ?? data.message ?? "Envoi impossible.");
    form.reset();
    status.textContent = "Message envoyé, merci.";
  } catch (err) {
    status.textContent = err.message;
  }
});
