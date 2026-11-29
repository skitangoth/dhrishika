(() => {
  const gallery = document.querySelector(".photo-grid");
  if (!gallery) return;

  const links = Array.from(gallery.querySelectorAll("a.photo-link"));
  if (!links.length) return;

  const dialog = document.createElement("dialog");
  dialog.className = "photo-viewer";
  dialog.setAttribute("aria-label", "Photo viewer");

  const content = document.createElement("div");
  content.className = "photo-viewer-content";

  const makeControl = (label, text, className) => {
    const control = document.createElement("button");
    control.type = "button";
    control.className = `photo-viewer-control ${className}`;
    control.setAttribute("aria-label", label);
    control.textContent = text;
    return control;
  };

  const close = makeControl("Close photo viewer", "×", "photo-viewer-close");
  const previous = makeControl("Previous photo", "‹", "photo-viewer-previous");
  const next = makeControl("Next photo", "›", "photo-viewer-next");
  const figure = document.createElement("figure");
  figure.className = "photo-viewer-figure";
  const image = document.createElement("img");
  image.className = "photo-viewer-image";
  const count = document.createElement("p");
  count.className = "photo-viewer-count";
  count.setAttribute("aria-live", "polite");
  count.setAttribute("aria-atomic", "true");

  figure.append(image);
  content.append(previous, figure, next, count);
  dialog.append(close, content);

  if (typeof dialog.showModal !== "function") return;
  document.body.append(dialog);

  let activeIndex = 0;
  const showPhoto = (index) => {
    activeIndex = index;
    const thumbnail = links[index].querySelector("img");
    image.src = links[index].href;
    image.alt = thumbnail?.alt ?? "";
    previous.disabled = index === 0;
    next.disabled = index === links.length - 1;
    count.textContent = `${index + 1} of ${links.length}`;
  };

  links.forEach((link, index) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showPhoto(index);
      dialog.showModal();
      close.focus();
    });
  });

  close.addEventListener("click", () => dialog.close());
  previous.addEventListener("click", () => showPhoto(activeIndex - 1));
  next.addEventListener("click", () => showPhoto(activeIndex + 1));
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
    } else if (event.key === "ArrowLeft" && !previous.disabled) {
      event.preventDefault();
      previous.click();
    } else if (event.key === "ArrowRight" && !next.disabled) {
      event.preventDefault();
      next.click();
    }
  });
})();
