export function isDark() {
  return document.documentElement.classList.contains("dark");
}

export function setDark(enabled) {
  document.documentElement.classList.toggle("dark", enabled);
}

export function toggleDark() {
  setDark(!isDark());
}