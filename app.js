const STORAGE_KEY = "mindshelf-articles-v1";
const THEME_KEY = "mindshelf-theme";

const defaultArticle = {
  id: "fb-reel-1637687220931171",
  title: "Con bò cười đang cười ai?",
  category: "Lịch sử",
  duration: "2 phút 38 giây",
  summary:
    "Câu chuyện hơn 100 năm về logo con bò cười, từ chiến tranh Đức - Pháp đến một thương hiệu phô mai nổi tiếng.",
  content:
`Mọi người có biết con bò cười trên cái hộp phô mai Con Bò Cười được vẽ ra để chọc quê quân Đức không?

Mà để có được nụ cười đó, phải có một ông vua mê lâu đài, hơn 1.000 chiếc xe taxi ở Paris và một cuộc tức kế dài hơn 40 năm.

Ông vua đó là Ludwig II, vua Bavaria, miền Nam nước Đức. Người xây lâu đài Neuschwanstein, nguồn cảm hứng cho lâu đài Disney bây giờ. Ông này rất mê một nhà soạn nhạc tên là Wagner, tới mức ông trả nợ luôn cho ông này.

Rồi đến năm 1870, ông đem vở Valkyrie ra diễn ở Munich. Valkyrie là những nữ thần cưỡi ngựa bay trên chiến trường trong thần thoại Bắc Âu.

Và họ bước ra sân khấu đúng lúc có chuyện lớn. Chỉ vài ba tuần sau buổi diễn, Pháp với Đức đụng độ. Pháp thua, mất vùng Alsace và một phần Lorraine. Khoảng 1,6 triệu người ngủ dậy thấy mình thuộc về nước khác.

Còn phía bên kia, hàng chục xứ sở nhỏ nhờ cuộc thắng này mà hợp lại trở thành nước Đức. Nước Đức có niềm tự hào mới, và nữ thần Valkyrie là một trong số đó.

Còn người Pháp thì ôm cục tức này suốt hơn 40 năm, cho tới ngày hai bên gặp lại nhau. Đó là năm 1914, Thế chiến thứ nhất. Quân Đức vẽ nữ thần Valkyrie lên xe, nhìn oai lắm.

Còn quân Pháp thì lo lắng lính đói, nên gom hơn 1.000 chiếc xe taxi ở Paris. Gỡ ghế ra, gắn móc sắt lên để chở thịt. Và cái đội chở thịt cũng cần có logo.

Họa sĩ Benjamin Rabier vẽ cho họ một con bò cười tòe tác. Lính Pháp đặt tên là "La Vache qui rit", với "vache" trong tiếng Pháp là con bò. Đọc nhại "Valkyrie" thành "Vache qui rit" - kiểu như bên kia có nữ thần thì bên tôi có nữ thần bò. Vậy đó mọi người.

Mà trong cái đội đó có một người không quên được hình ảnh con bò này. Người đó là Léon Bel, một nhà làm phô mai ở vùng núi Jura, gần Thụy Sĩ.

Sau Thế chiến, ông về quê đúng lúc người Thụy Sĩ vừa mang sang cách nấu chảy phô mai rồi đóng hộp để lâu được, không cần tủ lạnh. Một món mới mà chưa có tên, ông nhớ ngay tới con bò trên xe chở thịt.

Vào năm 1921, ông đăng ký cái tên "La Vache qui rit", dịch ra đúng là "Con bò cười". Rồi nhờ chính ông Rabier vẽ thành con bò cười với cái bông tai.

Tưởng vậy là xong câu chuyện, nhưng hơn 20 năm sau nó lại xuất hiện ở một chỗ không ngờ tới. Chỗ đó là trên một chiếc tàu ngầm của Đức.

Thế chiến thứ hai, quân Đức chiếm nước Pháp, tàu của họ thì đậu ngay cảng Pháp. Có một sĩ quan lo lắng vẽ logo của đội lên tàu mình là hình một con bò. Mà anh này mới tới, chưa bao giờ thấy con bò này. Nên ông lấy đại con bò trên hộp phô mai Pháp vẽ lên.

Cả tàu thấy mắc cười quá nên giữ luôn hình ảnh con bò này. Vậy là con bò sinh ra để chọc quê quân Đức, giờ lại nằm trên tàu của chính quân Đức. Rồi những cuộc đụng độ cũng trôi qua. Chỉ có con bò là ở lại thôi.

Giờ nó đã có mặt ở hơn 120 nước. Và từ năm 2011 thì nó được làm ở Bình Dương, nước mình.

Mà chữ "phô mai" mình nói mỗi ngày cũng từ chữ "fromage" của tiếng Pháp mà ra. Nên lần tới khi mọi người ăn phô mai Con Bò Cười, mọi người nhìn kỹ con bò đó nha.

Nó đã cười hơn 100 năm nay rồi. Mà ít ai biết lúc đầu nó đang cười ai.`,
  source: "https://www.facebook.com/reel/1637687220931171",
  favorite: false,
  savedAt: "2026-12-17T23:34:11.412+07:00",
};

