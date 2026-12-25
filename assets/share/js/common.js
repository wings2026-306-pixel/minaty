// トグル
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
//news
(() => {
  const selectEl = document.getElementById("category_select");
  const cards = Array.from(document.querySelectorAll(".news_layout > figure"));
  const pageButtons = Array.from(
    document.querySelectorAll(".pagination .page_btn"),
  );

  if (!selectEl || cards.length === 0) return;

  const PER_PAGE = 12; // 1ページに表示する件数
  let currentCategory = "all";
  let currentPage = 1;

  const CATEGORY_MAP = {
    採用: "recruit",
    お知らせ: "info",
    コラム: "column",
  };

  function getCardCategory(card) {
    const labelEl = card.querySelector(".ttl_com_13");
    const text = labelEl ? labelEl.textContent.trim() : "";
    return CATEGORY_MAP[text] || "";
  }

  function getFilteredCards() {
    if (currentCategory === "all") return cards;
    return cards.filter((card) => getCardCategory(card) === currentCategory);
  }

  function getMaxPage(totalItems) {
    const totalPages = Math.max(1, Math.ceil(totalItems / PER_PAGE));
    // HTML側のボタン数（例: 3）より記事が少ない場合でも、空ページを押せるようにしたいなら Math.max(totalPages, 3) にする
    return totalPages;
  }

  function updatePaginationButtons(totalItems) {
    const prevBtn = pageButtons.find((btn) => btn.dataset.page === "prev");
    const nextBtn = pageButtons.find((btn) => btn.dataset.page === "next");
    const maxPage = getMaxPage(totalItems);

    pageButtons.forEach((btn) => {
      const pageVal = btn.dataset.page;
      if (pageVal === "prev" || pageVal === "next") return;

      const pageNum = Number(pageVal);
      const isActive = pageNum === currentPage;

      btn.classList.toggle("is-active", isActive);
      if (isActive) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    if (prevBtn) prevBtn.disabled = currentPage <= 1;
    if (nextBtn) nextBtn.disabled = currentPage >= maxPage;
  }

  function renderNews() {
    const filtered = getFilteredCards();
    const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));

    if (currentPage > totalPages) {
      currentPage = totalPages;
    }

    const start = (currentPage - 1) * PER_PAGE;
    const end = start + PER_PAGE;
    const visibleSet = new Set(filtered.slice(start, end));

    cards.forEach((card) => {
      card.hidden = !visibleSet.has(card);
    });

    updatePaginationButtons(filtered.length);
  }

  selectEl.addEventListener("change", (e) => {
    currentCategory = e.target.value;
    currentPage = 1;
    renderNews();
  });

  pageButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const pageVal = btn.dataset.page;
      const totalItems = getFilteredCards().length;
      const totalPages = Math.max(1, Math.ceil(totalItems / PER_PAGE));

      if (pageVal === "prev") {
        currentPage = Math.max(1, currentPage - 1);
      } else if (pageVal === "next") {
        currentPage = Math.min(totalPages, currentPage + 1);
      } else {
        currentPage = Number(pageVal);
      }

      renderNews();

      // ページ切り替え後に上部へスクロール
      window.scrollTo({
        top: 0,
        behavior: "smooth", // パッと戻したい場合は "auto" に変更
      });
    });
  });

  renderNews();
})();

// works
(() => {
  const cards = Array.from(document.querySelectorAll(".works_layout > figure"));
  const pagination = document.querySelector(".pagination");
  const pageButtons = Array.from(
    document.querySelectorAll(".pagination .page_btn"),
  );

  // このページに一覧がなければ何もしない（ハンバーガーJS等と共存）
  if (!pagination || cards.length === 0) return;

  const PER_PAGE = 12; // 4列×3行（36件でちょうど3ページ。16件にしたい場合は 16 に変更）
  let currentPage = 1;

  function getTotalPages() {
    return Math.max(1, Math.ceil(cards.length / PER_PAGE));
  }

  function updatePaginationButtons(totalPages) {
    const prevBtn = pageButtons.find((btn) => btn.dataset.page === "prev");
    const nextBtn = pageButtons.find((btn) => btn.dataset.page === "next");

    pageButtons.forEach((btn) => {
      const pageVal = btn.dataset.page;
      if (pageVal === "prev" || pageVal === "next") return;

      const pageNum = Number(pageVal);
      const isActive = pageNum === currentPage;

      btn.classList.toggle("is-active", isActive);
      if (isActive) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    if (prevBtn) prevBtn.disabled = currentPage <= 1;
    if (nextBtn) nextBtn.disabled = currentPage >= totalPages;
  }

  function renderWorks() {
    const totalPages = getTotalPages();
    if (currentPage > totalPages) currentPage = totalPages;

    const start = (currentPage - 1) * PER_PAGE;
    const end = start + PER_PAGE;

    cards.forEach((card, index) => {
      card.hidden = index < start || index >= end;
    });

    updatePaginationButtons(totalPages);
  }

  pageButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const pageVal = btn.dataset.page;
      const totalPages = getTotalPages();

      if (pageVal === "prev") {
        currentPage = Math.max(1, currentPage - 1);
      } else if (pageVal === "next") {
        currentPage = Math.min(totalPages, currentPage + 1);
      } else {
        currentPage = Number(pageVal);
      }

      renderWorks();

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  });

  renderWorks();
})();
