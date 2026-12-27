const portfolio = document.querySelector("main")!;
const volumes = Array.from(portfolio.querySelectorAll<HTMLElement>(".volume"));
const openers = volumes.map((volume) => volume.querySelector<HTMLButtonElement>(".opener")!);
const about = document.querySelector<HTMLAnchorElement>('a[href="#about"]')!;
const homeTitle = document.title;
let selected = 0;

function unfold(index: number) {
  selected = index;
  const row = volumes[index].parentElement;
  volumes.forEach((volume, i) => {
    if (volume.parentElement !== row) return;
    const active = index === i;
    const name = volume.querySelector("h3")!.textContent;
    const button = openers[i];
    volume.classList.toggle("active", active);
    button.setAttribute("aria-expanded", String(active));
    button.setAttribute("aria-label", active ? `Open ${name} details` : `Expand ${name}`);
    if (active) button.setAttribute("aria-haspopup", "dialog");
    else button.removeAttribute("aria-haspopup");
  });
}

// A shared URL opens a specific project. Paging within it keeps one Back step to the shelf.
function syncDialog() {
  const target = document.getElementById(location.hash.slice(1));
  const current = document.querySelector<HTMLDialogElement>("dialog[open]");
  if (target === current) return;
  const step = document.activeElement?.getAttribute("data-step");
  current?.close();
  if (!(target instanceof HTMLDialogElement)) {
    document.title = homeTitle;
    if (current) (current.id === "about" ? about : openers[selected]).focus();
    return;
  }
  const index = volumes.findIndex((volume) => volume.dataset.work === target.id);
  if (index >= 0) unfold(index);
  const section = target.id === "about" ? "About" : target.querySelector("h2")!.textContent;
  document.title = `${section} — ${homeTitle}`;
  for (const img of target.querySelectorAll("img")) img.loading = "eager";
  target.showModal();
  for (const panel of target.querySelectorAll(".reading, .info")) panel.scrollTop = 0;
  target.scrollTop = 0;
  if (step) target.querySelector<HTMLButtonElement>(`[data-step="${step}"]`)?.focus({ preventScroll: true });
}

function openSheet(id: string) {
  if (document.querySelector("dialog[open]")) {
    history.replaceState(history.state, "", `#${id}`);
  } else {
    history.pushState({ fromShelf: true }, "", `#${id}`);
  }
  syncDialog();
}

function dismiss() {
  if (history.state?.fromShelf) {
    history.back();
  } else {
    history.replaceState(null, "", location.pathname + location.search);
    syncDialog();
  }
}

function browse(index: number) {
  const next = (index + volumes.length) % volumes.length;
  if (document.querySelector(".project[open]")) {
    openSheet(volumes[next].dataset.work!);
  } else {
    unfold(next);
    openers[next].focus();
  }
}

openers.forEach((button, index) => {
  // Fetch a cover as soon as the reader shows interest, including keyboard focus.
  const prepare = () => {
    const image = document.getElementById(volumes[index].dataset.work!)?.querySelector("img");
    if (image) image.loading = "eager";
  };
  button.addEventListener("pointerenter", prepare, { once: true });
  button.addEventListener("focus", prepare, { once: true });
  button.addEventListener("click", () => {
    if (volumes[index].classList.contains("active")) openSheet(volumes[index].dataset.work!);
    else unfold(index);
  });
});
about.addEventListener("click", (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  openSheet("about");
});

for (const dialog of document.querySelectorAll("dialog")) {
  dialog.querySelector(".close")!.addEventListener("click", dismiss);
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    dismiss();
  });
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dismiss();
  });
  const thumbs = dialog.querySelectorAll<HTMLButtonElement>(".thumbnails button");
  for (const thumb of thumbs) {
    thumb.addEventListener("click", () => {
      const link = dialog.querySelector<HTMLAnchorElement>(".full-size")!;
      const image = link.querySelector("img")!;
      image.src = thumb.querySelector("img")!.src;
      image.alt = thumb.dataset.alt!;
      link.href = image.src;
      dialog.querySelector(".caption")!.textContent = thumb.dataset.caption!;
      for (const item of thumbs) item.setAttribute("aria-pressed", String(item === thumb));
    });
  }
  for (const button of dialog.querySelectorAll<HTMLButtonElement>("[data-step]")) {
    button.addEventListener("click", () => browse(selected + Number(button.dataset.step)));
  }
}

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || !volumes.length) return;
  if (!(event.target instanceof HTMLElement)) return;
  const volume = event.target.closest<HTMLElement>(".volume");
  const inProject = !!event.target.closest(".project");
  if (!volume && !inProject && event.target !== document.body) return;
  const index = volume ? volumes.indexOf(volume) : selected;
  const keys: Record<string, number> = {
    ArrowRight: index + 1,
    ArrowLeft: index - 1,
    Home: 0,
    End: volumes.length - 1,
  };
  if (volume) {
    keys.ArrowDown = index + 1;
    keys.ArrowUp = index - 1;
  }
  if (Object.hasOwn(keys, event.key)) {
    event.preventDefault();
    browse(keys[event.key]);
  }
});

portfolio.dataset.ready = "";
window.addEventListener("popstate", syncDialog);
window.addEventListener("hashchange", syncDialog);
syncDialog();