let articles = loadArticles();
let currentView = "all";
let currentCategory = "Tất cả";
let searchTerm = "";
let activeArticleId = null;
let recognition = null;
let activeRecognitionTarget = null;

const articleGrid = document.querySelector("#articleGrid");
const emptyState = document.querySelector("#emptyState");
const searchInput = document.querySelector("#searchInput");
const filterChips = document.querySelector("#filterChips");
const categoryNav = document.querySelector("#categoryNav");
const sectionTitle = document.querySelector("#sectionTitle");
const detailPanel = document.querySelector("#detailPanel");
const detailContent = document.querySelector("#detailContent");
const overlay = document.querySelector("#overlay");
const addDialog = document.querySelector("#addDialog");
const addForm = document.querySelector("#addForm");
const toast = document.querySelector("#toast");
const contentInput = document.querySelector("#contentInput");
const voiceStatus = document.querySelector("#voiceStatus");
const spellCheckOutput = document.querySelector("#spellCheckOutput");

const vietnameseCorrections = {
  "khong": "không",
  "biet": "biết",
  "duoc": "được",
  "nguoi": "người",
  "phai": "phải",
  "voi": "với",
  "nhung": "nhưng",
  "cua": "của",
  "mot": "một",
  "thoi": "thôi",
  "nay": "này",
  "day": "đây",
  "nuoc": "nước",
  "ngay": "ngày",
  "nhieu": "nhiều",
  "chuyen": "chuyện",
  "nhu": "như",
  "lai": "lại",
  "dang": "đang",
  "den": "đến",
  "chu": "chữ",
  "phomai": "phô mai",
  "thuy": "Thụy",
  "duc": "Đức",
  "phap": "Pháp",
};

function loadArticles() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved) && saved.length) return saved;
  } catch (error) {
    console.warn("Không thể đọc dữ liệu đã lưu:", error);
  }
  return [defaultArticle];
}

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Vừa lưu";
  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function getCategories() {
  return [...new Set(articles.map((article) => article.category).filter(Boolean))].sort(
    (a, b) => a.localeCompare(b, "vi"),
  );
}

function getFilteredArticles() {
  const now = Date.now();
  return articles.filter((article) => {
    const haystack = `${article.title} ${article.summary} ${article.content} ${article.category}`.toLowerCase();
    const matchesSearch = haystack.includes(searchTerm.toLowerCase());
    const matchesCategory =
      currentCategory === "Tất cả" || article.category === currentCategory;
    const matchesView =
      currentView !== "favorites" ||
      article.favorite ||
      currentView === "recent";
    const matchesRecent =
      currentView !== "recent" ||
      now - new Date(article.savedAt).getTime() <= 1000 * 60 * 60 * 24 * 30;

    return matchesSearch && matchesCategory && matchesView && matchesRecent;
  });
}

