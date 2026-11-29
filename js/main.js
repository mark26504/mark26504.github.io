const siteHeader = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");
const desktopNavigation = window.matchMedia("(min-width: 48rem)");

function setMenuOpen(isOpen) {
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");

  const isCollapsed = !desktopNavigation.matches && !isOpen;
  if (isCollapsed && primaryNavigation.contains(document.activeElement)) {
    menuToggle.focus();
  }
  primaryNavigation.inert = isCollapsed;
}

function syncNavigation() {
  menuToggle.hidden = desktopNavigation.matches;
  menuToggle.removeAttribute("data-nav-pending");
  setMenuOpen(false);
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") === "false");
});

document.addEventListener("click", (event) => {
  if (menuToggle.getAttribute("aria-expanded") !== "true" || menuToggle.contains(event.target)) {
    return;
  }

  if (!primaryNavigation.contains(event.target) || event.target.closest("a[href]")) {
    setMenuOpen(false);
  }
});

document.addEventListener("focusin", (event) => {
  if (menuToggle.getAttribute("aria-expanded") === "true" && !siteHeader.contains(event.target)) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

desktopNavigation.addEventListener("change", syncNavigation);
syncNavigation();

document.getElementById("copyright-year").textContent = String(new Date().getFullYear());

const sectionLinks = Array.from(primaryNavigation.querySelectorAll('.nav-list a[href^="#"]'), (link) => ({
  link,
  section: document.getElementById(link.hash.slice(1)),
})).filter(({ section }) => section);
let activeSectionLink = primaryNavigation.querySelector('.nav-list a[aria-current="location"]');

function updateCurrentSection() {
  const scrollPadding = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingBlockStart);
  const activationLine = Math.max(siteHeader.getBoundingClientRect().bottom, scrollPadding || 0) + 1;
  const isAtPageEnd = window.scrollY > 0 && Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
  const current = isAtPageEnd
    ? sectionLinks.at(-1)
    : sectionLinks.findLast(({ section }) => section.getBoundingClientRect().top <= activationLine) ?? sectionLinks[0];

  if (current.link === activeSectionLink) {
    return;
  }

  activeSectionLink?.removeAttribute("aria-current");
  current.link.setAttribute("aria-current", "location");
  activeSectionLink = current.link;
}

if (sectionLinks.length > 1) {
  updateCurrentSection();
  window.addEventListener("scroll", updateCurrentSection, { passive: true });
  window.addEventListener("resize", updateCurrentSection);
}

function initHeroEntrance() {
  const portrait = document.querySelector(".hero-portrait");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (portrait.dataset.heroEntrance !== "boot") {
    return;
  }

  if (reducedMotion.matches) {
    delete portrait.dataset.heroEntrance;
    return;
  }

  portrait.dataset.heroEntrance = "waiting";
  const visibleThreshold = 0.5;
  let inView = false;
  let decoded = false;
  let scheduled = false;

  function readyToPlay() {
    return portrait.dataset.heroEntrance === "waiting" && decoded && inView && !document.hidden;
  }

  function stopWaiting() {
    observer.disconnect();
    document.removeEventListener("visibilitychange", scheduleEntrance);
    reducedMotion.removeEventListener("change", skipEntrance);
  }

  function skipEntrance() {
    stopWaiting();
    delete portrait.dataset.heroEntrance;
  }

  function scheduleEntrance() {
    if (scheduled || !readyToPlay()) {
      return;
    }

    scheduled = true;
    // Give the clipped initial state a paint before starting the keyframes.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      scheduled = false;
      if (!readyToPlay()) {
        return;
      }

      stopWaiting();
      const lastBadge = portrait.querySelector(".hero-badge:last-child");
      function finishEntrance(event) {
        if (event.animationName !== "hero-enter") {
          return;
        }
        lastBadge.removeEventListener("animationend", finishEntrance);
        lastBadge.removeEventListener("animationcancel", finishEntrance);
        delete portrait.dataset.heroEntrance;
      }

      lastBadge.addEventListener("animationend", finishEntrance);
      lastBadge.addEventListener("animationcancel", finishEntrance);
      portrait.dataset.heroEntrance = "playing";
    }));
  }

  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= visibleThreshold;
    scheduleEntrance();
  }, { threshold: visibleThreshold });

  observer.observe(portrait);
  document.addEventListener("visibilitychange", scheduleEntrance);
  reducedMotion.addEventListener("change", skipEntrance);
  portrait.querySelector("img").decode().then(() => {
    decoded = true;
    scheduleEntrance();
  }, skipEntrance);
}

initHeroEntrance();

