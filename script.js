let x = 0;
let y = 0;

const evelynnn = document.getElementById("evelynnn");
const fish = document.getElementById("fish");

document.onkeydown = function(e) {
  if (e.key == "ArrowRight") x += 20;
  if (e.key == "ArrowLeft") x -= 20;
  if (e.key == "ArrowUp") y -= 20;
  if (e.key == "ArrowDown") y += 20;

  if (x < 0) x = 0;
  if (y < 0) y = 0;
  if (x > window.innerWidth - evelynnn.offsetWidth) x = window.innerWidth - evelynnn.offsetWidth;
  if (y > window.innerHeight - evelynnn.offsetHeight) y = window.innerHeight - evelynnn.offsetHeight;

  evelynnn.style.left = x + "px";
  evelynnn.style.top = y + "px";

  let a = evelynnn.getBoundingClientRect();
  let b = fish.getBoundingClientRect();

  if (a.right > b.left && a.left < b.right &&
      a.bottom > b.top && a.top < b.bottom) {

    fish.style.left = Math.random() * (window.innerWidth - fish.offsetWidth) + "px";
    fish.style.top = Math.random() * (window.innerHeight - fish.offsetHeight) + "px";
  }
};
