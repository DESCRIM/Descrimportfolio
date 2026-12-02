// Добавляй сюда ссылки на свои ролики.
// Поддерживаются: YouTube / Vimeo embed-ссылки и прямые ссылки на MP4.
// Пример YouTube: "https://www.youtube.com/embed/VIDEO_ID"
// Пример MP4: "videos/my-edit.mp4"
const videoLinks = {
  motion: "",       // Моушен (горизонтальное)
  minecraft: "",    // Minecraft (горизонтальное)
  animation: "",    // Анимации (горизонтальное)
  other: "",        // Другие стили (горизонтальное)
  reels: "",        // Рилс (вертикальное)
  verticalAnimation: "", // Анимации (вертикальное)
  verticalOther: "" // Другие вертикальные работы
};

const videoKeys = ["motion", "minecraft", "animation", "other", "reels", "verticalAnimation", "verticalOther"];
const windows = document.querySelectorAll(".video-window");
const modal = document.querySelector(".video-modal");
const modalContent = document.querySelector(".modal-content");
const closeButton = document.querySelector(".modal-close");

windows.forEach((window, index) => {
  const key = videoKeys[index];
  const link = videoLinks[key];
  if (link) {
    window.dataset.video = link;
    window.querySelector(".video-hint").textContent = "Нажми, чтобы смотреть";
  }

  window.addEventListener("click", () => {
    const source = window.dataset.video.trim();
    modalContent.replaceChildren();
    if (!source) {
      const message = document.createElement("p");
      message.className = "modal-placeholder";
      message.innerHTML = "Видео пока не добавлено.<br>Вставь ссылку в <code>videoLinks</code> в файле script.js";
      modalContent.append(message);
    } else if (/\.mp4($|\?)/i.test(source)) {
      const video = document.createElement("video");
      video.src = source;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      modalContent.append(video);
    } else {
      const frame = document.createElement("iframe");
      frame.src = source;
      frame.title = "Видео из портфолио";
      frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      frame.allowFullscreen = true;
      modalContent.append(frame);
    }
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  modalContent.replaceChildren();
  document.body.style.overflow = "";
}
closeButton.addEventListener("click", closeModal);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
  nav.querySelectorAll("a").forEach(item => item.classList.remove("nav-active"));
  link.classList.add("nav-active");
}));

document.querySelector("#year").textContent = new Date().getFullYear();

// Небольшое появление секций при прокрутке.
const revealTargets = document.querySelectorAll(".project-card, .about-copy, .social-card");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(target => {
    target.classList.add("reveal-ready");
    observer.observe(target);
  });
}

// SaaS-style entrance motion, respecting reduced-motion preferences.
const heroMotion = document.querySelector(".hero-card");
if (heroMotion && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  heroMotion.animate(
    [{ opacity: 0, transform: "translateY(18px) scale(.985)" },
     { opacity: 1, transform: "translateY(0) scale(1)" }],
    { duration: 850, easing: "cubic-bezier(.2,.75,.25,1)", fill: "both" }
  );
}
