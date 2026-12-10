const dialog = document.getElementById("feedback");

if (dialog) {
  const form = document.getElementById("feedback-form");

  const open = () => {
    if (!dialog.open) dialog.showModal();
  };
  const close = () => dialog.close();

  // ссылка «Обратная связь» в меню
  document.querySelectorAll('a[href$="#feedback"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      open();
    });
  });

  // переход с других страниц по index.html#feedback
  if (location.hash === "#feedback") open();

  // крестик
  document.getElementById("feedback-close").addEventListener("click", close);

  // клик по затемнённому фону (Esc закрывает само)
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) close();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("fb-name").value.trim();
    alert("Спасибо, " + name + "! Мы свяжемся с вами.");
    form.reset();
    close();
  });
}
