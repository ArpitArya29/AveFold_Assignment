// Edit this object to customize the profile. Skills can contain any number of entries.
const profile = {
  name: "Arpit Aryan",
  role: "Full Stack Developer",
  skills: ["Javacript", "Node.js", "React.js", "Java"]
};

const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");

document.getElementById("profile-name").textContent = profile.name;
document.getElementById("profile-role").textContent = profile.role;
document.getElementById("avatar").textContent = profile.name.trim()
  .split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0].toUpperCase()).join("");

const skillsList = document.getElementById("skills-list");
profile.skills.forEach(skill => {
  const item = document.createElement("li");
  item.textContent = skill;
  skillsList.appendChild(item);
});

function setTheme(theme) {
  const dark = theme === "dark";
  root.dataset.theme = dark ? "dark" : "light";
  toggle.setAttribute("aria-pressed", String(dark));
  toggle.textContent = dark ? "Light mode" : "Dark mode";
}

let savedTheme;
try { savedTheme = localStorage.getItem("profile-theme"); } catch (error) { /* Storage may be unavailable for local files. */ }
const systemPrefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
setTheme(savedTheme === "dark" || savedTheme === "light" ? savedTheme : systemPrefersDark ? "dark" : "light");

toggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
  try { localStorage.setItem("profile-theme", nextTheme); } catch (error) { /* Toggle still works without storage. */ }
});
