const player = document.querySelector(".player");
const video = player.querySelector("video");
const playerTitle = player.querySelector("h2");

document.querySelectorAll(".trailer").forEach(link => {
  link.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    playerTitle.textContent = link.closest("article").querySelector("h3").textContent;
    video.poster = link.dataset.poster;
    video.src = link.href;
    player.showModal();
    video.play().catch(() => {});
  });
});

player.addEventListener("close", () => {
  video.pause();
  video.removeAttribute("src");
  video.load();
});

// The offer ends at midnight after December 2 in Moscow.
const endOfOffer = Date.parse("2026-12-03T00:00:00+03:00");
if (Date.now() >= endOfOffer) {
  document.querySelector("#price").hidden = true;
  document.querySelector("#price-expired").hidden = false;
}