function initDecorativeMotion() {
  const motionToggles = document.querySelectorAll(".motion-toggle");
  const motionElements = [
    document.querySelector(".architecture-diagram"),
    document.querySelector(".availability"),
    document.querySelector(".hero-portrait"),
    document.querySelector(".contact-diagram"),
  ];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const visibleElements = new Set();
  let isPaused = false;

  function syncMotion() {
    const canAnimate = !isPaused && !reducedMotion.matches && !document.hidden;
    for (const element of motionElements) {
      element.toggleAttribute("data-motion-running", canAnimate && visibleElements.has(element));
    }
  }

  function updateMotionPreference() {
    let label = isPaused ? "Resume decorative animations" : "Pause decorative animations";
    if (reducedMotion.matches) {
      label = "Decorative animations off for reduced motion";
    }

    for (const toggle of motionToggles) {
      toggle.toggleAttribute("data-paused", isPaused || reducedMotion.matches);
      toggle.setAttribute("aria-label", label);
      toggle.setAttribute("aria-disabled", String(reducedMotion.matches));
      toggle.title = label;
    }
    syncMotion();
  }

  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) {
        visibleElements.add(target);
      } else {
        visibleElements.delete(target);
      }
    }
    syncMotion();
  });

  function toggleMotion() {
    if (reducedMotion.matches) {
      return;
    }
    isPaused = !isPaused;
    updateMotionPreference();
  }
  reducedMotion.addEventListener("change", updateMotionPreference);
  document.addEventListener("visibilitychange", syncMotion);

  updateMotionPreference();
  for (const toggle of motionToggles) {
    toggle.hidden = false;
    toggle.addEventListener("click", toggleMotion);
  }
  for (const element of motionElements) {
    observer.observe(element);
  }
}

if ("IntersectionObserver" in window) {
  initDecorativeMotion();
}

function initProjectCarousel() {
  const track = document.querySelector("#project-track");
  const controls = document.querySelector(".project-controls");
  const pagination = document.querySelector(".project-pagination");
  const [previous, next] = controls.querySelectorAll("button");
  const slides = Array.from(track.children);
  let positions = [];
  let activeIndex = 0;
  let trackWidth;

  const dots = slides.map((slide, index) => {
    const title = slide.querySelector("h3").textContent;
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "project-dot";
    dot.setAttribute("aria-label", `Show projects starting with ${title}`);
    dot.setAttribute("aria-controls", track.id);
    dot.addEventListener("click", () => goToPosition(index));
    return dot;
  });

  function syncControls() {
    previous.setAttribute("aria-disabled", String(activeIndex === 0));
    next.setAttribute("aria-disabled", String(activeIndex === positions.length - 1));
    dots.forEach((dot, index) => {
      if (index === activeIndex) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
  }

  function syncScroll() {
    const { scrollLeft } = track;
    const nearest = positions.reduce((index, position, candidate) =>
      Math.abs(position - scrollLeft) < Math.abs(positions[index] - scrollLeft) ? candidate : index, 0);

    if (nearest !== activeIndex) {
      activeIndex = nearest;
      syncControls();
    }
  }

  function goToPosition(index) {
    const targetIndex = Math.max(0, Math.min(index, positions.length - 1));
    track.scrollTo({ left: positions[targetIndex] });
  }

  function measurePositions() {
    if (trackWidth === track.clientWidth) {
      return;
    }
    trackWidth = track.clientWidth;

    const visibleCount = Number(getComputedStyle(track).getPropertyValue("--project-visible"));
    const positionCount = slides.length - visibleCount + 1;
    const maxScroll = track.scrollWidth - trackWidth;
    const origin = slides[0].getBoundingClientRect().left;
    positions = slides.slice(0, positionCount).map((slide) =>
      Math.min(slide.getBoundingClientRect().left - origin, maxScroll));

    activeIndex = Math.min(activeIndex, positions.length - 1);
    track.scrollTo({ left: positions[activeIndex], behavior: "instant" });
    dots.forEach((dot, index) => {
      if (index >= positions.length && document.activeElement === dot) {
        dots[activeIndex].focus({ preventScroll: true });
      }
      dot.hidden = index >= positions.length;
    });
    syncControls();
  }

  controls.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-project-step]");
    if (button && button.getAttribute("aria-disabled") !== "true") {
      goToPosition(activeIndex + Number(button.dataset.projectStep));
    }
  });

  track.addEventListener("keydown", (event) => {
    if (event.target !== track || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
      return;
    }
    const keyPositions = {
      ArrowLeft: activeIndex - 1,
      ArrowRight: activeIndex + 1,
      Home: 0,
      End: positions.length - 1,
    };
    if (Object.hasOwn(keyPositions, event.key)) {
      event.preventDefault();
      goToPosition(keyPositions[event.key]);
    }
  });

  pagination.append(...dots);
  measurePositions();
  track.addEventListener("scroll", syncScroll, { passive: true });
  new ResizeObserver(measurePositions).observe(track);
  controls.hidden = false;
  pagination.hidden = false;
}

initProjectCarousel();
