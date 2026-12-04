// Site-wide motion, run on every page (BaseLayout) and again after each in-place page swap
// (Astro's ClientRouter fires "astro:page-load" both times).
//  - Accordions: <details class="accordion"> slide open and closed in every browser. Safari (so every
//    browser on iPhone) can't animate to height "auto" in CSS, so the height is measured and animated.
//  - Images: a photo that isn't loaded yet fades in when it arrives, instead of popping in.
//    Not the hero (fetchpriority=high): it loads first, and hiding it would delay its paint (LCP).
//  - Photos inside closed accordions start loading once the page is idle, so they're ready when opened.

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const DURATION = 250;
const running = new WeakMap<HTMLDetailsElement, Animation>();
const target = new WeakMap<HTMLDetailsElement, boolean>(); // where a running slide is heading
const isOpening = (details: HTMLDetailsElement) => (running.has(details) ? target.get(details)! : details.open);

function setOpen(details: HTMLDetailsElement, open: boolean) {
  if (isOpening(details) === open) return;
  target.set(details, open);
  const from = details.offsetHeight; // mid-slide height if tapped again before it ends
  running.get(details)?.cancel();
  running.delete(details);

  // Exclusive groups: opening one closes the others, also with a slide
  const group = details.dataset.group;
  if (open && group) {
    document
      .querySelectorAll<HTMLDetailsElement>(`details[data-group="${group}"]`)
      .forEach((other) => other !== details && setOpen(other, false));
  }

  details.open = open;
  if (reduceMotion.matches) return;
  const to = details.offsetHeight;
  details.open = true; // the content stays rendered while the box closes
  const slide = details.animate(
    [
      { height: `${from}px`, overflow: "clip" },
      { height: `${to}px`, overflow: "clip" },
    ],
    { duration: DURATION, easing: "ease" },
  );
  running.set(details, slide);
  slide.onfinish = () => {
    running.delete(details);
    details.open = open;
  };
}

function initAccordions() {
  document.querySelectorAll<HTMLDetailsElement>("details.accordion:not([data-group-ready])").forEach((details) => {
    details.toggleAttribute("data-group-ready", true);
    // The script handles exclusivity itself: with "name" the browser would close the others
    // instantly. Without JS, "name" stays and the native behaviour applies
    if (details.name) {
      details.dataset.group = details.name;
      details.removeAttribute("name");
    }
    details.querySelector(":scope > summary")?.addEventListener("click", (event) => {
      event.preventDefault();
      setOpen(details, !isOpening(details));
    });
  });
}

function initImages() {
  for (const img of document.querySelectorAll<HTMLImageElement>("main img:not([fetchpriority=high])")) {
    if (img.complete || img.dataset.fade !== undefined) continue;
    img.dataset.fade = ""; // global.css: transparent until loaded, then fades in
    const done = () => img.setAttribute("data-fade", "in");
    img.addEventListener("load", done, { once: true });
    img.addEventListener("error", done, { once: true });
  }
  // Photos in closed accordions: fetch them in the background once the page has settled
  const warm = () =>
    document.querySelectorAll<HTMLImageElement>("details img[loading=lazy]").forEach((img) => (img.loading = "eager"));
  "requestIdleCallback" in window ? requestIdleCallback(warm, { timeout: 2000 }) : setTimeout(warm, 1200);
}

document.addEventListener("astro:page-load", () => {
  initAccordions();
  initImages();
});

// Before swapping to the next page, wait (briefly) for its main photo, so the fade never
// shows an empty hero that fills in a moment later
const HERO_WAIT = 400;
document.addEventListener("astro:before-preparation", (event) => {
  const original = event.loader;
  event.loader = async () => {
    await original();
    const hero = event.newDocument.querySelector<HTMLImageElement>('img[fetchpriority="high"]');
    if (!hero?.currentSrc && !hero?.src) return;
    const probe = new Image();
    probe.sizes = hero.sizes;
    probe.srcset = hero.srcset;
    // <picture> sources: let the browser pick the same file the page will use
    const picture = hero.closest("picture");
    const source = picture?.querySelector<HTMLSourceElement>("source[type='image/avif'], source[type='image/webp']");
    if (source) {
      probe.srcset = source.srcset;
      probe.sizes = source.sizes || hero.sizes;
    }
    probe.src = hero.getAttribute("src")!;
    await Promise.race([probe.decode().catch(() => {}), new Promise((r) => setTimeout(r, HERO_WAIT))]);
  };
});