function render() {
  const filtered = getFilteredArticles();
  const categories = getCategories();

  articleGrid.innerHTML = filtered
    .map(
      (article) => `
        <article class="article-card">
          <div class="card-top">
            <span class="category-pill">${escapeHtml(article.category)}</span>
            <button class="favorite-button ${article.favorite ? "active" : ""}" type="button"
              data-favorite="${article.id}" aria-label="${article.favorite ? "Bỏ yêu thích" : "Yêu thích"}">
              ${article.favorite ? "★" : "☆"}
            </button>
          </div>
          <h3>${escapeHtml(article.title)}</h3>
          <p>${escapeHtml(article.summary)}</p>
          <div class="card-footer">
            <span>${escapeHtml(article.duration || "Không rõ thời lượng")} · ${formatDate(article.savedAt)}</span>
            <button class="open-button" type="button" data-open="${article.id}">Đọc ngay →</button>
          </div>
        </article>
      `,
    )
    .join("");

  emptyState.hidden = filtered.length > 0;
  articleGrid.hidden = filtered.length === 0;

  categoryNav.innerHTML = ["Tất cả", ...categories]
    .map((category) => {
      const count =
        category === "Tất cả"
          ? articles.length
          : articles.filter((article) => article.category === category).length;
      return `
        <button class="category-link ${currentCategory === category ? "active" : ""}"
          type="button" data-category="${escapeHtml(category)}">
          <span>${escapeHtml(category)}</span><span class="category-count">${count}</span>
        </button>`;
    })
    .join("");

  filterChips.innerHTML = ["Tất cả", ...categories]
    .map(
      (category) =>
        `<button class="filter-chip ${currentCategory === category ? "active" : ""}"
          type="button" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>`,
    )
    .join("");

  document.querySelector("#articleCount").textContent = articles.length;
  document.querySelector("#favoriteCount").textContent = articles.filter(
    (article) => article.favorite,
  ).length;
  document.querySelector("#categoryCount").textContent = categories.length;

  const viewLabels = {
    all: "Tất cả kiến thức",
    favorites: "Kiến thức yêu thích",
    recent: "Kiến thức gần đây",
  };
  sectionTitle.textContent =
    currentCategory === "Tất cả" ? viewLabels[currentView] : currentCategory;

  document.querySelectorAll(".nav-item").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === currentView);
  });
}

