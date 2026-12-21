document.addEventListener("click", (e) => {
  const toggleBtn = e.target.closest(".toggle");
  if (!toggleBtn) return;

  const globalNav = document.querySelector(".list_global");
  if (!globalNav) return;

  const isOpen = globalNav.classList.toggle("active");
  toggleBtn.setAttribute("aria-expanded", String(isOpen));
  toggleBtn.setAttribute(
    "aria-label",
    isOpen ? "メニューを閉じる" : "メニューを開く",
  );
  document.body.style.overflow = isOpen ? "hidden" : "";
});
