document.addEventListener("DOMContentLoaded", () => {
  const photos = [
    { src: "imagesofus/pic1.jpg", caption: "Us at top golf" },
    { src: "imagesofus/pic2.jpg", caption: "Us being us by your Mcdonalds" },
    { src: "imagesofus/pic3.jpg", caption: "Utah Capital Late At Night" },
    { src: "imagesofus/pic4.jpg", caption: "Abbys Wedding Reception" },
    { src: "imagesofus/pic5.jpg", caption: "Chinatown Market Pic" },
    { src: "imagesofus/pic6.jpg", caption: "Cant keep it in your pants" },
    { src: "imagesofus/pic7.jpg", caption: "Snack^2" },
    { src: "imagesofus/pic8.jpg", caption: "My first time at an arena" },
    { src: "imagesofus/pic9.jpg", caption: "UTAH VACATION HOUSE" }
  ];

  const img = document.getElementById("slideImage");
  const cap = document.getElementById("slideCaption");
  const dotsWrap = document.getElementById("slideDots");
  const prevBtn = document.querySelector(".slide-btn.prev");
  const nextBtn = document.querySelector(".slide-btn.next");

  if (!img || !cap || !prevBtn || !nextBtn || photos.length === 0) return;

  let index = 0;

  // build dots
  if (dotsWrap) {
    dotsWrap.innerHTML = "";
    photos.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "dot" + (i === 0 ? " is-active" : "");
      dot.setAttribute("aria-label", `Photo ${i + 1}`);
      dot.addEventListener("click", () => {
        index = i;
        render();
      });
      dotsWrap.appendChild(dot);
    });
  }

  function render() {
    img.src = photos[index].src;
    img.alt = `Slideshow photo ${index + 1}`;
    cap.textContent = photos[index].caption ?? "";

    if (dotsWrap) {
      const dots = Array.from(dotsWrap.querySelectorAll(".dot"));
      dots.forEach((d, i) => d.classList.toggle("is-active", i === index));
    }
  }

  function next() {
    index = (index + 1) % photos.length;
    render();
  }

  function prev() {
    index = (index - 1 + photos.length) % photos.length;
    render();
  }

  nextBtn.addEventListener("click", next);
  prevBtn.addEventListener("click", prev);

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  });

  render();
});
