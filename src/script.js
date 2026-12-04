const colors = ["red", "blue", "green", "yellow", "purple"];
let secretCode = [];
let btnHoles;
const btnClear = document.querySelector('.btn[data-action="clear"]');
const btnCheck = document.querySelector('.btn[data-action="check"]');
createCode();

colors.forEach((color) => {
  const pin = document.querySelector(`.peg[data-color="${color}"]`);
  pin.addEventListener("click", function () {
    document
      .querySelector(".is-active .hole:not([data-color])")
      ?.setAttribute("data-color", color);
    updateCheckBtn();
  });
});

function activatePeg(pegList) {
  pegList.forEach((hole) => {
    hole.addEventListener("click", function () {
      hole.removeAttribute("data-color");
      updateCheckBtn();
    });
  });
}

btnClear.addEventListener("click", function () {
  btnHoles.forEach((hole) => hole.removeAttribute("data-color"));
  updateCheckBtn();
});

const updateCheckBtn = function () {
  document.querySelectorAll(".is-active .hole:not([data-color])").length
    ? btnCheck.setAttribute("disabled", "")
    : btnCheck.removeAttribute("disabled");
};

function createCode() {
  passActivate(".row.is-active", ".secret");
  changeBtnCheckText("Submit");
  const btnSecretHoles = document.querySelectorAll(
    ".secret__slots .secret__slot",
  );
  changeSecretHoleClass(btnSecretHoles, "secret__slot", "hole");
  btnHoles = document.querySelectorAll(".is-active .hole");
  activatePeg(btnSecretHoles);
  btnCheck.addEventListener("click", function () {
    processColors(btnSecretHoles);
    console.log(secretCode);
  });
}

function passActivate(removeFrom, addTo) {
  document.querySelector(removeFrom).classList.remove("is-active");
  document.querySelector(addTo).classList.add("is-active");
}

function processColors(nodeList) {
  nodeList.forEach((node) => {
    secretCode.push(node.getAttribute("data-color"));
  });
}

function changeBtnCheckText(text) {
  document.querySelector('.btn[data-action="check"]').textContent = text;
}

function changeSecretHoleClass(btnSecretHoles, remove, add) {
  btnSecretHoles.forEach((hole) => {
    hole.classList.remove(remove);
    hole.classList.add(add);
  });
}
