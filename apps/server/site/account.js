// Account button (every page) and the /compte page. The game's web version keeps the session
// under the same key on this site, so being signed in here and in the game is the same thing.
const ACCOUNT_KEY = "gambitlab_account_v1";
const PENDING_KEY = "gambitlab_login_pending";
const read = () => {
  try {
    return JSON.parse(localStorage.getItem(ACCOUNT_KEY) || "null");
  } catch {
    return null;
  }
};
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const signed = read()?.account;

// Top right: an empty round when signed out, the initial when signed in
const btn = document.querySelector("[data-account]");
if (btn && signed) {
  btn.classList.add("signed");
  btn.title = `Connecté : ${signed.name}`;
  btn.setAttribute("aria-label", `Mon compte (${signed.name})`);
  btn.querySelector("[data-initial]").textContent = (signed.name || "?").slice(0, 1).toUpperCase();
}

const page = document.querySelector("[data-account-page]");
if (page) {
  if (signed) {
    page.innerHTML = `<h1>Bonjour ${esc(signed.name)}</h1>
<p>Tu es connecté à ton compte GambitLab${signed.identities?.length ? ` avec ${signed.identities.map((i) => esc(i.login)).join(", ")}` : ""}.</p>
<p class="muted">Tes amis, tes messages et tes invitations sont dans le jeu, bouton Amis en haut. Pour te déconnecter, exporter ou supprimer ton compte : ton profil dans le jeu.</p>
<p><a class="btn" href="/app/">Ouvrir le jeu</a></p>`;
  } else {
    const list = page.querySelector("[data-providers]");
    fetch("/api/auth/providers")
      .then((r) => r.json())
      .then((providers) => {
        if (!providers.length) {
          list.innerHTML = `<p class="muted">La connexion n'est pas encore ouverte.</p>`;
          return;
        }
        list.innerHTML = providers
          .map((p) => `<button class="btn" type="button" data-provider="${esc(p.id)}">Continuer avec ${esc(p.label)}</button>`)
          .join("");
        list.querySelectorAll("[data-provider]").forEach((b) =>
          b.addEventListener("click", async () => {
            b.disabled = true;
            b.textContent = "Redirection...";
            try {
              const res = await fetch("/api/auth/requests", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ provider: b.dataset.provider, name: "", web: true }),
              });
              const login = await res.json();
              if (!res.ok) throw new Error(login.error || "Connexion impossible.");
              // The game picks the sign-in up on its return from the provider
              sessionStorage.setItem(PENDING_KEY, JSON.stringify(login));
              location.assign(login.url);
            } catch (err) {
              b.disabled = false;
              b.textContent = err.message;
            }
          }),
        );
      })
      .catch(() => {
        list.innerHTML = `<p class="muted">Serveur injoignable, réessaie dans un instant.</p>`;
      });
  }
}
