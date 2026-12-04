let colors = ["red", "blue", "green", "yellow", "purple"];
const btnHoles = document.querySelectorAll(".row.is-active .hole");
const btnClear = document.querySelector('.btn[data-action="clear"]');
const btnCheck = document.querySelector('.btn[data-action="check"]');

colors.forEach((color) => {
  const pin = document.querySelector(`.peg[data-color="${color}"]`);
  pin.addEventListener("click", function () {
    document
      .querySelector(".row.is-active .hole:not([data-color])")
      ?.setAttribute("data-color", color);
    updateCheckBtn();
  });
});

btnHoles.forEach((hole) => {
  hole.addEventListener("click", function () {
    hole.removeAttribute("data-color");
    updateCheckBtn();
  });
});

btnClear.addEventListener("click", function () {
  btnHoles.forEach((hole) => hole.removeAttribute("data-color"));
  updateCheckBtn();
});

const updateCheckBtn = function () {
  document.querySelectorAll(".row.is-active .hole:not([data-color])").length
    ? btnCheck.setAttribute("disabled", "")
    : btnCheck.removeAttribute("disabled");
};