document.getElementById("open").onclick = () => {
  const n = document.getElementById("note");
  document.getElementById("cover").hidden = true;
  n.hidden = false;
  n.focus();
};
for (let i = 0; i < 24; i++) {
  const f = document.createElement("span");
  f.className = "snow";
  f.textContent = "❄";
  f.setAttribute("aria-hidden", "true");
  f.style.cssText = `left:${Math.random() * 96}%;animation-duration:${7 + Math.random() * 8}s;animation-delay:${-Math.random() * 15}s;font-size:${0.6 + Math.random()}rem`;
  document.body.append(f);
}