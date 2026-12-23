// Menu button on small screens
const toggler = document.querySelector(".navbar-toggler");
toggler.addEventListener("click", () => {
  const open = document.getElementById("menu").classList.toggle("show");
  toggler.setAttribute("aria-expanded", open);
});

// "Bib" buttons show or hide the citation below them
document.querySelectorAll("[data-bib]").forEach((button) =>
  button.addEventListener("click", () => {
    const bib = button.parentElement.nextElementSibling;
    bib.hidden = !bib.hidden;
    button.setAttribute("aria-expanded", !bib.hidden);
  })
);

// Links to other sites open in a new tab
document.querySelectorAll('a[href^="http"]').forEach((a) => {
  if (a.host !== location.host) Object.assign(a, { target: "_blank", rel: "noopener" });
});

// CV page: mark the section being read in the side list
const links = [...document.querySelectorAll("#toc a")];
if (links.length) {
  const mark = () => {
    const seen = links.filter((a) => document.querySelector(a.hash).getBoundingClientRect().top < 110);
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    const current = atEnd ? links[links.length - 1] : seen[seen.length - 1] || links[0];
    links.forEach((a) => a.classList.toggle("active", a === current));
  };
  addEventListener("scroll", mark, { passive: true });
  mark();
}
