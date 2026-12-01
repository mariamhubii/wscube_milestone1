// Dark is the default. Use light only if the visitor chose light before.
if (localStorage.getItem('theme') !== 'light') {
  document.documentElement.classList.add('dark');
}

// Runs when the Dark / Light button is clicked
function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}
