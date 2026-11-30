import "./style.css";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Github,
  Linkedin,
  X,
  createIcons,
} from "lucide";

function renderIcons(): void {
  createIcons({
    icons: {
      ArrowUpRight,
      BookOpen,
      Check,
      Copy,
      Github,
      Linkedin,
      X,
    },
  });
}

function initAvatarFallback(): void {
  const img = document.getElementById("avatar-img") as HTMLImageElement | null;
  const fallback = document.getElementById("avatar-fallback");
  if (!img || !fallback) return;

  const showFallback = () => {
    img.classList.add("hidden");
    fallback.classList.remove("hidden");
    fallback.classList.add("flex");
  };

  img.addEventListener("error", showFallback);
  if (img.complete && img.naturalWidth === 0) {
    showFallback();
  }
}

function initOptionalScreenshots(): void {
  const images = document.querySelectorAll<HTMLImageElement>(
    "img[data-optional-screenshot]"
  );

  images.forEach((img) => {
    const figure = img.closest<HTMLElement>("[data-screenshot-wrap]");
    if (!figure) return;

    const reveal = () => {
      if (img.naturalWidth > 0) {
        figure.classList.remove("hidden");
      }
    };

    img.addEventListener("load", reveal);
    if (img.complete && img.naturalWidth > 0) {
      reveal();
    }
  });
}

function initCopyEmail(): void {
  const button = document.getElementById("copy-email-btn") as HTMLButtonElement | null;
  const copyIcon = document.getElementById("icon-copy");
  const checkIcon = document.getElementById("icon-check");
  const label = document.getElementById("copy-email-label");
  if (!button) return;

  let timer: number | undefined;

  button.addEventListener("click", () => {
    const address = button.dataset.email;
    if (!address || !navigator.clipboard) return;

    navigator.clipboard
      .writeText(address)
      .then(() => {
        copyIcon?.classList.add("hidden");
        checkIcon?.classList.remove("hidden");
        if (label) label.textContent = "Copied";
        button.classList.add("border-emerald-400/50", "text-emerald-400");

        if (timer) window.clearTimeout(timer);
        timer = window.setTimeout(() => {
          copyIcon?.classList.remove("hidden");
          checkIcon?.classList.add("hidden");
          if (label) label.textContent = "Copy";
          button.classList.remove("border-emerald-400/50", "text-emerald-400");
        }, 1800);
      })
      .catch(() => {
        window.location.href = `mailto:${address}`;
      });
  });
}

function initScrollSpy(): void {
  const navLinks = Array.from(
    document.querySelectorAll<HTMLAnchorElement>(".nav-spy-link")
  );
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute("href")?.slice(1);
      return id ? document.getElementById(id) : null;
    })
    .filter((el): el is HTMLElement => el !== null);

  if (sections.length === 0) return;

  const setActive = (id: string) => {
    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${id}`;
      link.dataset.active = active ? "true" : "false";
      if (active) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const isAtBottom = () =>
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 24;

  setActive(sections[0].id);

  const visible = new Set<string>();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visible.add(entry.target.id);
        } else {
          visible.delete(entry.target.id);
        }
      });

      if (isAtBottom()) {
        setActive(sections[sections.length - 1].id);
        return;
      }

      const firstVisible = sections.find((sec) => visible.has(sec.id));
      if (firstVisible) {
        setActive(firstVisible.id);
      }
    },
    {
      rootMargin: "-15% 0px -65% 0px",
      threshold: 0,
    }
  );

  sections.forEach((sec) => observer.observe(sec));

  window.addEventListener(
    "scroll",
    () => {
      if (isAtBottom()) {
        setActive(sections[sections.length - 1].id);
      }
    },
    { passive: true }
  );
}

function initDialogs(): void {
  const triggers = document.querySelectorAll<HTMLButtonElement>("[data-dialog]");
  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const id = trigger.dataset.dialog;
      if (!id) return;
      const dialog = document.getElementById(id) as HTMLDialogElement | null;
      if (dialog && typeof dialog.showModal === "function") {
        dialog.showModal();
      }
    });
  });

  const dialogs = document.querySelectorAll<HTMLDialogElement>("dialog.notes-dialog");
  dialogs.forEach((dialog) => {
    dialog.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => dialog.close());
    });
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  });
}

renderIcons();
initAvatarFallback();
initOptionalScreenshots();
initCopyEmail();
initScrollSpy();
initDialogs();
