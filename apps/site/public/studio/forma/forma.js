const works = [
  ["Двор света", "Травертин, вода и длинные утренние тени."],
  ["Портал", "Полуденное солнце в круге из терракоты."],
  ["Атриум", "Бронзовое кольцо над зеркалом воды."]
];
const panels = [...document.querySelectorAll("figure img")];
const links = [...document.querySelectorAll("nav button")];
const heading = document.querySelector("h1");
const caption = document.querySelector("#caption");
const dialog = document.querySelector("dialog");
let at = 0;
function show(n) {
  const next = (n + works.length) % works.length;
  if (at === next) return;
  panels.forEach((panel, i) => {
    panel.className = i === next ? "current " + (n > at ? "forward" : "backward") : i === at ? "previous" : "";
    panel.setAttribute("aria-hidden", String(i !== next));
    links[i].setAttribute("aria-pressed", String(i === next));
  });
  at = next;
  document.querySelector("#index").textContent = "0" + (at + 1);
  [heading.textContent, caption.textContent] = works[at];
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heading.animate([{ transform: "translateY(105%)" }, { transform: "translateY(0)" }], {
      duration: 740,
      easing: "cubic-bezier(.17,.76,.21,1)",
      delay: 180,
      fill: "backwards"
    });
    caption.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 480, delay: 350, fill: "backwards" });
  }
}
links.forEach((link, i) => (link.onclick = () => show(i)));
document.querySelector("#prev").onclick = () => show(at - 1);
document.querySelector("#next").onclick = () => show(at + 1);
document.querySelector("#about").onclick = () => dialog.showModal();
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
window.addEventListener("keydown", (event) => {
  if (dialog.open || event.metaKey || event.altKey) return;
  if (event.key === "ArrowRight") show(at + 1);
  if (event.key === "ArrowLeft") show(at - 1);
});
let start;
const main = document.querySelector("main");
main.onpointerdown = (event) => {
  if (event.isPrimary && !event.target.closest("a,button")) start = event;
};
main.onpointercancel = () => {
  start = null;
};
main.onpointerup = (event) => {
  if (!start || start.pointerId !== event.pointerId) return;
  const delta = event.clientX - start.clientX;
  if (Math.abs(delta) > Math.max(46, Math.abs(event.clientY - start.clientY))) show(at - Math.sign(delta));
  start = null;
};
