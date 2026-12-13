const languageButton = document.querySelector(".language-toggle");
// Measure natural content first, then give every record the tallest required height.
// Recalculate on language/font/viewport changes so equal sizing never clips text.
function equalizeRecordHeights() {
  if (window.matchMedia('(max-width: 680px)').matches) {
    const records = [...document.querySelectorAll('#about .school-card, #work .publication-item, #work .conference-item, #honors .timeline-item, #experience .timeline-item')];
    document.documentElement.style.removeProperty('--mobile-record-height');
    document.documentElement.style.removeProperty('--record-height');
    const heights = records.map(r => r.getBoundingClientRect().height).filter(h => h > 0);
    if (heights.length) document.documentElement.style.setProperty('--mobile-record-height', Math.ceil(Math.max(...heights)) + 'px');
    return;
  }
  document.documentElement.style.removeProperty('--mobile-record-height');
  const records = [...document.querySelectorAll('#about .school-card, #work .publication-item, #experience .timeline-item:not(.image-card)')];
  if (!records.length) return;
  document.documentElement.style.removeProperty('--record-height');
  const height = Math.ceil(Math.max(...records.map(record => record.getBoundingClientRect().height)));
  document.documentElement.style.setProperty('--record-height', `${height}px`);
}
window.addEventListener('resize', equalizeRecordHeights);
window.addEventListener('load', equalizeRecordHeights);
document.fonts?.ready.then(equalizeRecordHeights);

// Native dialog provides keyboard focus management and Escape-to-close.
const imageDialog = document.createElement('dialog');
imageDialog.className = 'image-dialog';
imageDialog.setAttribute('aria-label', '图片预览');
imageDialog.innerHTML = '<button class="image-dialog-close" type="button" aria-label="关闭图片">×</button><img alt="">';
document.body.append(imageDialog);
imageDialog.querySelector('.image-dialog-close').addEventListener('click', () => imageDialog.close());
imageDialog.addEventListener('click', event => { if (event.target === imageDialog) imageDialog.close(); });
document.querySelectorAll('#work .conference-item .image-preview').forEach(button => {
  const label = document.createElement('span');
  label.textContent = '会议相册';
  button.append(label);
});
document.querySelectorAll('.image-preview').forEach(button => button.addEventListener('click', () => {
  const source = button.querySelector('img');
  const enlarged = imageDialog.querySelector('img');
  enlarged.src = source.src;
  enlarged.alt = source.alt;
  imageDialog.showModal();
}));
let currentLanguage = "en";

const cvButton = document.createElement("a");
cvButton.className = "header-link cv-download";
cvButton.href = "RESUME.pdf";
cvButton.download = "RESUME.pdf";
cvButton.addEventListener("click", event => {
  const password = window.prompt("Enter the CV password:");
  if (password !== "2026") { event.preventDefault(); if (password !== null) window.alert("Incorrect password."); }
});
cvButton.innerHTML = '<svg class="cv-icon" viewBox="0 0 24 28" aria-hidden="true" focusable="false"><path d="M4 1.5h10l6 6v19H4z"/><path d="M14 1.5v6h6"/><text x="12" y="20" text-anchor="middle">PDF</text></svg><span>Download CV</span>';
document.querySelector(".header-actions").insertBefore(cvButton, languageButton);

document.body.classList.add("home-page");
const siteSections = [
  { anchor: "#about", number: "01", zh: "教育背景", en: "Education" },
  { anchor: "#work", number: "02", zh: "学术成果", en: "Work" },
  { anchor: "#honors", number: "03", zh: "荣誉奖励", en: "Honors" },
  { anchor: "#experience", number: "04", zh: "学术经历", en: "Experience" },
];

const mobileQuery = window.matchMedia("(max-width: 680px)");
function syncDeviceMode() {
  const device = mobileQuery.matches ? "mobile" : "desktop";
  document.documentElement.dataset.device = device;
  document.body.classList.toggle("is-mobile", device === "mobile");
}
syncDeviceMode();
mobileQuery.addEventListener("change", syncDeviceMode);

const sectionNav = document.createElement("nav");
sectionNav.className = "section-nav";
sectionNav.setAttribute("aria-label", "Section navigation");
sectionNav.innerHTML = siteSections
  .map((section, index) => {
    return `<a class="section-switch${index === 0 ? " is-current" : ""}" href="${section.anchor}"><small>${section.number}</small><span data-zh="${section.zh}" data-en="${section.en}">${section.zh}</span></a>`;
  })
  .join("");
document.querySelector(".header-actions").prepend(sectionNav);

const mascot = document.createElement("aside");
mascot.className = "mascot";
mascot.setAttribute("aria-label", "Website mascot");
mascot.innerHTML = `
  <div class="mascot-speech" data-zh="嗨，欢迎来访！" data-en="Hi, welcome!">嗨，欢迎来访！</div>
  <button class="mascot-character" type="button" aria-label="Say hi">
    <img src="网站图标/Q版形象-透明.png" alt="肖友凯的 Q 版形象" data-zh-alt="肖友凯的 Q 版形象" data-en-alt="Kyle Xiao's cartoon character" />
  </button>`;
document.body.append(mascot);
mascot.querySelector(".mascot-character").addEventListener("click", () => {
  mascot.classList.remove("is-greeting");
  requestAnimationFrame(() => mascot.classList.add("is-greeting"));
});

