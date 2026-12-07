// Find the dark mode button
const themeToggle = document.getElementById("theme-toggle");

// Access the HTML element
const root = document.documentElement;

// Set the correct icon when the page loads
themeToggle.textContent =
  root.classList.contains("dark-mode") ? "☀️" : "🌙";

// Set the correct tooltip when the page loads
themeToggle.title = root.classList.contains("dark-mode")
  ? "Switch to light mode"
  : "Switch to dark mode";

// Switch between light and dark mode
themeToggle.addEventListener("click", () => {
  root.classList.toggle("dark-mode");

  if (root.classList.contains("dark-mode")) {
    // Save dark mode and update the button
    localStorage.setItem("theme", "dark");
    themeToggle.textContent = "☀️";
    themeToggle.title = "Switch to light mode";
  } else {
    // Save light mode and update the button
    localStorage.setItem("theme", "light");
    themeToggle.textContent = "🌙";
    themeToggle.title = "Switch to dark mode";
  }
});