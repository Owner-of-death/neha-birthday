/*
  NEHA'S SPLIT FICTION BIRTHDAY WEBSITE — VIDEO SETUP
  Seven individual YouTube videos supplied for the birthday page.
  For embedded playback, each video should be Public or Unlisted (not Private).
*/
const YOUTUBE_ITEMS = [
  { type: "video", title: "GAMEPLAY CLIP 01", url: "https://youtu.be/RNr2StNJnwg" },
  { type: "video", title: "GAMEPLAY CLIP 02", url: "https://youtu.be/TSXWhxF6Boc" },
  { type: "video", title: "GAMEPLAY CLIP 03", url: "https://youtu.be/Sg63KjrUolw" },
  { type: "video", title: "GAMEPLAY CLIP 04", url: "https://youtu.be/ItWIcNl94ps" },
  { type: "video", title: "GAMEPLAY CLIP 05", url: "https://youtu.be/38SrDenidh8" },
  { type: "video", title: "GAMEPLAY CLIP 06", url: "https://youtu.be/buONSWVsa0c" },
  { type: "video", title: "GAMEPLAY CLIP 07", url: "https://youtu.be/BLY60olUGDc" }
];

function parseYouTubeItem(item) {
  try {
    const url = new URL(item.url);
    if (item.type === "playlist") {
      const listId = url.searchParams.get("list");
      return listId ? { ...item, embed: `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(listId)}&rel=0` } : null;
    }
    let id = null;
    if (url.hostname === "youtu.be") id = url.pathname.slice(1).split("/")[0];
    else if (url.hostname.includes("youtube.com")) {
      id = url.searchParams.get("v");
      if (!id) {
        const parts = url.pathname.split("/").filter(Boolean);
        const marker = parts.findIndex(part => ["embed", "shorts", "live"].includes(part));
        if (marker >= 0) id = parts[marker + 1];
      }
    }
    return id ? { ...item, embed: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0` } : null;
  } catch (_) { return null; }
}

const player = document.getElementById("video-container");
const list = document.getElementById("video-list");
const items = YOUTUBE_ITEMS.map(parseYouTubeItem).filter(Boolean);

function showItem(index) {
  const item = items[index];
  if (!item) return;
  player.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.style.cssText = "padding:12px;background:#080b1d";
  const title = document.createElement("p");
  title.textContent = item.title;
  title.style.cssText = "font:700 11px Orbitron,sans-serif;letter-spacing:.16em;color:#42dfff;margin:8px 8px 12px";
  const frame = document.createElement("iframe");
  frame.className = "video-frame";
  frame.src = item.embed;
  frame.title = item.title;
  frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  frame.allowFullscreen = true;
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  wrap.append(title, frame);
  player.appendChild(wrap);
  list.querySelectorAll("button").forEach((button, i) => button.classList.toggle("active", i === index));
}

items.forEach((item, index) => {
  const button = document.createElement("button");
  button.className = "video-choice";
  button.type = "button";
  button.textContent = item.type === "playlist" ? "FULL PLAYLIST" : `CLIP ${String(index).padStart(2, "0")}`;
  button.addEventListener("click", () => showItem(index));
  list.appendChild(button);
});
if (items.length) showItem(0);

// Subtle ambient particles.
for (let i = 0; i < 18; i++) {
  const dot = document.createElement("span");
  dot.className = "spark";
  dot.style.left = `${Math.random() * 100}%`;
  dot.style.animationDelay = `${Math.random() * -7}s`;
  dot.style.animationDuration = `${5 + Math.random() * 7}s`;
  document.body.appendChild(dot);
}