const breathingSpace = document.createElement("div");
breathingSpace.className = "page-breathing-space";
breathingSpace.setAttribute("aria-hidden", "true");
document.body.append(breathingSpace);

function applyScriptFonts(root = document.body) {
  const textNodes = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;

  while ((node = walker.nextNode())) {
    const parent = node.parentElement;
    if (!parent || !node.nodeValue.trim() || parent.closest("script, style, textarea, .text-zh, .text-latin")) continue;
    textNodes.push(node);
  }

  textNodes.forEach((textNode) => {
    const parts = textNode.nodeValue.split(/([\u3000-\u303f\u3400-\u9fff\uf900-\ufaff\uff00-\uffef]+)/g).filter(Boolean);
    if (!parts.some((part) => /[\u3400-\u9fff\uf900-\ufaff]/.test(part))) {
      const span = document.createElement("span");
      span.className = "text-latin";
      span.textContent = textNode.nodeValue;
      textNode.replaceWith(span);
      return;
    }

    const fragment = document.createDocumentFragment();
    parts.forEach((part) => {
      const span = document.createElement("span");
      span.className = /[\u3000-\u303f\u3400-\u9fff\uf900-\ufaff\uff00-\uffef]/.test(part) ? "text-zh" : "text-latin";
      span.textContent = part;
      fragment.append(span);
    });
    textNode.replaceWith(fragment);
  });
}

function addYearWatermarks() {
  document.querySelectorAll(".timeline-item, .publication-item, .conference-item, .year-card").forEach((item) => {
    if (item.querySelector(":scope > .year-watermark")) return;
    const source = item.dataset.year || item.querySelector(".timeline-year, .publication-year")?.textContent || "";
    const years = [...new Set(source.match(/(?:19|20)\d{2}/g) || [])];
    if (!years.length) return;

    const watermark = document.createElement("span");
    watermark.className = "year-watermark";
    watermark.setAttribute("aria-hidden", "true");
    watermark.textContent = years.join(" — ");
    item.append(watermark);
  });
}

addYearWatermarks();

function setLanguage(language) {
  currentLanguage = language;
  const languageKey = language === "zh" ? "zh" : "en";
  const htmlKey = language === "zh" ? "zhHtml" : "enHtml";
  const ariaKey = language === "zh" ? "zhAria" : "enAria";
  const altKey = language === "zh" ? "zhAlt" : "enAlt";

  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  document.documentElement.dataset.language = language;
  document.title = document.body.dataset[`title${language === "zh" ? "Zh" : "En"}`];

  document.querySelectorAll("[data-zh][data-en]").forEach((element) => {
    element.textContent = element.dataset[languageKey];
  });
  document.querySelectorAll("[data-zh-html][data-en-html]").forEach((element) => {
    element.innerHTML = element.dataset[htmlKey];
  });
  document.querySelectorAll("[data-zh-aria][data-en-aria]").forEach((element) => {
    element.setAttribute("aria-label", element.dataset[ariaKey]);
  });
  document.querySelectorAll("[data-zh-alt][data-en-alt]").forEach((element) => {
    element.alt = element.dataset[altKey];
  });

  languageButton.setAttribute("aria-label", language === "zh" ? "切换至英文" : "Switch to Chinese");
  localStorage.setItem("preferredLanguage", language);
  applyScriptFonts();
  requestAnimationFrame(equalizeRecordHeights);
}

setLanguage("en");

const contactButtons = document.querySelectorAll(".contact-toggle");
const contactDisplay = document.querySelector(".contact-detail-display");
if (contactButtons.length && contactDisplay) {
  const contactLabel = contactDisplay.querySelector(".contact-detail-label");
  const contactValue = contactDisplay.querySelector(".contact-detail-value");

  contactButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const wasExpanded = button.getAttribute("aria-expanded") === "true";
      contactButtons.forEach((item) => {
        item.setAttribute("aria-expanded", "false");
        item.classList.remove("is-active");
      });

      if (wasExpanded) {
        contactDisplay.hidden = true;
        return;
      }

      button.setAttribute("aria-expanded", "true");
      button.classList.add("is-active");
      contactLabel.textContent = button.dataset.contactLabel;
      contactValue.textContent = button.dataset.contactValue;
      contactValue.href = button.dataset.contactHref;
      contactDisplay.hidden = false;
    });
  });
}

document.querySelectorAll(".portal-card, .timeline-item, .publication-item, .interest-item, .conference-item").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const bounds = card.getBoundingClientRect();
    card.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
    card.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
  });
});

const observer = new IntersectionObserver(
  (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
  { threshold: 0.1 },
);
document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const navLinks = [...document.querySelectorAll(".section-switch")];
const navObserver = new IntersectionObserver((entries) => {
  const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (!visible) return;
  navLinks.forEach((link) => link.classList.toggle("is-current", link.getAttribute("href") === `#${visible.target.id}`));
}, { rootMargin: "-25% 0px -60%", threshold: 0 });
document.querySelectorAll(".home-scroll-target[id]:not(#home)").forEach((section) => navObserver.observe(section));

const homeLink = document.querySelector('.section-switch[href="#home"]');
homeLink?.addEventListener("click", (event) => {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
});
window.addEventListener("scroll", () => {
  if (!homeLink || window.scrollY > 40) return;
  navLinks.forEach((link) => link.classList.toggle("is-current", link === homeLink));
}, { passive: true });