function openDetail(id) {
  const article = articles.find((item) => item.id === id);
  if (!article) return;
  activeArticleId = id;
  detailContent.innerHTML = `
    <span class="category-pill">${escapeHtml(article.category)}</span>
    <h2>${escapeHtml(article.title)}</h2>
    <p class="detail-summary">${escapeHtml(article.summary)}</p>
    <div class="script-text">${escapeHtml(article.content)}</div>
    ${
      article.source
        ? `<a class="source-link" href="${escapeHtml(article.source)}" target="_blank" rel="noreferrer">Mở nguồn gốc ↗</a>`
        : ""
    }
  `;
  document.querySelector("#favoriteDetail").textContent = article.favorite ? "★" : "☆";
  detailPanel.classList.add("open");
  detailPanel.setAttribute("aria-hidden", "false");
  overlay.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeDetail() {
  detailPanel.classList.remove("open");
  detailPanel.setAttribute("aria-hidden", "true");
  overlay.hidden = true;
  document.body.style.overflow = "";
  activeArticleId = null;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function initializeSpeechRecognition() {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) return null;

  const instance = new SpeechRecognition();
  instance.lang = "vi-VN";
  instance.continuous = true;
  instance.interimResults = true;
  instance.maxAlternatives = 1;
  return instance;
}

function startVoiceInput(target, button) {
  if (!recognition) recognition = initializeSpeechRecognition();
  if (!recognition) {
    showToast("Trình duyệt này chưa hỗ trợ nhập bằng giọng nói");
    return;
  }

  if (activeRecognitionTarget) {
    recognition.stop();
    activeRecognitionTarget = null;
    button.classList.remove("listening");
    return;
  }

  activeRecognitionTarget = target;
  button.classList.add("listening");
  voiceStatus.textContent = "Đang nghe...";

  recognition.onresult = (event) => {
    let finalText = "";
    let interimText = "";
    for (let i = event.resultIndex; i < event.results.length; i += 1) {
      const transcript = event.results[i][0].transcript;
      if (event.results[i].isFinal) finalText += transcript;
      else interimText += transcript;
    }

    if (target === searchInput) {
      target.value = `${target.value}${finalText}`.trimStart();
      searchTerm = target.value.trim();
      render();
    } else if (finalText) {
      const spacer = target.value && !target.value.endsWith(" ") ? " " : "";
      target.value += `${spacer}${finalText.trim()}`;
    }

    if (interimText) voiceStatus.textContent = `Đang nghe: ${interimText}`;
  };

  recognition.onerror = (event) => {
    const messages = {
      "not-allowed": "Cần cấp quyền microphone để nhập bằng giọng nói",
      "no-speech": "Không nghe thấy giọng nói",
      "audio-capture": "Không tìm thấy microphone",
      network: "Lỗi mạng khi nhận dạng giọng nói",
    };
    showToast(messages[event.error] || "Không thể nhận dạng giọng nói");
  };

  recognition.onend = () => {
    activeRecognitionTarget = null;
    button.classList.remove("listening");
    voiceStatus.textContent = "";
  };

  try {
    recognition.start();
  } catch (error) {
    console.warn("Không thể bắt đầu nhận dạng giọng nói:", error);
    showToast("Không thể bật microphone");
  }
}

function checkVietnameseSpelling(text) {
  const words = text.match(/[A-Za-zÀ-ỹ]+/g) || [];
  const issues = [];
  const seen = new Set();

  words.forEach((word) => {
    const lower = word.toLocaleLowerCase("vi-VN");
    const suggestion = vietnameseCorrections[lower];
    if (suggestion && !seen.has(lower)) {
      seen.add(lower);
      issues.push({ word, suggestion });
    }
  });

  const repeated = text.match(/\b([A-Za-zÀ-ỹ]+)(?:\s+\1\b)/giu) || [];
  repeated.forEach((match) => {
    const word = match.split(/\s+/)[0];
    if (!seen.has(word.toLocaleLowerCase("vi-VN"))) {
      seen.add(word.toLocaleLowerCase("vi-VN"));
      issues.push({ word, suggestion: `${word} (lặp từ)` });
    }
  });

  return issues;
}

function runSpellCheck() {
  const text = contentInput.value.trim();
  if (!text) {
    spellCheckOutput.hidden = false;
    spellCheckOutput.innerHTML = "<p>Hãy nhập nội dung trước khi kiểm tra.</p>";
    return;
  }

  const issues = checkVietnameseSpelling(text);
  spellCheckOutput.hidden = false;
  if (!issues.length) {
    spellCheckOutput.innerHTML =
      "<p>Không phát hiện lỗi phổ biến. Hãy đọc lại tên riêng và câu văn vì công cụ chưa hiểu toàn bộ ngữ cảnh.</p>";
    return;
  }

  spellCheckOutput.innerHTML = `
    <p>Tìm thấy ${issues.length} gợi ý. Nhấn vào gợi ý để thay thế:</p>
    ${issues
      .map(
        ({ word, suggestion }) =>
          `<button class="spell-suggestion" type="button" data-correction="${escapeHtml(word)}" data-suggestion="${escapeHtml(suggestion)}">
            ${escapeHtml(word)} → <strong>${escapeHtml(suggestion)}</strong>
          </button>`,
      )
      .join("")}
  `;
}

function applyCorrection(button) {
  const word = button.dataset.correction;
  const suggestion = button.dataset.suggestion;
  if (suggestion.includes("(lặp từ)")) {
    const pattern = new RegExp(`\\b${word}\\s+${word}\\b`, "giu");
    contentInput.value = contentInput.value.replace(pattern, word);
  } else {
    const pattern = new RegExp(`\\b${word}\\b`, "giu");
    contentInput.value = contentInput.value.replace(pattern, suggestion);
  }
  runSpellCheck();
}

function speakArticle() {
  const article = articles.find((item) => item.id === activeArticleId);
  if (!article || !("speechSynthesis" in window)) {
    showToast("Trình duyệt này chưa hỗ trợ đọc bằng giọng nói");
    return;
  }

  if (window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
    document.querySelector("#speakDetail").textContent = "Nghe script";
    return;
  }

  const utterance = new SpeechSynthesisUtterance(article.content);
  utterance.lang = "vi-VN";
  utterance.rate = 0.92;
  utterance.pitch = 1;
  utterance.onend = () =>
    (document.querySelector("#speakDetail").textContent = "Nghe script");
  document.querySelector("#speakDetail").textContent = "Dừng đọc";
  window.speechSynthesis.speak(utterance);
}

function toggleFavorite(id) {
  const article = articles.find((item) => item.id === id);
  if (!article) return;
  article.favorite = !article.favorite;
  persist();
  render();
  if (activeArticleId === id) {
    document.querySelector("#favoriteDetail").textContent = article.favorite ? "★" : "☆";
  }
  showToast(article.favorite ? "Đã thêm vào yêu thích" : "Đã bỏ khỏi yêu thích");
}

async function copyActiveArticle() {
  const article = articles.find((item) => item.id === activeArticleId);
  if (!article) return;
  try {
    await navigator.clipboard.writeText(article.content);
    showToast("Đã sao chép script");
  } catch (error) {
    console.warn("Không thể sao chép:", error);
    showToast("Trình duyệt không cho phép sao chép");
  }
}

function setView(view) {
  currentView = view;
  currentCategory = "Tất cả";
  render();
  document.querySelector(".sidebar").classList.remove("open");
}

function setCategory(category) {
  currentCategory = category;
  render();
}

document.addEventListener("click", (event) => {
  const openButton = event.target.closest("[data-open]");
  const favoriteButton = event.target.closest("[data-favorite]");
  const categoryButton = event.target.closest("[data-category]");
  const viewButton = event.target.closest("[data-view]");

  if (openButton) openDetail(openButton.dataset.open);
  if (favoriteButton) toggleFavorite(favoriteButton.dataset.favorite);
  if (categoryButton) setCategory(categoryButton.dataset.category);
  if (viewButton) setView(viewButton.dataset.view);
});

searchInput.addEventListener("input", () => {
  searchTerm = searchInput.value.trim();
  render();
});

document.querySelector("#addButton").addEventListener("click", () => addDialog.showModal());
document.querySelector("#closeDialog").addEventListener("click", () => addDialog.close());
document.querySelector("#cancelDialog").addEventListener("click", () => addDialog.close());
document.querySelector("#closeDetail").addEventListener("click", closeDetail);
overlay.addEventListener("click", closeDetail);
document.querySelector("#favoriteDetail").addEventListener("click", () => {
  if (activeArticleId) toggleFavorite(activeArticleId);
});
document.querySelector("#copyDetail").addEventListener("click", copyActiveArticle);
document.querySelector("#speakDetail").addEventListener("click", speakArticle);
document.querySelector("#voiceDictateButton").addEventListener("click", (event) =>
  startVoiceInput(contentInput, event.currentTarget),
);
document.querySelector("#voiceSearchButton").addEventListener("click", (event) =>
  startVoiceInput(searchInput, event.currentTarget),
);
document.querySelector("#spellCheckButton").addEventListener("click", runSpellCheck);

spellCheckOutput.addEventListener("click", (event) => {
  const button = event.target.closest("[data-correction]");
  if (button) applyCorrection(button);
});

addForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(addForm);
  const article = {
    id: `article-${Date.now()}`,
    title: formData.get("title").trim(),
    category: formData.get("category").trim(),
    duration: formData.get("duration").trim(),
    summary: formData.get("summary").trim(),
    content: formData.get("content").trim(),
    source: formData.get("source").trim(),
    favorite: false,
    savedAt: new Date().toISOString(),
  };

  articles.unshift(article);
  persist();
  addForm.reset();
  addDialog.close();
  currentView = "all";
  currentCategory = "Tất cả";
  render();
  showToast("Đã lưu kiến thức mới");
});

