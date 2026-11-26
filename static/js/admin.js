// admin.js — мелкие удобства CMS (подтверждения, счётчики символов)
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("form[method='post']").forEach(f => {
    if (f.dataset.confirm) {
      f.addEventListener("submit", e => {
        if (!confirm(f.dataset.confirm)) e.preventDefault();
      });
    }
  });
});
