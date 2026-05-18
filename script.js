const questionBlock = document.querySelectorAll(".questionBlock");

questionBlock.forEach((question) => {
  question.addEventListener("click", function () {
    question.classList.toggle("active");
    const img = question.querySelector("img");
    if (question.classList.contains("active")) {
      img.src = "./assets/images/icon-minus.svg";
    } else {
      img.src = "./assets/images/icon-plus.svg";
    }
  });
});
