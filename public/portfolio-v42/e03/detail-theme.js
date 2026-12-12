(() => {
  const reading = document.querySelector(".portfolio-reading-body");
  for (const heading of reading.querySelectorAll("h2, h3, h4")) {
    const parent = heading.parentElement;
    const target = heading.id || ((parent.matches("section,article") && parent.querySelector("h2,h3,h4") === heading) ? parent.id : "");
    if (!target || heading.closest("summary") || heading.querySelector("a")) continue;
    const link = document.createElement("a");
    link.className = "chapter-permalink";
    link.href = "#" + encodeURIComponent(target);
    link.setAttribute("aria-label","链接到" + heading.textContent.trim());
    heading.append(link);
  }
})();
