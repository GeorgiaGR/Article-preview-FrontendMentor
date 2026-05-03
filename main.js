const btn = document.getElementById("share-btn");
const img = document.getElementById("img");
const share = document.getElementById("no-show");

btn.addEventListener("click", () => {
  if (share.style.display === "flex") {
    share.style.display = "none";
    btn.style.background = "hsl(210, 46%, 95%)";
    img.style.filter = "";
  } else {
    share.style.display = "flex";
    btn.style.background = "hsl(214, 17%, 51%)";
    img.style.filter = "brightness(3)";
  }
});
