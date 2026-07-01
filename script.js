// Year in footer (if present)
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile nav toggle
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
links.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
});

// Publication filter
const chips = document.querySelectorAll(".pub-filter .chip");
const pubs = document.querySelectorAll(".pub");
const yearHeadings = document.querySelectorAll(".pub-year");

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    const filter = chip.dataset.filter;

    pubs.forEach((pub) => {
      const match = filter === "all" || pub.dataset.type === filter;
      pub.classList.toggle("hidden", !match);
    });

    // Hide year headings whose lists are fully filtered out
    yearHeadings.forEach((h) => {
      const list = h.nextElementSibling;
      if (!list) return;
      const anyVisible = list.querySelectorAll(".pub:not(.hidden)").length > 0;
      h.style.display = anyVisible ? "" : "none";
    });
  });
});

// Smooth active-section highlight in nav
const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navAnchors.forEach((a) => {
          a.style.color = a.getAttribute("href") === `#${id}` ? "" : "";
          a.classList.toggle(
            "active",
            a.getAttribute("href") === `#${id}`
          );
        });
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);

sections.forEach((s) => observer.observe(s));