document.querySelector("#exportButton").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(articles, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `mindshelf-${new Date().toISOString().slice(0, 10)}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
  showToast("Đã tải bản sao lưu");
});

document.querySelector("#importInput").addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    const imported = JSON.parse(await file.text());
    if (!Array.isArray(imported) || imported.some((item) => !item.id || !item.title)) {
      throw new Error("Cấu trúc dữ liệu không hợp lệ");
    }
    articles = imported;
    persist();
    render();
    showToast("Đã khôi phục dữ liệu");
  } catch (error) {
    console.warn("Không thể nhập dữ liệu:", error);
    showToast("File sao lưu không hợp lệ");
  } finally {
    event.target.value = "";
  }
});

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(THEME_KEY, theme);
  document.querySelector("#themeIcon").textContent = theme === "dark" ? "☀" : "☾";
  document.querySelector("#themeText").textContent =
    theme === "dark" ? "Chế độ sáng" : "Chế độ tối";
}

document.querySelector("#themeToggle").addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

document.querySelector("#menuButton").addEventListener("click", () => {
  document.querySelector(".sidebar").classList.toggle("open");
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape") {
    if (detailPanel.classList.contains("open")) closeDetail();
    document.querySelector(".sidebar").classList.remove("open");
  }
});

setTheme(localStorage.getItem(THEME_KEY) || "light");
render();
