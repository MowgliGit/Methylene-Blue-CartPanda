const playBtn = document.getElementById("videoPlayBtn");
const video = document.getElementById("heroVideo");

playBtn.addEventListener("click", () => {
  // Update iframe to autoplay
  const src = video.getAttribute("src");
  video.setAttribute("src", src + "&autoplay=1&mute=1");

  // Hide play button
  playBtn.style.display = "none";
});
// section faq
// Accessible accordion with smooth height animation and single-open behavior
(function () {
  const items = document.querySelectorAll(".faq__item");

  function closeItem(item) {
    const btn = item.querySelector(".faq__question");
    const panel = item.querySelector(".faq__answer");
    btn.setAttribute("aria-expanded", "false");
    panel.style.height = 0;
  }

  function openItem(item) {
    const btn = item.querySelector(".faq__question");
    const panel = item.querySelector(".faq__answer");
    btn.setAttribute("aria-expanded", "true");
    panel.style.height = panel.scrollHeight + "px";
  }

  items.forEach((item) => {
    const btn = item.querySelector(".faq__question");
    const panel = item.querySelector(".faq__answer");

    // Initialize closed
    panel.style.height = 0;

    btn.addEventListener("click", () => {
      const isOpen = btn.getAttribute("aria-expanded") === "true";

      // close all others
      items.forEach(closeItem);

      // toggle current
      if (!isOpen) openItem(item);
    });

    // Keep height correct on resize (for responsive text wrapping)
    window.addEventListener("resize", () => {
      if (btn.getAttribute("aria-expanded") === "true") {
        panel.style.height = panel.scrollHeight + "px";
      }
    });
  });
})();

// Get the current year
const year = new Date().getFullYear();

// Insert it into the span
document.getElementById("year").textContent = year;

// Put your vendor IDs here when you get them
const CB_VENDOR = null; // e.g. "metoly"
const BG_ACCOUNT_ID = null; // e.g. "12345"

document.querySelectorAll(".buy-btn").forEach((btn) => {
  const provider = btn.dataset.provider; // "cb" or "bg"
  const item = btn.dataset.item; // e.g. MB-1 / MB-3 / MB-6
  const tid = btn.dataset.tid
    ? `&tid=${encodeURIComponent(btn.dataset.tid)}`
    : "";

  let url = null;

  if (provider === "cb" && CB_VENDOR) {
    url = `https://${encodeURIComponent(CB_VENDOR)}.pay.clickbank.net/?cbitems=${encodeURIComponent(item)}${tid}`;
  } else if (provider === "bg" && BG_ACCOUNT_ID) {
    url = `https://www.buygoods.com/secure/checkout/?accountId=${encodeURIComponent(BG_ACCOUNT_ID)}&item=${encodeURIComponent(item)}${tid}`;
  }

  if (url) {
    btn.href = url;
    btn.target = "_blank";
    btn.rel = "noopener noreferrer";
    btn.classList.add("ready");
    btn.removeAttribute("aria-disabled");
    btn.removeAttribute("tabindex");
    btn.removeAttribute("title");
  } else {
    // No real link yet → keep it as a normal link to your contact section (no popup)
    // Make sure you have an element with id="contact" on the page (or change this href above).
    btn.target = "_self";
    btn.rel = "";
    btn.title = "Contact us to complete your order";
    btn.classList.add("ready");
  }
});

//Make Mobile Navigation Work
const btnNavEl = document.querySelector(".btn-mobile-nav");
const headerEl = document.querySelector(".header");
btnNavEl.addEventListener("click", function () {
  headerEl.classList.toggle("nav-open");
});
// Smooth-scroll only for in-page anchors; do NOT block normal links or buy buttons
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener("click", function (e) {
    const href = link.getAttribute("href");

    // Allow "#contact" etc. to smooth-scroll
    if (href && href.startsWith("#")) {
      e.preventDefault();
      if (href === "#") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const sectionEl = document.querySelector(href);
        if (sectionEl) sectionEl.scrollIntoView({ behavior: "smooth" });
      }
      if (link.classList.contains("main-nav-link")) {
        headerEl.classList.toggle("nav-open");
      }
    }
  });
});
//footer logo to the top
document.getElementById("back-to-top").addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
//nav logo to footer
document.getElementById("logo").addEventListener("click", function () {
  const footer = document.getElementById("section-footer");
  footer.scrollIntoView({ behavior: "smooth" });
});
//Sticky navigation
const header = document.getElementById("header");
const main = document.querySelector("main-page"); // or your top content wrapper

function applyOffset(apply) {
  main.style.paddingTop = apply ? header.offsetHeight + "px" : "0px";
}

// when you add the 'sticky' class:
header.classList.add("sticky");
applyOffset(true);

// when you remove it:
header.classList.remove("sticky");
applyOffset(false);
// Flex gap detection (Safari fallback)
function checkFlexGap() {
  // Create flex container with gap
  var flex = document.createElement("div");
  flex.style.display = "flex";
  flex.style.flexDirection = "column";
  flex.style.rowGap = "1px";

  flex.appendChild(document.createElement("div"));
  flex.appendChild(document.createElement("div"));

  document.body.appendChild(flex);
  var isSupported = flex.scrollHeight === 1; // true if gap works
  flex.parentNode.removeChild(flex);

  if (!isSupported) {
    document.body.classList.add("no-flexbox-gap");
  }
}
