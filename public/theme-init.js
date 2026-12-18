try {
  const savedTheme = localStorage.getItem('salatsign-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    document.documentElement.dataset.theme = savedTheme;
  }
} catch {
  // Keep the default dark theme when storage is unavailable.
}
