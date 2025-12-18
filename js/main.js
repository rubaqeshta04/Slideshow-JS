const imgCover = document.getElementById("imgCover");
let images = [
  "assets/post4.jpg",
  "assets/post1.jpg",
  "assets/post3.jpg",
  "assets/post2.jpg",
  "assets/post5.jpg",
];
let i = 0;

function slideshow() {
  imgCover.setAttribute("src", images[i]);
  if (i == images.length - 1) {
    i = 0;
  } else {
    i++;
  }
  setTimeout(function () {
    slideshow();
  }, 2000);
}
slideshow();
