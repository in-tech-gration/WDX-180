const html = `
  <div class="dark-light">
    <svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"
      stroke-linejoin="round">
      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
    </svg>
  </div>
`
const userSettingsEl = document.querySelector(".user-settings");

userSettingsEl.innerHTML = html;

const toggleButton = document.querySelector(".dark-light");
document.body.classList.add("dark-mode");

const toggleDarkMode = () => {
  document.body.classList.toggle("dark-mode");
}
toggleButton.addEventListener("click", toggleDarkMode);
