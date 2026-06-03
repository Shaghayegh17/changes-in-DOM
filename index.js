const favbtn = document.querySelector(".fav-btn");
if (favbtn.classList.contains("active-heart")) {
  favbtn.classList.remove("active-heart");
  console.log("از لیست علاقه مندی ها حذف شد");
} else {
  favbtn.classList.add("active-heart");
  console.log("به لیست علاقه مندی ها اضافه شد");
}

setTimeout(() => {
  const night = document.querySelector("#night-mode-btn");
  night.style.cssText = "background-color:black ; color:white";
}, 3000);

const bookbtn = document.querySelector("#book-text");
bookbtn.style.cssText = "background-color:yellow ; color:blue; font-size:20px;";

const price = document.querySelector("#book-price");
console.log(price.dataset);
